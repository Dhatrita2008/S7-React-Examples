
import { useState, useEffect } from 'react'

import Header from './components/Header.jsx'
import { initialRovers } from './data/rover.jsx'
import Kpi from './components/Kpi.jsx'
import Dashboard from './components/Dashboard.jsx'
import Fleet from './components/Fleet.jsx'
import './App.css'
import Alerts from './components/Alerts.jsx'
import RoverCRUD from './components/RoverCRUD.jsx'
import Login from './components/Login.jsx'

function App() {

  const [rovers, setRovers] = useState(initialRovers)

  // Stores the currently logged-in user
  const [currentUser, setCurrentUser] = useState(null)

  // Simulate rover telemetry
  useEffect(() => {

    const timer = setInterval(() => {

      setRovers((previousRovers) => {

        return previousRovers.map((rover) => ({
          ...rover,
          battery: Math.max(0, rover.battery - Math.random() * 0.2),
          temperature: rover.temperature + (Math.random() - 0.5) * 0.5,
        }))

      })

    }, 2000)

    // Cleanup interval
    return () => clearInterval(timer)

  }, [])

  // Login handler
  const handleLogin = (user) => {
    setCurrentUser(user)
  }

  // Logout handler
  const handleLogout = () => {
    setCurrentUser(null)
  }

  // Show login page if user is not logged in
  if (!currentUser) {
    return <Login onLogin={handleLogin} />
  }

  return (

    <div className="app-container">

      <div className="user-info">

        <Header />

        <div>
          Welcome, <strong>{currentUser.username}</strong>{' '}
          ({currentUser.role?.toUpperCase()})
        </div>

        <button onClick={handleLogout} className="logout">
          Logout
        </button>

      </div>

      <main className="page">

        <Kpi rovers={rovers} />

        <Dashboard />

        <Fleet rovers={rovers} />

        <Alerts rovers={rovers} />

        <RoverCRUD
          rovers={rovers}
          setRovers={setRovers}
        />

      </main>

      <footer>
        &copy; 2026 NETRA All Rights Reserved by Dr. Velmurugan A K
      </footer>

    </div>

  )
}

export default App
