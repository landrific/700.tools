
import { Card } from "@/src/components/card"; 

const PAGE_SIZE = 20;

type PokemonType = {
  name: string;
  url: string;
};

const getPokemons = (offset: number = 0) =>
  fetch(
    `https://pokeapi.co/api/v2/pokemon-species?limit=${PAGE_SIZE}&offset=${offset}`
  ).then((res) => res.json());

const PokemonList = async ({
  pokemon,
}: {
  pokemon?: { results: PokemonType[] };
}) => {
  return (
    <>
      {pokemon?.results.map((pokemon: PokemonType) => (
        
          <div key={pokemon.name} className="flex flex-col items-center gap-4 p-4">
            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${
                pokemon.url.split("/")[6]
              }.png`}
              alt={pokemon.name}
            />
            <span className="text-2xl font-bold text-white capitalize">
              {pokemon.name}
            </span>
          </div>
       
      ))}
    </>
  );
};

async function loadMorePokemon(offset: number = 0) {
  "use server";
  const pokemon = await getPokemons(offset);

  const nextOffset =
    pokemon.results.length >= PAGE_SIZE ? offset + PAGE_SIZE : null;

  return [
    // @ts-expect-error async RSC
    <PokemonList offset={offset} pokemon={pokemon} key={offset} />,
    nextOffset,
  ] as const;
}

export default async function Home() {
  const initialPokemon = await getPokemons(0);

  return (
    <main className="container flex flex-col min-h-screen mt-32 mb-8">
      <h1 className="mb-8 text-2xl font-bold text-center text-white md:text-4xl">
        Infinite Scroll Server Actions Example
      </h1>

      <div className="flex flex-col items-center gap-4">
        
      </div>
    </main>
  );
}