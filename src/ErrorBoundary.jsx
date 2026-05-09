import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', background: '#333', color: 'white', height: '100vh', width: '100vw', overflow: 'auto', zIndex: 9999, position: 'absolute', top: 0, left: 0 }}>
          <h1 style={{ color: '#ff5555' }}>Something went wrong.</h1>
          <h3 style={{ marginTop: '20px' }}>Error Message:</h3>
          <pre style={{ background: '#222', padding: '10px', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{this.state.error && this.state.error.toString()}</pre>
          <h3 style={{ marginTop: '20px' }}>Component Stack:</h3>
          <pre style={{ background: '#222', padding: '10px', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{this.state.errorInfo && this.state.errorInfo.componentStack}</pre>
          <button 
            style={{ padding: '10px 20px', marginTop: '20px', fontSize: '18px', cursor: 'pointer' }}
            onClick={() => window.location.reload()}
          >
            Reload Game
          </button>
        </div>
      );
    }
    return this.props.children; 
  }
}

export default ErrorBoundary;
