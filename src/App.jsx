import { useState } from 'react'
import Header from './Header'
import './App.css'
import Resultados from './Resultados'
import { mock1 } from './constants/users';

function App() {

  const [query, setQuery] = useState("")
  const [resultado, setResultado] = useState(null)


  const CargarDatos = async () => {
    setResultado(mock1.users);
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

       {resultado && <Resultados usuarios={resultado} />} 
    </>
  )
}

export default App
