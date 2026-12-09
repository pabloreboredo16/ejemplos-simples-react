import { useCounter } from "../hooks/useCounter"

export default function Ejemplo14() {

    const {cont, incrementar, reset} = useCounter()
    
    return (
        <div>
            <h2>Contador con hook personalizado useCounter</h2>
            <p>Click para Incrementar</p>
            <p className="mb-2!">Doble click para resetear</p>
            <button onClick={incrementar} onDoubleClick={reset}>{cont}</button>
        </div>
    )
}