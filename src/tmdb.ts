
const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL ="https://api.themoviedb.org/3"; 

export interface Movie {
    id: number;
    title: string;
    name?:string;
    release_date: string;
    poster_path: string| null;
}

const genreMap: Record<string, number> = {
    action:28,
    adventure:12,
    animation: 16,
    comedy: 35,
    crime:80,
    documentary: 99,
    drama:18,
    family: 10751,
    fantasy: 14,
    history: 36,
    horror: 27,
    mystery: 9648,
    romance: 10749,
    sciencefiction: 878,
    thriller:53,
    western:37
};

export type SearchParams={
    discoverSearch:"discover"|"search",
    mediaType:"multi"|"movie"|"tv",
    genre?: string,
    searchQuery?:string
}

export async function discoverMovies({ discoverSearch,mediaType,genre,searchQuery}:SearchParams):Promise<Movie[] |string>{
        let genreId =0
        if (genre) 
               genreId = genreMap[genre.toLowerCase()];
        

        // if (!genreId){
        //     throw new Error("Unknown genre");
        // }
        const params = new URLSearchParams({
            api_key: API_KEY,
        })

        if(genreId){
            params.append("with_genres", genreId.toString());
        }
        if (searchQuery) {
             params.append("query",encodeURIComponent(searchQuery));
        }

        if (discoverSearch=="discover"&&mediaType=="multi") {
             
            const [moviesRes, tvRes] = await Promise.all([
                fetch(`${BASE_URL}/discover/movie?${params.toString()}`),
                fetch(`${BASE_URL}/discover/tv?${params.toString()}`)
            ]);
            const movies = await moviesRes.json();
            const tv = await tvRes.json();

                if (!moviesRes.ok ||!tvRes.ok){
            throw new Error ("Failed to fetch movies");
            }

            const combined = [
                ...movies.results,
                ...tv.results
            ];
            return combined
        }
        const response = await fetch(
            `${BASE_URL}/${discoverSearch}/${mediaType}?${params.toString()}`
        );

        if (!response.ok){
            throw new Error ("Failed to fetch movies");
        }
        const data=await response.json();
        const theResult= data.results.filter(
            (item: any) => item.media_type !="person"
        ); 
        if (theResult.length==0) {
            return "No movie Found"
        }    
        return theResult   
}
// console.log(discoverMovies("comedy","2023"))