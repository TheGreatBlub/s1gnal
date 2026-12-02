import { useState } from 'react'
import Header from './components/Header'
import './App.css'

function App() {
  return (
    <>
      <section id="center">
        <div>
          <Header />
          <p>System online. Awaiting transmissions.</p>
        </div>
      </section>
    </>
  )
}

export default App
