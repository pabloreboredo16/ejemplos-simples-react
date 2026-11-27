export default function PSOE() {
  return (
    <div className="m-6! p-4 border border-red-600 rounded text-left">

      <div className="mb-4! border-red-600">
        <h2 className="text-2xl font-bold text-red-700">
          PSOE
        </h2>
        <p className="mb-4!">
          Partido Socialista Obrero Español.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 ml-4! flex flex-col gap-4">
          <div className="p-4 border border-red-600 rounded flex gap-4">
            <img
              src=""
              alt="Candidato PSOE"
              width="100"
              height="100"
              className="rounded border border-red-600"
            />
            <h3 className="text-lg font-bold">
              Pedro Sánchez
            </h3>
          </div>

          <div className="flex-1 p-4 border border-red-600 rounded">
            <h3 className="font-medium text-red-700 mb-4!">
              Propuestas principales:
            </h3>
            <ul className="flex flex-col gap-2">
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
            </ul>
          </div>
        </div>

        <div className="p-4 border border-red-600 rounded">
          <h3 className="font-medium text-red-700 mb-4!">
            Cartel de campaña
          </h3>
          <img
            src=""
            alt="Cartel PSOE"
            width="250"
            height="240"
            className="rounded border border-red-600"
          />
        </div>

      </div>

    </div>
  )
}