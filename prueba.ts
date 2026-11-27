// 1. TIPOS PRIMITIVOS E INFERENCIA DE TIPOS
const edad: number = 20;
console.log(edad);

const nombre: string = 'David';
console.log(nombre);

// Inferencia de tipos (TypeScript deduce que son number)
const edad2 = 50;
console.log(edad2);

const altura = 100;
console.log(altura);



// 2. TIPOS ESPECIALES Y NULOS
const valor: any = "esto es una frase";
console.log(valor);

const valorDesconocido: unknown = 20;
console.log(valorDesconocido);

const valorNulo: null = null;
console.log(valorNulo);

const valorIndefinido: undefined = undefined;
console.log(valorIndefinido);



// 3. UNION TYPES Y LITERAL TYPES
const clavePrimaria: string | number = "Abc123";
console.log(clavePrimaria);

const estadoCivil: "casado" | "soltero" | "viudo" = "soltero";
console.log(estadoCivil);



// 4. ARRAYS Y TUPLAS
const numeros: number[] = [1, 2, 3, 4, 5];
console.log(numeros);

const nombres: [string, boolean, number] = ['Manolo', true, 46];
console.log(nombres);



// 5. FUNCIONES (TIPADO, OPCIONALES Y SOBRECARGA)
function suma(a: number, b: number): number {
    return a + b;
}
suma(10, 20);

function restar(a: number, b: number): number {
    return a - b;
}
restar(3, 5);

function IsEven(number: number): boolean {
    return number % 2 === 0;
}
IsEven(6);

// Funciones con retorno void y never
function saludar(): void {
    console.log("Hola");
}
saludar();

function error(mensaje: string): never {
    throw new Error(mensaje);
}
try {
    error("Algo salió mal");
} catch (e) {
    console.log("Error capturado:", e);
}

// Parámetros opcionales
function saludar2(nombre: string, apodo?: string): string {
    if (apodo) {
        return `Hola ${nombre}, tu apodo es: ${apodo}`;
    }
    return `Hola ${nombre}`;
}

console.log(saludar2("David", "Davicin"));
console.log(saludar2("David"));

// Sobrecarga de funciones (Function Overloads)
function combinar(a: number, b: number): number;
function combinar(a: string, b: string): string;
function combinar(a: any, b: any) {
    if (typeof a === "number" && typeof b === "number") {
        return a + b;
    }

    if (typeof a === "string" && typeof b === "string") {
        return a + b;
    }
}
combinar(3, 4);
combinar("a", "b");



// 6. OBJETOS E INTERFACES BÁSICAS
const persona: { nombre: string; edad: number; genero: string } = {
    nombre: "India",
    edad: 19,
    genero: "Femenino"
};
console.log(persona);

interface Mascota {
    nombre: string;
    edad: number;
    especie: "Perro" | "Gato" | "Pajaro";
    raza: string;
    saltar: (cm: number) => void;
}

const mascota: Mascota = {
    nombre: "Ipo",
    edad: 7,
    especie: "Perro",
    raza: "Mastin",
    saltar: (cm) => console.log(`Saltó muy alto: ${cm} cm`)
};

console.log(mascota.nombre);
mascota.saltar(100);



// 7. CLASES, HERENCIA Y MODIFICADORES DE ACCESO
class Vehiculos {

}

class Moto extends Vehiculos {
    public cilindrada: number;
    private marca: string;
    protected cantidadGasolina: number;

    constructor(marca: string) {
        super();
        this.cilindrada = 125;
        this.marca = marca;
        this.cantidadGasolina = 10;
    }

    public acelerar(): void {
        if (this.cantidadGasolina > 0) {
            this.cantidadGasolina--;
            console.log(`La ${this.marca} está acelerando...`);
        }
    }
}

const miMoto = new Moto('Honda');
console.log(miMoto);
miMoto.acelerar();



