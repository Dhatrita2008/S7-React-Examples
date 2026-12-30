import { useState, useEffect } from 'react'
import Header from './components/Header'
import { initialRovers } from './data/rovers'
import Kpi from './components/kpi'
import Dashboard from './components/dashboard'
import Fleet from './components/Fleet'
import './App.css'

function App() {

  const [rovers, setRovers] = useState(initialRovers);

  // Simulate rover telemetry
  useEffect(() => {
    const timer = setInterval(() => {
      setRovers(previousRovers => {
        return previousRovers.map(rover => ({
          ...rover,
          battery: Math.max(0, rover.battery - Math.random() * 0.2),
          temperature: rover.temperature + (Math.random() - 0.5) * 0.5
        }));
      });
    }, 2000);

    
    return () => clearInterval(timer);

  }, []);

  return (
    <>
      <Header />
      <main className="page">
        <Kpi rovers={rovers} />
        <Dashboard />
        <Fleet rovers={rovers} />
      </main>
    </>
  )
}

export default App

