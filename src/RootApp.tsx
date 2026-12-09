import { Routes, Route, Link } from 'react-router'
import App from './App'
import App2 from './App2'

const PRACTICAS = [
  { ruta: '/partidos', titulo: 'Partidos Politicos' },
  { ruta: '/ejemplos', titulo: 'Ejemplos' },
]

function MenuPrincipal() {
  return (
    <div className="flex flex-col items-center pt-16 gap-3 p-6">
      <h1 className="text-3xl font-bold text-slate-800 m-0!">Prácticas React</h1>
      <nav className="flex flex-wrap justify-center gap-4">
        {PRACTICAS.map((p) => (
          <Link
            key={p.ruta}
            to={p.ruta}
            className="px-6 py-3 text-lg font-semibold border rounded-lg shadow-sm hover:bg-blue-100 transition"
          >
            {p.titulo}
          </Link>
        ))}
      </nav>
    </div>
  )
}

export default function RootApp() {
  return (
    <Routes>
      <Route path="/" element={<MenuPrincipal />} />
      <Route path="/partidos/*" element={<App />} />
      <Route path="/ejemplos/*" element={<App2 />} />
    </Routes>
  )
}