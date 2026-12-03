export interface Pokemon {
    name: string    
}

export async function pokemonService(signal: AbortSignal): Promise<Pokemon[]> {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon", {signal})
    if(!response.ok) throw new Error("Error al llamar a la API: " + response.status)
    const pokemons = await response.json()
    return pokemons.results
}