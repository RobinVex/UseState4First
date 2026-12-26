import { useEffect, useState } from "react

function App() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    console.log('effect', { enabled })
  }, [enabled])


  return (
    <>
      <h3>Esto</h3>
      <button onClick={() => setEnabled(!enabled)}>
        {enabled ? 'Magia' : 'No Magia'}
      </button>
    </>
  )
}

export default App
