import { useState } from 'react'
import './App.css'

function App() {
  const [usuario, setUsuario] = useState('')
  const [contraseña, setContraseña] = useState('')
  const [autenticado, setAutenticado] = useState(false)

  function cambiarUsuario(event) {
    setUsuario(event.target.value)
  }

  function cambiarContraseña(event) {
    setContraseña(event.target.value)
  }

  function Ingresar() {
    if (usuario === 'admin' && contraseña === 'admin') {
      setAutenticado(true)
    } else {
      alert("Usuario o contraseña incorrectos")
    }
  }

  if (autenticado) {
    return (
      <div className="container">
        <div className="blog-card">
          <h2>۶Diario personalৎ</h2>
          <h3>Este es tu diario de información privado.</h3>
          <p>Aquí se pueden agregar notas, entradas de blog o datos importantes.</p>
          <h4>Notas recientes:</h4>
          <ul>
            <li>Nota 1</li>
            <li>Nota 2</li>
            <li>Nota 3</li>
          </ul>
          <h5> ۫⋆ ཐི༏︎︎ཋྀ  .</h5>
          <button onClick={() => setAutenticado(false)} className="btn">Cerrar sesión</button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="login-card">
        <h2>Iniciar sesión</h2>
        <input
          type="text"
          placeholder="Usuario"
          value={usuario}
          onChange={cambiarUsuario}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={contraseña}
          onChange={cambiarContraseña}
        />
        <br />
        <button onClick={Ingresar} className="btn">Ingresar</button>
      </div>
    </div>
  )
}

export default App
