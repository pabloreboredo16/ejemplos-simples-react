interface AlumnoProps {
    nombre: string;
    edad: number;
}
// export default function Alumno({ nombre, edad }: {nombre:string, edad:number}) {
export default function Alumno({ nombre, edad }: AlumnoProps) {
    return <div>
        <h2>Soy un alumno</h2>
        <p>Mi nombre es {nombre}</p>
        <p>Tengo {edad} años</p>
    </div>
}