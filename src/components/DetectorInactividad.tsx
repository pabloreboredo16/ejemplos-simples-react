import { useEffect, useState } from "react";

export default function DetectorInactividad() {
    const [activo, setActivo] = useState(true);

    useEffect(() => {
        let temporizador: ReturnType<typeof setTimeout>;

        function reiniciarTemporizador() {
            setActivo(true);
            clearTimeout(temporizador);
            temporizador = setTimeout(() => {
                setActivo(false);
            }, 5000);
        }   

        reiniciarTemporizador();
        window.addEventListener("mousemove", reiniciarTemporizador);

        return () => {
        clearTimeout(temporizador);
        window.removeEventListener("mousemove", reiniciarTemporizador);
        };
    }, []);

    return (
        <div className="flex flex-col items-center">
            <p>Estado de actividad:</p>

            {activo 
                ? (<div className="px-4 py-2 mt-2 rounded border bg-green-100 text-green-800 border-green-400">✅ Usuario activo</div>)
                : (<div className="px-4 py-2 mt-2 rounded border bg-red-100 text-red-800 border-red-400">❌ Usuario inactivo</div>)
            }
        </div>
    );
}