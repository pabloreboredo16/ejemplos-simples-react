import { useState, type ChangeEvent, type SubmitEvent } from "react";

export default function Ejemplo13() {
    const [name, setName] = useState('Manolo')
    const [enviado, setEnviado] = useState('')

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault() // Para que la pagina web no se refresque
        setEnviado('Has enviado ell formulario con el nombre ' + name)
    }

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        setName(event.target.value)
    }

    return (
        <>
        <h2>Formulario</h2>
        <form onSubmit={handleSubmit}>
            <label>
                Nombre: <input value={name} onChange={handleChange}/>
            </label>
            <button type="submit">Enviar</button>
            {enviado && <p>{enviado}</p>}
        </form>
        </>
    )
}