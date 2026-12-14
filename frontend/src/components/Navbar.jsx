import { IoReorderThree ,IoSearchOutline} from "react-icons/io5";
 import { useNavigate } from "react-router-dom";
import { TfiWrite } from "react-icons/tfi";
import { useState,useEffect } from "react";
 import axios from "axios";
function Navbar(
    {setIsSidebarOpen,isSidebarOpen,Posts,setPosts,API_KEY,sortBy,setSortBy,loading,setLoading})
    {
    const [Search,setSearch]=useState();
    const navigate= useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        navigate("/login");
    };
    const SearchResults =()=>{
        setLoading(true);
        axios.get(
            "https://newsapi.org/v2/everything",
            {   params:{
                q:Search,
                language:"en",
                sortBy:sortBy
            },
                headers: {
                Authorization: API_KEY
        }})

        .then((response)=>{
            setPosts(response.data.articles)
            console.log(response.data)
            
        })
        .catch ((error)=>{
            console.log(error);
        })
        .finally(()=>{ 
            setLoading(false); 
        });
    }
    useEffect(()=>{
            SearchResults();
        },[sortBy]);
    return(
        <div className="
            fixed top-0 left-0 right-0 z-50 bg-white pt-4 items-center
            flex flex-col md:flex-row justify-between w-full   px-4">
            <div className="flex items-center gap-x-3">
                <IoReorderThree className="text-3xl text-mist-500" 
                    onClick={() => setIsSidebarOpen(!(isSidebarOpen))}
                />
               
                <div className="relative">
                    <IoSearchOutline className="absolute left-11 top-2 text-2xl"/>
                    <input type="text"  placeholder="Search" value={Search}
                        onChange={(e)=> setSearch(e.target.value) }
                        onKeyDown={(e)=>{ 
                            if(e.key==="Enter"){
                                SearchResults()
                             }
                        }}
                        className="h-10 pl-10 rounded-2xl bg-gray-100 ml-10">
                    </input>
                </div>
                 

            </div>
            <h3 className="text-taupe-950 text-6xl font-michroma font-black">DailyScope</h3>
            <div className="flex gap-x-8 items-center ">
                <div className=" flex flex-row items-center gap-x-2 cursor-pointer" onClick={() =>
                                navigate("/stories")
                            }>
                   <span> <TfiWrite  className="text-1xl"/></span> 
                   <span className="text-l" >write</span>
                </div>
                <button
                    type="button"
                    onClick={handleLogout}
                    className="text-sm hover:text-gray-500"
                >
                    Log out
                </button>
                <div className=" flex items-center justify-center cursor-pointer hover:text-gray-500 h-6 w-6 rounded-2xl bg-red-500 text-white" 
                onClick={() =>
                    navigate("/profile")
                    }
                ><p>A</p></div>
            </div>
        </div>
    )
}
export default Navbar;