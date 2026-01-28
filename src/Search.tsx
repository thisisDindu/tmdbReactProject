import { useState, type ReactNode } from "react"
import { useOurContext } from "./OurContext"
import {Bell, ChevronLeft, SearchIcon } from "lucide-react"
import type { SearchParams } from "./tmdb"
// import { Tabs } from "./Tabs"


type SearchProps={
    children:ReactNode,
    onSearch:(params:SearchParams)=>void
}
export function Search({children,onSearch}:SearchProps){
    const {username}=useOurContext()
    const [isSearchBarVisible,setIsSearchBarVisible]= useState(false)
    const [value,setValue]=useState("")

    return(
        <div className="m-3 flex justify-between gap-5 items-center sticky z-[9999] top-0" >
           
            <h1 className={`text-3xl font-bold ${isSearchBarVisible?"hidden md:block": "block"} `} >For  {username}</h1>
            {isSearchBarVisible && <ChevronLeft className="" onClick={()=>setIsSearchBarVisible(false)}/>
            }

            <div className={`gap-0  items-center h-10 flex-1 md:flex-none  text-white ${isSearchBarVisible?"flex": "hidden "} `}>
                <SearchIcon className="bg-gray-500 rounded-l-md h-full pl-2" onClick={()=>onSearch({discoverSearch:"search",mediaType:"multi",searchQuery:value})}/> 
                <input type="text p-2" 
                className="bg-gray-500 w-full pl-2 h-full rounded-l-none outline-none  md:w-[40rem]  rounded-md text-white"
                placeholder="Search shows, movies, games..." onChange={(e)=>setValue(e.target.value)}/>
            </div>            
            <div className="flex gap-6">
                {!isSearchBarVisible && <TheSearch className="" checkSearch={()=>{setIsSearchBarVisible(true)}}/>}
                {/* <Tabs className="hidden md:flex "/> */}
            {children}
            </div>
            <Bell className="hidden md:block"/>
        </div>   
    )
}


type TheSearchProps={
    checkSearch:()=>void,
    className?:string
}
function TheSearch({checkSearch,className}:TheSearchProps){
    return(
        <SearchIcon className={` ${className} `} onClick={checkSearch}/>
    )
}