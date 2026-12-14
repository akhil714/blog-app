import { useState ,useEffect} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Library(){
    const navigate = useNavigate();
    const listItems=["Business","Sports","Health","science"]
    const [activeTab, setActiveTab] = useState(listItems[0]);
    const [savedPosts, setSavedPosts] = useState([]); 
    useEffect(() => { 
        const fetchStories = async () => {
            const accessToken = localStorage.getItem("access");
            if (!accessToken) {
                navigate("/login");
                return;
            }

            try {
                const response = await axios.get("http://127.0.0.1:8000/published", {
                    headers: { Authorization: `Bearer ${accessToken}` },
                });
                setSavedPosts(response.data);
                console.log(response.data)

            } catch (error) {
                console.error("Error fetching stories:", error);
            }
        };
        fetchStories();
    }, [navigate]);
    const libraryComponents = async (lib) => {
        const accessToken = localStorage.getItem("access");
        if (!accessToken) {
            navigate("/login");
            return;
        }

        try {
            const response = await axios.get(
                "http://127.0.0.1:8000/category",
                {
                    params: { category: lib },
                    headers: { Authorization: `Bearer ${accessToken}` },
                }
            );
            setSavedPosts(response.data);
        } catch (error) {
            console.error("Error fetching category:", error);
        }
    }
    return(
        <div className="mx-auto  w-1/2 mt-25 ">
            <div className="flex flex-col justify-start gap-y-8">
            <div className="mt-10">
                <h2 className="text-4xl">Your Library</h2>
            </div>
            
                <div className="flex gap-x-6 border-b-1 text-mist-100 py-2">
                    {listItems.map((items) =>(
                    <button key={items} onClick={()=>{
                        libraryComponents(items)
                        setActiveTab(items)
                    }}
                    className={`whitespace-nowrap pb-2 text-sm font-medium transition-all relative 
                    ${ activeTab === items 
                        ? " font-semibold border-b-1 text-black border-black" 
                        : "text-slate-500 hover:text-slate-800"
                    }`}>
                        {items}
                    </button>))}
                </div>
                {savedPosts.length === 0 ? 
                ( <p className="text-gray-500"> No saved articles yet. </p> ) : 
                ( <div className="grid grid-cols-1 gap-6 w-3/4 mt-5 "> 
                {savedPosts.map((post) => ( 
                    <div key={post.id} className="flex gap-4 border-b border-gray-200 pb-5 mt-6" > 
                    <div className="flex-1"> 
                        <span className="mb-3 block text-sm text-black-500"> {post.category}</span> 
                        <button
                            type="button"
                            onClick={() => navigate(`/stories/${post.id}`)}
                            className="text-left text-xl line-clamp-1 font-semibold hover:underline"
                        >
                            {post.title}
                        </button>
                        <div className="flex gap-2 mt-2 items-center">
                            <span className="mb-3 block text-sm text-black-500"> by {post.author}</span>
                            
                            <span className="mb-3 block text-sm text-black-500">
                                {new Date(post.created_at).toLocaleDateString()}
                            </span> 
                            
                        </div>
                        <p className="mt-2 line-clamp-2 text-gray-600"> {post.content} </p> 
                        
                    </div> 
                    {post.image && ( <img src={`http://localhost:8000${post.image}`} alt={post.title}
                     className="h-30 w-40 rounded-lg object-cover" /> )} 
                     </div> 
                    ))}
                    </div> 
                )}
            </div>
            
        </div>
    )
}
export default Library;






