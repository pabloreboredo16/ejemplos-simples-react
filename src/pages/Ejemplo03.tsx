const Admin = () => <p>Soy el pandel del Admin</p>
const Invitado = () => <p>Soy el pandel del Invitado</p>

export default function Ejemplo03() {
    const isAdmin = true
    return isAdmin ? <Admin/> : <Invitado/>
}

/*
export default function Ejemplo03() {
    const isAdmin = true
    if(isAdmin) {
        return <Admin/>
    } else {
        return <Invitado/>
    }
    return isAdmin ? <Admin/> : <Invitado/>
}
*/