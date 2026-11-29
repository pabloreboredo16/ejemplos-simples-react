import PartidoPolitico from '../components/PartidoPolitico'

export default function PP() {
  return (
    <PartidoPolitico
      nombre="PP"
      descripcion="Partido Popular, formación política conservadora fundada en 1989 como refundación de Alianza Popular."
      candidato="Alberto Núñez Feijóo"
      imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeAE77a1-Q0Dz18SlciT4Df5RCGXwUh6ADbDmDTcUncQ&s=10"
      borde="border-sky-600"
      texto="text-sky-600!"
      textoOscuro="text-sky-700"
      fondo="bg-sky-50"
      propuestas={[
        { titulo: 'Inmigración', texto: 'Identificar en un máximo de siete días a quienes crucen ilegalmente la frontera, agilizar sus devoluciones y establecer visados con cupos anuales por sectores.' },
        { titulo: 'Vivienda', texto: 'Construir un millón de viviendas, aprobar una nueva Ley del Suelo y resolver las licencias de obra en tres meses con silencio positivo.' },
        { titulo: 'Impuestos', texto: 'Eximir de IRPF durante el primer año a los jóvenes de 18 a 35 años y reducir progresivamente el impuesto en los tres siguientes; bajar del 10% al 4% el IVA de la primera vivienda para menores de 40 años.' },
        { titulo: 'Administración', texto: 'Realizar en los primeros 100 días una auditoría de todo el gasto del Estado, reducir ministerios, altos cargos y asesores, y reformar el Tribunal Constitucional para impedir que sus candidatos hayan ocupado cargos políticos en los cinco años previos.' },
        { titulo: 'Pensiones', texto: 'Mantener la subida anual de las pensiones según el IPC, reconstruir el Pacto de Toledo y derogar la Ley de Memoria Democrática y la Ley de Amnistía, recuperando los delitos de sedición y convocatoria de referéndum ilegal.' },
      ]}
    />
  )
}