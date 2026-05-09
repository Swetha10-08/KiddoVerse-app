import { useState, useEffect, useRef, useCallback } from 'react';
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';

export default function useHandTracking() {
    const [isReady, setIsReady] = useState(false);
    const [handCoords, setHandCoords] = useState({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        isTracking: false,
        isGrabbed: false
    });
    const videoRef = useRef(null);
    const landmarkerRef = useRef(null);
    const requestRef = useRef(null);
    const streamRef = useRef(null);
    const predictionStartedRef = useRef(false);
    const prevCoordsRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

    // ── Hand prediction loop ──
    const predictWebcam = useCallback(() => {
        if (!videoRef.current || !landmarkerRef.current) return;
        if (videoRef.current.readyState < 2) {
            requestRef.current = requestAnimationFrame(predictWebcam);
            return;
        }
        try {
            const startTimeMs = performance.now();
            const results = landmarkerRef.current.detectForVideo(videoRef.current, startTimeMs);

            if (results.landmarks && results.landmarks.length > 0) {
                const hand = results.landmarks[0];
                const indexFingerTip = hand[8];
                const getDist = (p1, p2) => Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
                const isGrabbed = getDist(hand[8], hand[5]) < 0.08 && getDist(hand[12], hand[9]) < 0.08;
                const rawX = (1.0 - indexFingerTip.x) * window.innerWidth;
                const rawY = indexFingerTip.y * window.innerHeight;
                const alpha = 0.7;
                const smoothedX = prevCoordsRef.current.x + (rawX - prevCoordsRef.current.x) * alpha;
                const smoothedY = prevCoordsRef.current.y + (rawY - prevCoordsRef.current.y) * alpha;
                prevCoordsRef.current = { x: smoothedX, y: smoothedY };
                setHandCoords({ x: smoothedX, y: smoothedY, isTracking: true, isGrabbed });
            } else {
                setHandCoords(prev => ({ ...prev, isTracking: false, isGrabbed: false }));
            }
        } catch (e) {
            // Suppress transient MediaPipe errors during video frame processing
        }
        requestRef.current = requestAnimationFrame(predictWebcam);
    }, []);

    // ── Attach stream to video element ──
    const attachStream = useCallback((stream) => {
        const video = videoRef.current;
        if (!video) return;
        if (video.srcObject === stream) return;
        video.srcObject = stream;
        video.play().catch(() => {});
    }, []);

    // ── Step 1: Request camera immediately on mount ──
    useEffect(() => {
        let active = true;

        const startCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }
                });
                if (!active) { stream.getTracks().forEach(t => t.stop()); return; }
                streamRef.current = stream;
                attachStream(stream);

                // Poll until attached (video ref might not be mounted yet)
                const pollId = setInterval(() => {
                    if (!active) { clearInterval(pollId); return; }
                    if (videoRef.current && videoRef.current.srcObject !== stream) {
                        attachStream(stream);
                    }
                    if (videoRef.current && videoRef.current.srcObject) clearInterval(pollId);
                }, 200);
                setTimeout(() => clearInterval(pollId), 10000);
            } catch (err) {
                console.warn('Camera access denied or unavailable:', err);
            }
        };

        startCamera();
        return () => {
            active = false;
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(t => t.stop());
                streamRef.current = null;
            }
        };
    }, [attachStream]);

    // ── Step 2: Load MediaPipe — try GPU first, fall back to CPU ──
    useEffect(() => {
        let active = true;

        const tryInit = async (delegate) => {
            const vision = await FilesetResolver.forVisionTasks(
                'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'
            );
            return HandLandmarker.createFromOptions(vision, {
                baseOptions: {
                    modelAssetPath:
                        'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
                    delegate
                },
                runningMode: 'VIDEO',
                numHands: 1
            });
        };

        const setupMediaPipe = async () => {
            let landmarker = null;
            try {
                landmarker = await tryInit('GPU');
            } catch (gpuErr) {
                console.warn('GPU delegate failed, trying CPU:', gpuErr);
                try {
                    landmarker = await tryInit('CPU');
                } catch (cpuErr) {
                    console.error('MediaPipe failed on both GPU and CPU:', cpuErr);
                }
            }
            if (active) {
                landmarkerRef.current = landmarker;
                setIsReady(true);
            }
        };

        setupMediaPipe();

        // Fallback: mark ready after 10s so game still becomes interactive
        const fallback = setTimeout(() => {
            if (active) {
                console.warn('MediaPipe timeout — proceeding without hand tracking');
                setIsReady(true);
            }
        }, 10000);

        return () => {
            active = false;
            clearTimeout(fallback);
            if (landmarkerRef.current) {
                try { landmarkerRef.current.close(); } catch (_) {}
            }
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, []);

    // ── startTracking: begin the prediction loop ──
    const startTracking = useCallback(() => {
        if (predictionStartedRef.current) return;
        // Only start if MediaPipe landmarker loaded
        if (!landmarkerRef.current) {
            // Retry after a short delay (MediaPipe might still be loading)
            setTimeout(() => {
                if (landmarkerRef.current && !predictionStartedRef.current) {
                    predictionStartedRef.current = true;
                    tryPredict();
                }
            }, 1000);
            return;
        }
        predictionStartedRef.current = true;
        tryPredict();

        function tryPredict() {
            if (videoRef.current && videoRef.current.readyState >= 2) {
                predictWebcam();
            } else {
                setTimeout(tryPredict, 300);
            }
        }
    }, [predictWebcam]);

    return { isReady, handCoords, startTracking, videoRef };
}
