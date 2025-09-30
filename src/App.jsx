import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// Se corrige el path y la sintaxis de importación.
// Si LoginForm fue exportado como 'export default LoginForm'
import LoginForm from './componets/LoginForm' 

function App() {

  return (
    <>
      <LoginForm/>
    </>
  )
}

export default App