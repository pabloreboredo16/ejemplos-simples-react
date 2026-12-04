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

    // Iniciamos la cuenta atrás al montar el componente
    reiniciarTemporizador();

    // Escuchamos el movimiento del ratón
    window.addEventListener("mousemove", reiniciarTemporizador);

    // Limpieza al desmontar el componente
    return () => {
      clearTimeout(temporizador);
      window.removeEventListener("mousemove", reiniciarTemporizador);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <p
        className={`text-2xl font-bold ${
          activo ? "text-green-600" : "text-red-600"
        }`}
      >
        {activo ? "Usuario activo" : "Usuario inactivo"}
      </p>
    </div>
  );
}