import { Route, Routes, Link } from 'react-router'
import './App.css'
import Productos from './pages/Productos'
import Contactos from './pages/Contactos'
import Ejemplo01 from './pages/Ejemplo01'
import Ejemplo02 from './pages/Ejemplo02'
import Ejemplo03 from './pages/Ejemplo03'
import Ejemplo04 from './pages/Ejemplo04'
import Ejemplo05 from './pages/Ejemplo05'
import Ejemplo06 from './pages/Ejemplo06'
import Ejemplo07 from './pages/Ejemplo07'
import Ejemplo08 from './pages/Ejemplo08'
import Ejemplo09 from './pages/Ejemplo09'
import Ejercicio09 from './pages/Ejercicio09'
import Ejemplo10 from './pages/Ejemplo10'
import Ejemplo11 from './pages/Ejemplo11'
import Ejemplo12 from './pages/Ejemplo12'

function App2() {

  return (
    <>
    <nav className="flex justify-center gap-4 p-4">
      <Link to="/pro">Productos</Link>
      <Link to="/con">Contactos</Link>
      {/*Link[to="/ej$$"]{Ejemplo$$}*12*/}
      <Link to="/ej01">Ejemplo01</Link>
      <Link to="/ej02">Ejemplo02</Link>
      <Link to="/ej03">Ejemplo03</Link>
      <Link to="/ej04">Ejemplo04</Link>
      <Link to="/ej05">Ejemplo05</Link>
      <Link to="/ej06">Ejemplo06</Link>
      <Link to="/ej07">Ejemplo07</Link>
      <Link to="/ej08">Ejemplo08</Link>
      <Link to="/ej09">Ejemplo09</Link>
      <Link to="/ejer09">Ejercicio09</Link>
      <Link to="/ej10">Ejemplo10</Link>
      <Link to="/ej11">Ejemplo11</Link>
      <Link to="/ej12">Ejemplo12</Link>
      
    </nav>

    <main>
      <h1 className='text-blue-700!'>
        Bienvendo
      </h1>
    </main>

    <Routes>
      <Route path="/pro" element={<Productos/>}/>
      <Route path="/con" element={<Contactos/>}/>
      {/*Route[path="/ej$$" element={<Ejemplo$$/>}] */}
      <Route path="/ej01" element={<Ejemplo01/>} />
      <Route path="/ej02" element={<Ejemplo02/>} />
      <Route path="/ej03" element={<Ejemplo03/>} />
      <Route path="/ej04" element={<Ejemplo04/>} />
      <Route path="/ej05" element={<Ejemplo05/>} />
      <Route path="/ej06" element={<Ejemplo06/>} />
      <Route path="/ej07" element={<Ejemplo07/>} />
      <Route path="/ej08" element={<Ejemplo08/>} />
      <Route path="/ej09" element={<Ejemplo09/>} />
      <Route path="/ejer09" element={<Ejercicio09/>} />
      <Route path="/ej10" element={<Ejemplo10/>} />
      <Route path="/ej11" element={<Ejemplo11/>} />
      <Route path="/ej12" element={<Ejemplo12/>} />

    </Routes>
    </>
  )
}
export default App2