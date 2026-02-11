import { SignInButton } from '@clerk/clerk-react'
import React from 'react'
import './App.css'

const App = () => {
  return (
    <div>
      <h1>Welcome to the app</h1>
      <SignInButton mode='modal'/>
    </div>
  )
}

export default App
