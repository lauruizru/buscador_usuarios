import { useState } from 'react'
import Header from './Header'
import './App.css'

function App() {

  const [query, setQuery] = useState("")


  const CargarDatos = async () => {

  }

  return (
    <>
      <Header />
      <h2 id="buscador"></h2>
      <input
        id="query"
        type="text"
        placeholder="Usuario a buscar"
        value={query}
        onChange={(e) => setQuery(e.target.value)}></input>

      <button id="botonsearch" onClick={() => CargarDatos()}>
        Buscar </button>
    </>
  )
}

export default App
