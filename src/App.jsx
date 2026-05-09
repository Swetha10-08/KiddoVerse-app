import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import CategorySelect from './components/CategorySelect';
import LevelSelect from './components/LevelSelect';
import MainGame from './components/MainGame';
import SuccessPage from './components/SuccessPage';

// Level 1 Assets
import appleImg from './assets/apple.png.png';
import bananaImg from './assets/banana.png.png';
import grapesImg from './assets/grapes.png.png';
import carImg from './assets/car-removebg-preview.png';
import busImg from './assets/bus-removebg-preview.png';
import trainImg from './assets/train-removebg-preview.png';
import tigerImg from './assets/tiger-removebg-preview.png';
import deerImg from './assets/deer-removebg-preview.png';
import lionImg from './assets/lion-removebg-preview.png';
import redHeartImg from './assets/red-removebg-preview.png';
import blueHeartImg from './assets/blue-removebg-preview.png';
import greenHeartImg from './assets/green-removebg-preview.png';
import yellowHeartImg from './assets/yellow-removebg-preview.png';

import LevelTwoGame from './components/LevelTwoGame';

const LEVEL_1_DATA = [
    {
        id: 1, title: 'Find the Fruits', emoji: '🍎🍌🍇',
        images: [appleImg, bananaImg, grapesImg],
        bg: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
        glow: 'rgba(255,107,107,0.5)',
        drip: '#e74c3c',
        btnBg: 'linear-gradient(135deg, #f9ca24, #f6b93b)',
    },
    {
        id: 2, title: 'Find the Animals', images: [tigerImg, deerImg, lionImg],
        bg: 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)',
        glow: 'rgba(243,156,18,0.5)',
        drip: '#e67e22',
        btnBg: 'linear-gradient(135deg, #f9ca24, #f6b93b)',
    },
    {
        id: 3, title: 'Find the Shapes', emoji: '🔴🟦⭐',
        bg: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
        glow: 'rgba(52,152,219,0.5)',
        drip: '#2471a3',
        btnBg: 'linear-gradient(135deg, #f9ca24, #f6b93b)',
    },
    {
        id: 4, title: 'Find the Vehicles', images: [carImg, busImg, trainImg],
        bg: 'linear-gradient(135deg, #8e44ad 0%, #6c3483 100%)',
        glow: 'rgba(142,68,173,0.5)',
        drip: '#7d3c98',
        btnBg: 'linear-gradient(135deg, #f9ca24, #f6b93b)',
    },
    {
        id: 5, title: 'Find the Hearts', 
        images: [redHeartImg, blueHeartImg, greenHeartImg, yellowHeartImg],
        bg: 'linear-gradient(135deg, #27ae60 0%, #1e8449 100%)',
        glow: 'rgba(39,174,96,0.5)',
        drip: '#229954',
        btnBg: 'linear-gradient(135deg, #f9ca24, #f6b93b)',
    }
];

const LEVEL_2_DATA = [
     {
        id: 1, title: 'Missing Letter', emoji: 'A _ C',
        bg: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
        glow: 'rgba(59,130,246,0.5)',
        drip: '#1e40af',
        btnBg: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
    },
    {
        id: 2, title: 'Missing Animal', emoji: '🐶🐱🐶_',
        bg: 'linear-gradient(135deg, #f59e0b 0%, #b45309 100%)',
        glow: 'rgba(245,158,11,0.5)',
        drip: '#92400e',
        btnBg: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
    },
    {
        id: 3, title: 'Missing Fruit', emoji: '🍎🍌🍎_',
        bg: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
        glow: 'rgba(239,68,68,0.5)',
        drip: '#991b1b',
        btnBg: 'linear-gradient(135deg, #f87171, #ef4444)',
    },
    {
        id: 4, title: 'Missing Color', emoji: '🔴🔵🔴_',
        bg: 'linear-gradient(135deg, #8b5cf6 0%, #5b21b6 100%)',
        glow: 'rgba(139,92,246,0.5)',
        drip: '#4c1d95',
        btnBg: 'linear-gradient(135deg, #a78bfa, #8b5cf6)',
    },
    {
        id: 5, title: 'Missing Number', emoji: '1 2 _ 4',
        bg: 'linear-gradient(135deg, #06b6d4 0%, #0369a1 100%)',
        glow: 'rgba(6,182,212,0.5)',
        drip: '#075985',
        btnBg: 'linear-gradient(135deg, #22d3ee, #06b6d4)',
    }
];

function App() {
  const [screen, setScreen] = useState('landing'); // 'landing' | 'category_select' | 'level_select' | 'game' | 'success'
  const [currentCategory, setCurrentCategory] = useState(1); // 1 = Find Objects, 2 = Missing Patterns
  const [currentLevelId, setCurrentLevelId] = useState(1);

  if (screen === 'landing') {
    return <LandingPage onPlay={() => setScreen('category_select')} />;
  }

  if (screen === 'category_select') {
    return <CategorySelect
      onBack={() => setScreen('landing')}
      onSelectCategory={(id) => {
        setCurrentCategory(id);
        setScreen('level_select');
      }}
    />;
  }

  if (screen === 'level_select') {
    const isLevelOne = currentCategory === 1;
    return <LevelSelect
      categoryTitle={isLevelOne ? 'Find the Objects' : 'Missing Patterns'}
      levelsData={isLevelOne ? LEVEL_1_DATA : LEVEL_2_DATA}
      onBack={() => setScreen('category_select')}
      onSelectLevel={(id) => {
        setCurrentLevelId(id);
        setScreen('game');
      }}
    />;
  }

  if (screen === 'game') {
    if (currentCategory === 2) {
      return <LevelTwoGame
        key={`l2-${currentLevelId}`}
        levelId={currentLevelId}
        onComplete={() => setScreen('success')}
        onBack={() => setScreen('level_select')}
      />;
    }
    
    // Default to Level 1 Category Games
    return <MainGame
      key={`l1-${currentLevelId}`}
      levelId={currentLevelId}
      onComplete={() => setScreen('success')}
      onBack={() => setScreen('level_select')}
    />;
  }

  return <SuccessPage
    levelId={currentLevelId}
    categoryId={currentCategory}
    onReset={() => setScreen('level_select')}
    onHome={() => setScreen('landing')}
    hasNextLevel={currentLevelId < 5}
    onNextLevel={() => {
      setCurrentLevelId(prev => prev + 1);
      setScreen('game');
    }}
  />;
}

export default App;
