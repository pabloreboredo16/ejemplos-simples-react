interface Propuesta {
  titulo: string
  texto: string
}

interface Props {
  nombre: string
  descripcion: string
  candidato: string
  imagen: string
  propuestas: Propuesta[]
  borde: string
  texto: string
  textoOscuro: string
  fondo: string
}

export default function PartidoPolitico({
  nombre,
  descripcion,
  candidato,
  imagen,
  propuestas,
  borde,
  texto,
  textoOscuro,
  fondo,
}: Props) {
  return (
    <div className={`m-6! p-4 border-3 ${borde} ${fondo} rounded text-left flex flex-col gap-4`}>

      <div className={`ml-4! pb-4 border-b-2 ${borde}`}>
        <h2 className={`text-3xl! font-bold! ${texto}`}>{nombre}</h2>
        <p className="text-sm">{descripcion}</p>
      </div>

      <div className={`ml-4! p-4 border-2 ${borde} bg-white rounded flex items-center gap-4`}>
        <img
          src={imagen}
          alt={`Candidato ${nombre}`}
          width="120"
          height="120"
          className={`rounded border ${borde}`}
        />
        <div>
          <p className="text-sm">Candidato a la presidencia</p>
          <h3 className="text-2xl font-bold">{candidato}</h3>
        </div>
      </div>

      <div className={`ml-4! p-4 border-2 ${borde} bg-white rounded`}>
        <h3 className={`font-medium ${textoOscuro} mb-4!`}>
          Propuestas principales:
        </h3>
        <ul className="grid grid-cols-2 gap-4">
          {propuestas.map((p) => (
            <li key={p.titulo} className={`p-4 border rounded ${borde} bg-gray-50`}>
              <p className={`font-bold ${texto}`}>{p.titulo}</p>
              <p>{p.texto}</p>
            </li>
          ))}
        </ul>
      </div>

    </div>
  )
}