import { useParams } from "react-router"

export default function Ejemplo15() {

    const {id} = useParams()
    if(!id) return <div>No se ha indicado ningun parametro</div>

    return (
        <>
            <h2>Parámetros</h2>
            <div>Soy el ejemplo 15 y me estas pasando el id {id}</div>
        </>
    )
}