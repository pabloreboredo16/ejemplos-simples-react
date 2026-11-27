import { Route, Routes, Link } from 'react-router'
import './App.css'
import FA  from './pages/FA'
import PSOE from './pages/PSOE'
import PP from './pages/PP'
import Vox from './pages/Vox'

function App() {

  return (
    <>
    <nav className="flex justify-center gap-4">
      <Link to="/fa">Frente Amplio</Link>
      <Link to="/psoe">PSOE</Link>
      <Link to="/pp">PP</Link>
      <Link to="/vox">Vox</Link>
    </nav>

    <main>
      
    </main>

    <Routes>
      <Route path="/pro" element={<FA/>}/>
      <Route path="/con" element={<PSOE/>}/>
      <Route path="/con" element={<PP/>}/>
      <Route path="/con" element={<Vox/>}/>
    </Routes>
    </>
  )
}
export default App