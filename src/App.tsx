// console.log(discoverMovies("comedy","2023"))
import { useEffect, useState } from "react"
import {  OurContextProvider } from "./OurContext"
import { Search } from "./Search"
import { Tabs } from "./Tabs"
import { discoverMovies, type Movie, type SearchParams } from "./tmdb"
import { MovieList } from "./MovieList"
import { BigCard } from "./BigCard"


function App() {
    const [isTabActive, setIsTabActive]=useState("Home")
    const [movies,setMovies]=useState<Movie[]|string>([])

    const searchMovies= async (params:SearchParams)=>{
     const results=await discoverMovies(params)
     setMovies(results)
     
    }

    const shuffleArray =<T,>(array: T[]|string):T[]|string=>{
      if (Array.isArray(array)) {
        const result = [...array];

        for (let i = result.length-1; i > 0; i --){
          const j= Math.floor(Math.random( )*(i+1));
          [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
      }
      else return "nnnn"
    };

    useEffect(()=>{
      searchMovies({discoverSearch:"discover",mediaType:"multi"})
    },[])


  return (
    <OurContextProvider>
    <div className="flex flex-col">
      <Search onSearch={searchMovies}>
        <Tabs activeTab={isTabActive} onSearch={searchMovies} setActiveTab={setIsTabActive} className="hidden md:flex"/>
      </Search>
      <Tabs activeTab={isTabActive} onSearch={searchMovies} setActiveTab={setIsTabActive} className="md:hidden"/>
      <BigCard  movies={movies}/>
      <MovieList heading="Favorites" movies={movies}/>
      <MovieList heading="Vee's Movies" movies={shuffleArray(movies)}/>
      <MovieList heading="Interesting" movies={shuffleArray(movies)}/>
      <MovieList heading="Funny" movies={shuffleArray(movies)}/>
      <MovieList heading="Plot twists" movies={shuffleArray(movies)}/>
    </div>
     </OurContextProvider>
  )
}

export default App
