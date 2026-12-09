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