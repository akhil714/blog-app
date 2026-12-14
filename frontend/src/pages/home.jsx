 import { useState ,useEffect} from "react";
 import axios from "axios";
 import { useNavigate } from "react-router-dom";
 import { MdOutlineArrowBackIos, MdOutlineArrowForwardIos  } from "react-icons/md";


 function Home ({Posts,setPosts,API_KEY,sortBy,setSortBy,loading,setLoading,isSidebarOpen}){
    
    const navigate= useNavigate();
    const post = Posts.slice(1,20);
    const [featuredIndex,setFeaturedIndex]=useState(0);
    const featuredPost = Posts[featuredIndex];
   
    const [Category,setCategory]=useState(["Technology", "Business", "Sports", "Science", "Health","Entertainment"])
     const [activeCategory, setActiveCategory] = useState(Category[0]);
    
    const nextIndex = () =>{
        featuredIndex === post.length ? setFeaturedIndex(0) :
            setFeaturedIndex(featuredIndex+1)
    }

    const prevIndex = () => {
        featuredIndex===0 ? setFeaturedIndex(post.length):
            setFeaturedIndex(featuredIndex-1)

    }
    
    const fetchPosts = () => {
        setLoading(true);
        axios.get(
            "https://newsapi.org/v2/top-headlines",
            {   
                params: {
                country: "us"
                        },
                headers: {
                Authorization: API_KEY
        }})
        .then((response)=>{
            setPosts(response.data.articles)
            
        })
        .finally(()=>{ 
        setLoading(false); 
    });

    }; 
    
useEffect(()=>{
        fetchPosts();
    },[]);
    console.log(post)
    
    return(
        
        <div className={`mx-auto w-2/3 mt-25  transform transition-transform duration-500 ease-in-out
            ${isSidebarOpen ? "translate-x-10" : "-translate-x-10"}
        `}>
            <div className="flex items-center p-4 bg-mist-100 rounded-lg justify-between mt-4">
            <div className="flex gap-5">
            {Category.map((category)=>
            <button 
                key={category}
                onClick={()=>{
                    fetchPosts(category)
                    setActiveCategory(category)
                }}
                className={`whitespace-nowrap  hover:text-black
                ${activeCategory===category ? "border-b-1 border-black text-black"
                :"border-b-2 border-transparent text-gray-600"}`}>
                    {category}
            </button>)}
            </div>

            <div>
            <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}>
                <option value="publishedAt">Latest</option>
                <option value="relevancy">Relevance</option>
                <option value="popularity">Popularity</option>
            </select>
            </div>

            </div>


            {loading ? (
                    <div className="animate-pulse ">
                        <div className="flex h-50 gap-8  rounded-lg">
                            <div className="w-3/5 bg-gray-200 rounded-lg"></div>
                            <div className="w-2/5 bg-gray-200 rounded-lg"></div>
                        </div>
                        <div className="grid grid-cols-2 h-200 gap-2 rounded mt-4">
                            <div className="bg-gray-200 rounded-lg"></div>
                            <div className="bg-gray-200 rounded-lg"></div>
                            <div className=" bg-gray-200 rounded-lg"></div>
                            <div className=" bg-gray-200 rounded-lg"></div>
                        </div>
                        
                    </div>
            ) :(
         <>
      
        {featuredPost && (
            <div className="my-10 group relative pb-8  bg-mist-100 p-3 rounded-lg">
                <span className="absolute top-0 left-0 px-3 text-xs font-bold
                  text-mist-950 w-30 uppercase bg-emerald-500  py-1">
                    top stories
                </span>
                <div className="grid grid-cols-1 h-90 md:grid-cols-2 gap-8 items-center">

                    
                    <div>

                        <h1
                            onClick={() =>
                                navigate(`news/${featuredPost.title}`)
                            }
                            className="mt-3 text-4xl font-bold cursor-pointer hover:text-gray-500 
                            font-poppins"
                        >
                            {featuredPost.title}
                        </h1>

                        <p className="mt-4 text-lg text-gray-600">
                            {featuredPost.description}
                        </p>

                        <div className="flex gap-2 mt-5 text-sm text-gray-500">
                            <span>
                                {featuredPost.source?.name}
                            </span>

                            <span>·</span>

                            <span>
                                {new Date(
                                    featuredPost.publishedAt
                                ).toLocaleDateString()}
                            </span>
                        </div>

                    </div>

                    {/* Featured image */}
                    <div>
                        {featuredPost.urlToImage && (
                            <img
                                src={featuredPost.urlToImage}
                                alt={featuredPost.title}
                                className="w-full h-72 object-cover rounded-xl"
                            />
                        )}
                    </div>

                </div>
                    <MdOutlineArrowBackIos onClick={prevIndex}
                        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-lg text-6xl bg-mist-50 text-black
                        opacity-0 group-hover:opacity-100" />
                      <MdOutlineArrowForwardIos onClick={nextIndex}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-6xl rounded-lg bg-mist-50 text-black
                            opacity-0 group-hover:opacity-100"/>
            </div>
        )}
      
        <div className="grid grid-cols-2 gap-x-8">
            {post.map((article) => (
            <div className="flex flex-col  border-b-1 border-mist-400 gap-y-4 p-4 rounded-lg my-5 hover:bg-gray-100"
            
                key={article.url}>
                    <div className="flex justify-between">
                        <span className="">{article.author?article.author.split(",")[0]: "unknown author"}</span>
                        <span >{new Date(article.publishedAt).toLocaleDateString()}</span>
                        
                        
                    </div>
                <div className="flex items-center gap-x-2 ">
                    
                <div className="flex-1">
                    <h2 onClick={()=>navigate(`news/${article.title}`)}
                        className="text-2xl cursor-pointer hover:text-gray-500 font-poppins">
                        {article.title}
                    </h2>
                    <p className="line-clamp-3 text-mist-700 ">{article.description}</p>
                </div>
                <div className="items-center justify-center w-40">
                    <img className="h-32 w-full rounded-lg object-cover" src={article.urlToImage}/>
                </div>
                    
                </div>


            </div>
            ))}
        </div>
            </>
            )}
        </div>       
    )
}
export default Home;