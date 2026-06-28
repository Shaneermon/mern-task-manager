import React from 'react';
import { TaskProvider } from './context/TaskContext';
import Home from './pages/Home';

function App() {
  return (
    <TaskProvider>
      <div style={{ minHeight: '100vh', background: '#fafafa' }}>
        <Home />
      </div>
    </TaskProvider>
  );
}

export default App;
