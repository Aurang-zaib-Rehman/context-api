import React from 'react'
import './App.css'
import Login from './Components/Login'
import Profile from './Components/Profile'
import UserContextProvider from './context/userContextProvider'
import userContext from './context/userContext'

function App() {
  return (
    <userContext.Provider>
      <Login/>
      <Profile/>
    </userContext.Provider>
  )
}

export default App
