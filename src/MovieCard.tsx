
type MovieCardProps={
    poster_path?:string |null
}

export function MovieCard({poster_path}:MovieCardProps){
    return <div className="rounded-md snap-start">
        {poster_path && <div className="w-24 h-30">

            <img src={`https://image.tmdb.org/t/p/w500${poster_path}`} className="rounded-md w-full" />
        </div>}
       
    </div>
}