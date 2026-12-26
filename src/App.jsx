import { useEffect, useState } from "react"


function App() {
  const [enabled, setEnabled] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const handleMove = (event) => {
      const { clientX, clientY } = event
      setPosition({ x: clientX, y: clientY })
    }
    if (enabled) {
      window.addEventListener('mousemove', handleMove)
    }
    return () => {
      window.removeEventListener('mousemove', handleMove)
    }
  }, [enabled])


  return (
    <>
      <main>
        <div style={{
          position: 'absolute', backgroundColor: 'pink', color: 'white',
          borderRadius: '50%', opacity: 0.8, pointerEvents: 'none', top: -20, left: -20
          , width: 40, height: 40, transform: `translate(${position.x}px, ${position.y}px)`
        }}
        />
        <h3>Esto</h3>
        <button onClick={() => setEnabled(!enabled)}>
          {enabled ? 'Sigueme' : 'No me sigas'}
        </button>

      </main>
    </>
  )
}

export default App
