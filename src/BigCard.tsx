import { Check, Play, Plus } from "lucide-react"
import type { Movie } from "./tmdb"
import { useState } from "react"

type BigCardProps={
    movies:Movie[]|string
}


export function BigCard({movies}:BigCardProps){
    const [isAdded,setIsAdded]=useState(false)
    if(Array.isArray(movies)){
        for (let i = 0; i < movies.length; i++) {
            if (movies[i].poster_path) {
                return(
                    <div className=" w-[75vw] h-[60vh] relative  mt-7 overflow-hidden md:w-[95vw] rounded-md  mx-auto ">
                        <img src={`https://image.tmdb.org/t/p/w500${movies[i].poster_path}`}className="w-full  h-full lg:object-cover " alt="" />
                    <h1 className="hidden md:block absolute text-7xl font-bold left-2 bottom-32">{movies[i].title?.toUpperCase()||movies[i].name?.toUpperCase()}</h1>
                    <div className="absolute bottom-9 z-[999] gap-6 flex left-[10%] md:left-2">
                        <button className=" rounded px-6 py-2 bg-white w-40 text-black items-center justify-center flex"><Play className="inline-block pr-2"/> Play</button>
                        <button className="bg-gray-600 px-6 py-2 text-white w-40 rounded justify-center items-center flex" onClick={()=>setIsAdded(!isAdded)}>{isAdded?<Check className="inline-block pr-2"/>:<Plus className="inline-block pr-2"/>}My List</button>
                    </div>
                    </div>
                )
            }
            break
        }
    }
    else return <h1>{movies}</h1>
}