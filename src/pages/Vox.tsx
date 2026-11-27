export default function Vox() {
  return (
    <div className="m-6! p-4 border border-green-600 rounded text-left">

      <div className="mb-4! border-green-600">
        <h2 className="text-2xl font-bold text-green-700">
          Vox
        </h2>
        <p className="mb-4!">
          Formación política Vox.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 ml-4! flex flex-col gap-4">
          <div className="p-4 border border-green-600 rounded flex gap-4">
            <img
              src=""
              alt="Candidato Vox"
              width="100"
              height="100"
              className="rounded border border-green-600"
            />
            <h3 className="text-lg font-bold">
              Santiago Abascal
            </h3>
          </div>

          <div className="flex-1 p-4 border border-green-600 rounded">
            <h3 className="font-medium text-green-700 mb-4!">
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

        <div className="p-4 border border-green-600 rounded">
          <h3 className="font-medium text-green-700 mb-4!">
            Cartel de campaña
          </h3>
          <img
            src=""
            alt="Cartel Vox"
            width="250"
            height="240"
            className="rounded border border-green-600"
          />
        </div>

      </div>

    </div>
  )
}