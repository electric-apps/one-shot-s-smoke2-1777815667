import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setCount((c) => c + 1), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="app">
      <h1>Hello World</h1>
      <p>Count: {count}</p>
    </div>
  )
}

export default App
