function Error() {
    return <div>Hay errores</div>
}

export default function Ejemplo04() {
    const hayErrores = false
    return <> 
        {hayErrores && <Error/>}
    </>
}