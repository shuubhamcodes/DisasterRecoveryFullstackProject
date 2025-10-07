import { useEffect, useState } from 'react';

function App() {
  const [backendStatus, setBackendStatus] = useState<string>('checking...');

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then(res => res.json())
      .then(data => setBackendStatus(data.message))
      .catch(() => setBackendStatus('Backend is offline'));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Monorepo Setup Complete</h1>
        <p className="text-lg mb-2">Frontend is running on port 5173</p>
        <p className="text-lg">Backend status: <span className="font-semibold">{backendStatus}</span></p>
      </div>
    </div>
  );
}

export default App;






