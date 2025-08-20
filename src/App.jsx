import React, { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <div className="app">
      <header className="card">
        <h1>Vite + React</h1>
        <p>Ready for GitHub ▶ Vercel deploy.</p>
        <button onClick={() => setCount(c => c + 1)}>Clicks: {count}</button>
      </header>
      <section className="card">
        <h2>Environment check</h2>
        <p>
          PUBLIC_API_URL: <code>{import.meta.env.VITE_PUBLIC_API_URL ?? '(not set)'}</code>
        </p>
      </section>
    </div>
  )
}
