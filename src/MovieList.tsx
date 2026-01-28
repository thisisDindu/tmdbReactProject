import { MovieCard } from "./MovieCard"
import type { Movie } from "./tmdb"

type MovieListProps={
    movies:Movie[]|string
    heading:string
}
export function MovieList({movies,heading}:MovieListProps){
    if (Array.isArray(movies)) {
        return(
            <div  className="flex flex-col gap-2 mt-5 ml-4 overflow-y-hidden">
                <h1 className="font-bold text-xl">{heading}</h1>
                <div className="flex  gap-2 mt-5 overflow-x-scroll scroll-smooth no-scrollbar snap-mandatory snap-x ">
                    { movies.map(item=>(
                        <MovieCard key={item.id} poster_path={item.poster_path}/>
                    ))}
                </div>
            </div>
        )
    }
    else return <p>{movies}</p>
}