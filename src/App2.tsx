import { Route, Routes, Link } from 'react-router'
import './App.css'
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
import Ejemplo13 from './pages/Ejemplo13'
import Ejemplo14 from './pages/Ejemplo14'
import Ejemplo15 from './pages/Ejemplo15'
import Ejemplo16 from './pages/Ejemplo16'
import Ejemplo17 from './pages/Ejemplo17'
import Ejemplo18 from './pages/Ejemplo18'
import DetectorInactividad from "./components/DetectorInactividad";
import Conexion from "./components/Conexion";

function App2() {

  return (
    <>
    <nav className="flex flex-wrap justify-center gap-3 p-4">
      <Link to="/" className="px-2 py-1 border bg-blue-100 border-blue-400 text-blue-800 rounded hover:bg-blue-200">← Inicio</Link>
      <Link to="/ejemplos/ej01" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo01</Link>
      <Link to="/ejemplos/ej02" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo02</Link>
      <Link to="/ejemplos/ej03" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo03</Link>
      <Link to="/ejemplos/ej04" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo04</Link>
      <Link to="/ejemplos/ej05" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo05</Link>
      <Link to="/ejemplos/ej06" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo06</Link>
      <Link to="/ejemplos/ej07" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo07</Link>
      <Link to="/ejemplos/ej08" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo08</Link>
      <Link to="/ejemplos/ej09" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo09</Link>
      <Link to="/ejemplos/ejer09" className="px-2 py-1 border bg-amber-100 border-amber-400 text-amber-800 rounded hover:bg-amber-200">Ejercicio09</Link>
      <Link to="/ejemplos/ej10" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo10</Link>
      <Link to="/ejemplos/ej11" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo11</Link>
      <Link to="/ejemplos/ej12" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo12</Link>
      <Link to="/ejemplos/ej13" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo13</Link>
      <Link to="/ejemplos/ej14" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo14</Link>
      <Link to="/ejemplos/ej15/33" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo15</Link>
      <Link to="/ejemplos/ej16" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo16</Link>
      <Link to="/ejemplos/ej17" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo17</Link>
      <Link to="/ejemplos/ej18" className="px-2 py-1 border rounded hover:bg-blue-100">Ejemplo18</Link>
      <Link to="/ejemplos/inactividad" className="px-2 py-1 border  bg-amber-100 border-amber-400 text-amber-800 rounded hover:bg-amber-200">Inactividad</Link>
      <Link to="/ejemplos/conexion" className="px-2 py-1 border  bg-amber-100 border-amber-400 text-amber-800 rounded hover:bg-amber-200">Conexion</Link>
    </nav>

    <main>
      <h1 className='text-blue-700!'>
        Bienvenido
      </h1>
    </main>

    <Routes>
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
      <Route path="/ej13" element={<Ejemplo13/>} />
      <Route path="/ej14" element={<Ejemplo14/>} />
      <Route path="/ej15/:id" element={<Ejemplo15/>} />
      <Route path="/ej16" element={<Ejemplo16/>} />
      <Route path="/ej17" element={<Ejemplo17/>} />
      <Route path="/ej18" element={<Ejemplo18/>} />
      <Route path="/inactividad" element={<DetectorInactividad />} />
      <Route path="/conexion" element={<Conexion />} />
      <Route path="/*" element={<p>Pagina no encontrada</p> } />
    </Routes>
    </>
  )
}
export default App2