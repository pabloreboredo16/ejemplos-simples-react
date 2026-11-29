import PartidoPolitico from '../components/PartidoPolitico'

export default function PSOE() {
  return (
    <PartidoPolitico
      nombre="PSOE"
      descripcion="Partido Socialista Obrero Español. Fundado en 1879, uno de los más antiguos de España."
      candidato="Pedro Sánchez"
      imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEnNvLbhzVVvhyTZzEBheqvv4COPabOEGbzSqolma9rg&s"
      borde="border-red-600"
      texto="text-red-600!"
      textoOscuro="text-red-700"
      fondo="bg-red-50"
      propuestas={[
        { titulo: 'Vivienda', texto: 'Movilizar el 1% del PIB anual para garantizar el acceso a la vivienda y crear un parque público estatal de 100.000 viviendas.' },
        { titulo: 'Natalidad', texto: 'Crear una prestación estatal por crianza de 200 euros mensuales por cada hijo menor de edad.' },
        { titulo: 'Empleo', texto: 'Reducir la jornada laboral máxima a 37,5 horas semanales sin reducción salarial.' },
        { titulo: 'Pensiones', texto: 'Blindar por ley el SMI por encima del 60% del salario medio y blindar constitucionalmente la revalorización de las pensiones conforme al IPC.' },
        { titulo: 'Impuestos', texto: 'Impulsar un impuesto mínimo global sobre las grandes fortunas y aumentar la tributación de las rentas del capital más elevadas.' },
      ]}
    />
  )
}