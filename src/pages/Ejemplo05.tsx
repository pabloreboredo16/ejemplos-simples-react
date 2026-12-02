interface Props{
    color: string,
    size: number,
    active: boolean,
    dimensions: number[],
    secundaryColor?: string,
    form?: "cuadrada"|"triangular"|"circular"
}

function MiComponente({color, size, active, dimensions, secundaryColor, form="cuadrada"}:Props) {
    return (
    <div>
        Soy un componente
        de color {color},
        de tamaño {size},
        {active ? "Activo" : "Inactivo"},
        de dimensiones {dimensions[0]}, {dimensions[1]},
        {secundaryColor && <p>con color secundario {secundaryColor}</p>},
        y de forma {form}
    </div>
    )
}

export default function Ejemplo05() {
    return <MiComponente 
        color="rojo" 
        size={33} 
        active={false} 
        dimensions={[34, 67]}
    />
}