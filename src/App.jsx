import { useState } from 'react'
import Header from './Header'
import './App.css'
import Resultados from './Resultados'
import { mock1 } from './constants/users';
import CONFIG from './config/config';

function App() {

  const [query, setQuery] = useState("")
  const [resultado, setResultado] = useState([])
  //const [error, setError] = useState("")


  const CargarDatos = async (parametros) => {

    if (CONFIG.use_server) {

      try {
        let infoquery
        if (parametros == "all") {
          infoquery = "?limit=" + CONFIG.num_items; //si queremos ver todos, ponemos limite en lo que buscamos
        } else {
          infoquery = "/search?q=" + query; //esto lo miro en la documentación que me da dummyjson
        }
        const response = await fetch(`${CONFIG.server_url}${infoquery}`); //añado cuando hago el fetch los parámetros a tener en cuenta 
        if (response.status === 200) {
          const data = await response.json();
          setResultado(data.users);
        } else {
          const data = await response.json();
          //setError(data.error);
          setResultado([]);
          console.log('Respuesta de red OK pero respuesta de HTTP no OK');
        }
      } catch (error) {
        console.log("ERROR", error);
      }
    } else {
      setResultado(mock1.users);
    }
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

      <p>
        <button id="botonsearch" onClick={() => CargarDatos()}>
          Buscar </button>
        <button id="botonall" type="button"
          onClick={() => CargarDatos("all")}>Ver todos</button>
      </p>
      {resultado && <Resultados resultado={resultado} />} {/*si existe el resultado lo muestro*/}
    </>
  )
}

export default App

