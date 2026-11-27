export default function PP() {
  return (
    <div className="m-6! p-4 border border-sky-600 rounded text-left">

      <div className="mb-4! border-sky-600">
        <h2 className="text-2xl font-bold text-sky-700">
          PP
        </h2>
        <p className="mb-4!">
          Partido Popular.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 ml-4! flex flex-col gap-4">
          <div className="p-4 border border-sky-600 rounded flex gap-4">
            <img
              src=""
              alt="Candidato PP"
              width="100"
              height="100"
              className="rounded border border-sky-600"
            />
            <h3 className="text-lg font-bold">
              Alberto Núñez Feijóo 
            </h3>
          </div>

          <div className="flex-1 p-4 border border-sky-600 rounded">
            <h3 className="font-medium text-sky-700 mb-4!">
              Propuestas principales:
            </h3>
            <ul className="flex flex-col gap-2">
              <li>Vivienda: Construir un millón de pisos, rebajar el IVA al 4 % a menores de 40 años y desalojar ocupaciones en 48 horas.</li>
              <li>Fiscalidad: Auditar el gasto público y suprimir el IRPF al SMI y al primer empleo juvenil.</li>
              <li>Infraestructuras y energía: Invertir 300.000 millones en infraestructuras y prorrogar la vida de las centrales nucleares.</li>
              <li>Regeneración: Convocar elecciones si no se aprueban Presupuestos tras una prórroga y que los jueces elijan al CGPJ.</li>
              <li>Inmigración y pensiones: Fijar cupos migratorios vinculados a retornos y mantener las pensiones con el IPC.</li>
            </ul>
          </div>
        </div>

        <div className="p-4 border border-sky-600 rounded">
          <h3 className="font-medium text-sky-700 mb-4!">
            Cartel de campaña
          </h3>
          <img
            src=""
            alt="Cartel PP"
            width="250"
            height="240"
            className="rounded border border-sky-600"
          />
        </div>

      </div>

    </div>
  )
}