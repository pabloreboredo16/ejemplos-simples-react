import { useEffect, useState } from "react";
import { type Pokemon, pokemonService } from "../services/pokemonService";

export default function Ejemplo12() {
    const [pokemons, setPokemons] = useState<Pokemon[]>([])
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)
    
    useEffect( () => { // Se ejecuta cuando se monta el componente

        const controller = new AbortController() 
        let active = true
        async function load() {
            try {
                const datos = await pokemonService(controller.signal)
                setPokemons(datos)         
            } catch(error) {
                if(active) 
                    setError("Error chungo chunguez: " + error)
            } finally {
                if(active)
                    setLoading(false)
            }    
        }
        load()
        return () => { // Esto se ejecuta cuando se desmonta el componente
            active = false
            controller.abort()
        }
    }, []
    )

    if(loading) return <div>Cargando Pokemon...</div>
    if(error) return <div className="text-red-500">{error}</div>

    return (
        <>
            <h2>Lista con POKEAPI</h2>
            <ul>
                {pokemons.map(pokemon => <li key={pokemon.name}>{pokemon.name}</li>)}
            </ul>
        </>
    )
}