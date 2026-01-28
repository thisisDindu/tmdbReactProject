//import { useState } from "react";
//import { Button } from "./Button";
import { categories,  } from "./details";
import { ChevronDown, X } from "lucide-react";
import { useOurContext } from "./OurContext";
import { useEffect, useState } from "react";
import type { SearchParams } from "./tmdb";

function useIsMobile(){
    const [isMobile, setIsMobile]=useState(window.innerWidth < 768);

    useEffect(()=>{
        const handleResize = () =>{ setIsMobile(window.innerWidth < 768)
       };
       handleResize()
        window.addEventListener("resize", handleResize);

        return ()=> window.removeEventListener("resize", handleResize);
    }, []);
    return isMobile;
}


type TabsProps={
    className?:string
    activeTab:string
    setActiveTab:(tab:string)=>void
    onSearch:(params:SearchParams)=>void
}
export  function Tabs({className,activeTab,setActiveTab,onSearch}:TabsProps){
    const {category,setCategory}=useOurContext()
 
    const [showX,setShowX]=useState(false)
    const [hideTab,setHideTab]=useState("")
    const [isCategoryActive,setIsCategoryActive]=useState(false)
    const isMobile=useIsMobile()
       const setX=()=>{
        if(isMobile){
            setShowX(true)
        }
        else return
        }
    return(
        <div className={`flex gap-2 ${className}`}>
         
            {/* {tabs.map(tab=>(
            <button key={tab.id} 

            className={`rounded-full md:border-none border border-white  text-white px-2 hover:bg-gray-300 ${tab.id>3?"hidden md:block":""}
             ${tab.id==1?"hidden md:block ":""}
            ${activeTab==tab.id?"bg-gray-600":"bg-transparent"}`} onClick={()=>setactiveTab(tab.id)} >
            {tab.label}</button>
            ))} */}
            {showX==true&&<X className="border border-white rounded-full h-7 w-7 p-1 mt-[2px]" onClick={()=> {setShowX(false) 
        setActiveTab("Home")
        setHideTab("")
         onSearch({discoverSearch:"discover",mediaType:"multi"})
        setCategory("Category")}}/>}
            <button className={` ${activeTab=="Home"?"bg-gray-600":"bg-transparent"} hidden md:block rounded-full md:border-none border border-white  text-white px-2 hover:bg-gray-300`} onClick={()=>{setActiveTab("Home")
                onSearch({discoverSearch:"discover",mediaType:"multi"})
            }}>Home</button>
            <button className={` ${activeTab=="Shows"?"bg-gray-600":"bg-transparent"} rounded-full md:border-none border border-white  text-white px-2 hover:bg-gray-300
             ${isMobile&&(hideTab=="Shows"||(category!="Category"&&activeTab!="Shows"))?"hidden":""}`} onClick={()=>{setActiveTab("Shows")
                 setX()
                if (isMobile) {
                    setHideTab("Movies")
                } onSearch({discoverSearch:"discover",mediaType:"tv"})}        
            }>Shows</button>
            <button className={` ${activeTab=="Movies"?"bg-gray-600":"bg-transparent"} ${isMobile&&(hideTab=="Movies"||(category!="Category"&&activeTab!="Movies"))?"hidden":""} rounded-full md:border-none border border-white  text-white px-2 hover:bg-gray-300`} onClick={()=>{setActiveTab("Movies")
                 setX()
                   if (isMobile) {
                    setHideTab("Shows")
                }   onSearch({discoverSearch:"discover",mediaType:"movie"})}
                }>Movies</button>
            <button className={` ${activeTab=="Games"?"bg-gray-600":"bg-transparent"} hidden md:block rounded-full md:border-none border border-white  text-white px-2 hover:bg-gray-300`} onClick={()=>setActiveTab("Games")}>Games</button>
            <button className={` ${activeTab=="My Netflix"?"bg-gray-600":"bg-transparent"} hidden md:block rounded-full md:border-none border border-white  text-white px-2 hover:bg-gray-300`} onClick={()=>setActiveTab("My Netflix")}>My Netflix</button>
            <button onClick={()=>setIsCategoryActive(true)}  
            className={` ${isCategoryActive?"bg-gray-600":"bg-transparent"} md:hidden rounded-full md:border-none border border-white  text-white px-2 hover:bg-gray-300`}>
                {category}<ChevronDown className="inline-block "/></button>
                
           
           {isCategoryActive && <div className="fixed inset-0 z-[99999] top-0 md:hidden bg-transparent bottom-0    no-scrollbar  w-full overflow-x-hidden">
            <div className="md:hidden flex pt-10 pl-6 pb-4 flex-1 flex-col gap-6 sticky   text-white text-xl top-0 backdrop-blur-md w-screen ">
               {categories.map(c=><p onClick={()=>{setCategory(c.label)
               setIsCategoryActive(false)
                 setX()
                if (activeTab=="Shows") {
                      onSearch({discoverSearch:"discover",mediaType:"tv",genre:category})
                }else if(activeTab=="Movies"){
                      onSearch({discoverSearch:"discover",mediaType:"movie",genre:category})
                }else{
                    onSearch({discoverSearch:"discover",mediaType:"multi",genre:category})
                  
                    
                }
                }
                 } key={c.id}>{c.label}</p>)} 
               
                </div>
                <X onClick={()=>setIsCategoryActive(false)}  className=" sticky bottom-4 md:hidden pb- left-[50%] bg-white rounded-full text-xl p-2 text-black  h-12 w-12 " />
            </div> 
            }
        </div>
    )
}