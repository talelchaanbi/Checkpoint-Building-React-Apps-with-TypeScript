import React from 'react';
import Greeting from './components/Greeting';
import Counter from './components/Counter';

const App: React.FC = () => {
  return (
    <div className="app">
      <main className="card">
        <h1 className="title">Checkpoint Demo</h1>
        <Greeting name="Talel" />
        <Counter />
      </main>
    </div>
  );
};

export default App;
