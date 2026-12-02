interface Props{
    nombre: string
}

// Funcion tradicional
function Saluda21 ({nombre}:Props) {
    return <div>Hola {nombre}</div>
}
// Funcion lambda
const Saluda22 = ({nombre}:Props) => <div>Hola {nombre}</div>

export default function Ejemplo02() {
    return <>
        <Saluda21 nombre="Ana"/><Saluda22 nombre="Rosa"/>
    </>
}