// 8. CLASES ABSTRACTAS E IMPLEMENTACIÓN DE INTERFACES
// INTERFACES
// Interfaz Volador
interface Volador {
    volar(): void;
}

// Interfaz Fumador
interface Fumador {
    fumar(): void;
}

// Interfaz Morible
interface Morible {
    morir(): void;
}

// Clase abstracta Animal
abstract class Animal implements Morible {
    abstract morir(): void;
}

// HERENCIA E INTERFAZ
// Clase Gaviota
class Gaviota extends Animal implements Volador {
    volar(): void {
        console.log("Vuela vuela");
    }

    morir(): void {
        console.log("La gaviota ha muerto contra el suelo");
    }
}

function matar(cosa: Animal): void {
    cosa.morir();
    console.log("Mato a la gaviota");
}

const gaviota = new Gaviota();
console.log(gaviota);
gaviota.volar();
matar(gaviota);

// TYPE
// Type UsuarioEmpleado
interface Usuario {
    nombre: string,
    edad: number
}
interface Empleado {
    salario: number,
    puesto: string
}
type UsuarioEmpleado = Usuario & Empleado;
const jose: UsuarioEmpleado = {
    nombre: "jose",
    edad: 20,
    salario: 2000,
    puesto: "Admin"
}
console.log(jose) 

// PARTIAL, READONLY, PICK, OMIT
// Interfaz Personal
interface Personal {
    id: number,
    nombre: string,
    edad: number
}

// Partial
const personalHospital: Partial<Personal> = {
    nombre: "Maria",
    edad: 20
}
personalHospital.nombre = "Mary"
console.log(personalHospital)

// Readonly
const personalHospital2: Readonly<Personal> = {
    id: 44,
    nombre: "Jose",
    edad: 30
}
// Esto no se puede hacer por la etiqueta Readonly
// personalHospital2.nombre = "Pepe"
console.log(personalHospital2)

// Pick
const personalHospital3: Pick<Personal, "nombre"> = {
    nombre: "Antonio",
}
console.log(personalHospital3)

// Omit
const personalHospital4: Omit<Personal, "edad"> = {
    id: 5, 
    nombre: "Rosa"
}
console.log(personalHospital4)

// ? ()
// Interfaz Producto
interface Producto {
    nombre: string,
    precio: number,
    direccion?: {
        ciudad: string
    }
}
const producto: Producto = {
    nombre: "Raton",
    precio: 30,
    /*
    direccion: {
        ciudad: "Vigo"
    }
    */
}
console.log(producto.direccion?.ciudad)

// ??, COMPURUEBA SI ES NULL O UNDEFINDED
// ||, COMPRUEBA SI ES NULLISH
let apellidos = null
console.log("Tu apellido es: " + (apellidos ?? "anonimo"))
console.log("Tu apellido es: " + (apellidos || "anonimo"))

// Tipa correctamente:
// alumnoManuel
    // nombre
    // apellidos
    // nota media de las 3 evaluaciones
    // direccion (ciudad, calle, estado) (opcional)
    // rol (admin, user)
// Muestra por pantalla la ciudad en la que vive ese alumno, en caso de no tener ciudad establecida muestra desconocido
// Guarda las tres notas en tres variables
// No tiene que haber errores de linter
interface Alumno {
    nombre: string;
    apellidos: string;
    notas: [number, number, number]
    direccion?: Direccion
    rol: "admin" | "user";
}
interface Direccion {
    ciudad: string,
    calle?: string,
    estado: string
}
const alumnoManuel: Alumno = {
    nombre: "Manuel",
    apellidos: "Fernandez",
    notas: [8, 9, 10],
    /*
    direccion: {
        ciudad: "Vigo",
        calle: "Hispanidade 33",
        estado: "España"
    },
    */
    rol: "admin"
}
console.log("Calle: " + (alumnoManuel.direccion?.calle ?? "desconocido"));
const [nota1, nota2, nota3] = alumnoManuel.notas;
console.log(nota1, nota2, nota3);