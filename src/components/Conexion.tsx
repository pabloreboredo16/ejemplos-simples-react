import { useOnlineStatus } from "../hooks/useOnlineStatus";

export default function Ejemplo15() {
    const isOnline = useOnlineStatus();

    return (
        <div className="flex flex-col items-center">
            <p>Estado de la conexión a internet:</p>

            {isOnline 
                ? (<div className="px-4 py-2 mt-2 rounded border bg-green-100 text-green-800 border-green-400">✅ Conectado a internet</div>) 
                : (<div className="px-4 py-2 mt-2 rounded border bg-red-100 text-red-800 border-red-400">❌ Sin conexión a internet</div>)
            }
        </div>
    );
}