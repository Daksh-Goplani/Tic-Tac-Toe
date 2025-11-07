import { useState } from 'react'
import './App.css'
import TicTakToe from './components/tictactoe/TicTakToe'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <TicTakToe />
    </>
  )
}

export default App
