import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import Auth from './pages/Auth'
import Home from './pages/Home'
import Manage from './pages/Manage'

function App() {
  const [user,setUser]=useState(()=>{
    return JSON.parse(sessionStorage.getItem('user') || 'null')
  })
  const loggedIn=Boolean(sessionStorage.getItem('token'))
  const login=(data)=>{
    sessionStorage.setItem('token',data.token)
    sessionStorage.setItem('user',JSON.stringify(data.user))
    setUser(data.user)
  }
  const logout=()=>{
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')
    setUser(null)
  }
  const protect=(page)=>loggedIn?page:<Navigate to="/login" replace />

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header user={user} onLogout={logout}/>
      <main className="flex-grow-1">
        <Routes>
          <Route path="/login" element={<Auth mode="login" onLogin={login}/>} />
          <Route path="/register" element={<Auth mode="register" onLogin={login}/>} />
          <Route path="/" element={protect(<Home />)} />
          <Route path="/manage" element={protect(<Manage />)} />
          <Route path="/add" element={protect(<Manage />)} />
          <Route path="/edit/:id" element={protect(<Manage />)} />
          <Route path="*" element={<Navigate to={loggedIn?'/':'/login'} replace />} />
        </Routes>
      </main>
      <Footer/>
    </div>
  )
}

export default App
