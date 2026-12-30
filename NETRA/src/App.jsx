import { useState, useEffect } from 'react'
import Header from './components/Header'
import { initialRovers } from './data/rovers'
import Kpi from './components/kpi'
import Dashboard from './components/dashboard'
import Fleet from './components/Fleet'
import './App.css'
import Alerts from './components/Alerts'
import RoverCRUD from './components/RoverCRUD'
import Login from './components/login'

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
    <>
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
        {/* Render your imported dashboard components here */}
        <main className="page">
        <Kpi rovers={rovers}></Kpi>
        <Dashboard></Dashboard>
        <Fleet rovers={rovers}></Fleet>
        <Alerts rovers={rovers}></Alerts>
        <RoverCRUD rovers={rovers} setRovers={setRovers} />
        </main>
        <footer>
          &copy; 2026 NETRA All Rights Reserved by Dr. Velmurugan A K
        </footer>
      </div>
    </>
  )
}

export default App