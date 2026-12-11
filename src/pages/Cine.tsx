import { useState } from "react";

const filas = ["A", "B", "C", "D"];
const asientos = [1, 2, 3, 4, 5];
const ocupados = ["A3", "B4", "D2"];
const precioEntrada = 7.5;

export default function ReservaButacas() {
    const [seleccionadas, setSeleccionadas] = useState<string[]>([]);
    const [ocupadas, setOcupadas] = useState<string[]>(ocupados);

    function seleccionarButaca(id: string) {
        if (ocupadas.includes(id)) {
            return;
        }

        if (seleccionadas.includes(id)) {
            setSeleccionadas(seleccionadas.filter((b) => b !== id));
        } else if (seleccionadas.length < 5) {
            setSeleccionadas([...seleccionadas, id]);
        }
    }

    function cancelar() {
        setSeleccionadas([]);
    }

    function confirmar() {
        setOcupadas([...ocupadas, ...seleccionadas]);
        setSeleccionadas([]);
    }

    const total = seleccionadas.length * precioEntrada;

    return (
    <div className="flex flex-col items-center gap-3 pb-4">
        <h2>Reserva de butacas</h2>

        <div className="flex flex-col gap-2">
            {filas.map((fila) => (
                <div key={fila} className="flex gap-1">
                    {asientos.map((asiento) => {
                        const id = fila + asiento;
                        const esOcupada = ocupadas.includes(id);
                        const esSeleccionada = seleccionadas.includes(id);

                        let color = "";
                        if (esOcupada) {
                            color = "bg-red-100! text-red-800 border-red-400";
                        } else if (esSeleccionada) {
                            color = "bg-green-200! text-green-800 border-green-400";
                        }

                        return (
                        <button
                            key={id}
                            onClick={() => seleccionarButaca(id)}
                            disabled={esOcupada}
                            className={`w-10 h-10 px-0! ${color}`}
                        >{id}</button>
                        );
                    })}
                </div>
            ))}
        </div>

        {seleccionadas.length === 5 && (
            <div className="px-3 py-1 rounded border bg-red-100 text-red-800 border-red-400">
                ⚠️ Máximo 5 butacas por reserva
            </div>
        )}

        <div className="flex flex-col items-center text-sm">
            <p>Butacas seleccionadas: {seleccionadas.length}</p>
            <p>Asientos: {seleccionadas.join(", ")}</p>
            <p>Precio total: {total} €</p>
        </div>

        <div className="flex gap-2">
            <button onClick={cancelar}>Cancelar</button>
            <button onClick={confirmar}>Confirmar reserva</button>
        </div>
    </div>
    );
}