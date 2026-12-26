import { createRoot } from 'react-dom/client'

export function greeting() {
  return 'hello-from-react'
}

function App() {
  return <h1>{greeting()}</h1>
}

createRoot(document.getElementById('root')!).render(<App />)
