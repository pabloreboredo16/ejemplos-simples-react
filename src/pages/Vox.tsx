import PartidoPolitico from '../components/PartidoPolitico'

export default function Vox() {
  return (
    <PartidoPolitico
      nombre="Vox"
      descripcion="Partido de derecha nacional, fundado en 2013."
      candidato="Santiago Abascal"
      imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI2HvSeqZ12z4iscohtnKy9f-kPi07mTPMjKTp5lYzyg&s=10"
      borde="border-green-600"
      texto="text-green-600!"
      textoOscuro="text-green-800"
      fondo="bg-green-50"
      propuestas={[
        { titulo: 'Inmigración', texto: 'Prohibir las regularizaciones masivas, suprimir el arraigo y las vías rápidas a la nacionalidad, endurecer los requisitos de nacionalización y revisar concesiones consideradas fraudulentas.' },
        { titulo: 'Servicios sociales', texto: 'Aplicar la “prioridad nacional”: acceso preferente de españoles a vivienda pública, guarderías, bonos de comedor y transporte, ayudas y servicios sociales.' },
        { titulo: 'Impuestos', texto: 'Rebajar el IRPF, el IVA y el Impuesto de Sociedades; establecer cuota cero para autónomos con ingresos inferiores al SMI y una cuota progresiva desde 50 euros para el resto.' },
        { titulo: 'Vivienda', texto: 'Derogar la Ley de Vivienda, desalojar la okupación en menos de 24 horas y tipificar la inquiokupación como estafa.' },
        { titulo: 'Energía', texto: 'Recuperar el plan nuclear, derogar el calendario de cierre de centrales, reducir los impuestos de la luz y revertir normativas vinculadas al Pacto Verde y la Agenda 2030.' },
      ]}
    />
  )
}