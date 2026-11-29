import PartidoPolitico from '../components/PartidoPolitico'

export default function FA() {
  return (
    <PartidoPolitico
      nombre="Frente Amplio"
      descripcion="Coalición de izquierdas formada por IU, Comuns, Más Madrid y Movimiento Sumar."
      candidato="Ada Colau"
      imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4XFWQhE5hu7q5mX1EG3WeuJ0J-oAbS_W2oSGfUbJpDw&s=10"
      borde="border-amber-600"
      texto="text-amber-600!"
      textoOscuro="text-amber-800"
      fondo="bg-amber-50"
      propuestas={[
        { titulo: 'Vivienda', texto: 'Crear un gran parque público de 1,5 millones de viviendas en 12 años, con alquiler público limitado a un máximo de 600 euros al mes.' },
        { titulo: 'Empleo', texto: 'Reducir de inmediato la jornada máxima a 37,5 horas semanales y avanzar después hacia las 32 horas sin reducción salarial.' },
        { titulo: 'Impuestos', texto: 'Limitar las herencias de los “ultrarricos” a 10 millones de euros por heredero, aplicando un tipo marginal del 100% al tramo que supere esa cifra en el Impuesto sobre Sucesiones y Donaciones.' },
        { titulo: 'Sanidad', texto: 'Reforzar la sanidad pública mediante gestión pública directa, revisión de servicios privatizados y blindar constitucionalmente el derecho al aborto' },
        { titulo: 'Educación', texto: 'Avanzar hacia la gratuidad educativa desde los 0 años hasta la universidad y ampliar plazas públicas.' },
      ]}
    />
  )
}