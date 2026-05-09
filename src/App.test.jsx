import React, { useState } from 'react';
import SuccessPage from './components/SuccessPage';

function App() {
  const [testLevel, setTestLevel] = useState(null);

  if (testLevel) {
    return <SuccessPage 
      levelId={testLevel} 
      onReset={() => setTestLevel(null)} 
      onHome={() => setTestLevel(null)} 
    />;
  }

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center bg-slate-800 gap-4">
      <h1 className="text-white text-3xl font-bold mb-8">Test Success Screen</h1>
      {[1, 2, 3, 4, 5].map(id => (
        <button 
          key={id} 
          onClick={() => setTestLevel(id)}
          className="px-8 py-4 bg-yellow-400 rounded-xl font-bold text-xl hover:scale-105 transition"
        >
          Test Level {id}
        </button>
      ))}
    </div>
  );
}

export default App;
