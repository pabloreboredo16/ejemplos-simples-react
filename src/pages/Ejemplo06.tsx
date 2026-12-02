import type { CSSProperties } from "react"

export default function Ejemplo06() {

    const misEstilos: CSSProperties = {
        backgroundColor: "green",
        padding: "8px 16px",
        color: "black"
    }

    return (
        <>
            <button className="naranja">Boton usando clases css</button>
            <button className="bg-blue-500 px-4 py-2 text-black">Boton usando clases tailwind</button>
            <button style={misEstilos}>Boton usando objetos de estilos</button>
            <button style={{backgroundColor: "red", color: "black", padding: "8px 16px"}}>Boton usando objetos directos</button>
        </>
    )
}