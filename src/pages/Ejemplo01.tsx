import { Component } from "react";

interface Props{
    nombre: string
}
class Saluda1 extends Component<Props> {

    render() {
        return <div>Hola {this.props.nombre}</div>
    }
}

export default function Ejemplo01() {
    return <Saluda1 nombre="Manolo"/>
}