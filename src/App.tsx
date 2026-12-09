import { Route, Routes, Link } from 'react-router'
import './App.css'
import FA  from './pages/FA'
import PSOE from './pages/PSOE'
import PP from './pages/PP'
import Vox from './pages/Vox'

function App() {

  return (
    <>
    <nav className="flex justify-center gap-4 p-4">
      <Link to="/" className="px-2 py-1 border bg-blue-200 border-blue-600 text-blue-800 rounded hover:bg-blue-300">← Inicio</Link>
      <Link to="/partidos/fa" className="px-2 py-1 border rounded text-amber-600 font-medium">Frente Amplio</Link>
      <Link to="/partidos/psoe" className="px-2 py-1 border rounded text-red-700 font-medium">PSOE</Link>
      <Link to="/partidos/pp" className="px-2 py-1 border rounded text-sky-700 font-medium">PP</Link>
      <Link to="/partidos/vox" className="px-2 py-1 border rounded text-green-700 font-medium">Vox</Link>
    </nav>

    <main>
      <h1>
        Elecciones Generales
      </h1>
      <p className="mb-4!">
        Selecciona un partido político para consultar su información y propuestas:
      </p>

    </main>

    <Routes>
      <Route path="/fa" element={<FA/>}/>
      <Route path="/psoe" element={<PSOE/>}/>
      <Route path="/pp" element={<PP/>}/>
      <Route path="/vox" element={<Vox/>}/>
    </Routes>
    </>
  )
}
export default App