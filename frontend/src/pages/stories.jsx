import { useState ,useEffect} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API } from "../api";

function Story(){
    const storyItems=["Drafts","Published","Unlisted"]
    const [activeTab, setActiveTab] = useState(storyItems[0]);
    const navigate = useNavigate();

    const [stories, setStories] = useState([]);

    useEffect(() => {
        const storedStories = async () => {
            const accessToken = localStorage.getItem("access");
            if (!accessToken) {
                navigate("/login");
                return;
            }

            try {
                const response = await axios.get(
                    `${API}/author`,
                    {
                        headers: {
                            Authorization: `Bearer ${accessToken}`,
                        },
                    }
                );
                setStories(response.data);
            } catch (error) {
                console.error("Error fetching stories:", error);
                if (axios.isAxiosError(error) && error.response?.status === 401) {
                    navigate("/login");
                }
            }
        };

        storedStories();
        console.log(stories);
    }, [navigate]);
    const StoryComponents= async (lib) => {
        const accessToken = localStorage.getItem("access");
        if (!accessToken) {
            navigate("/login");
            return;
        }

        try {
            const response = await axios.get(
                `${API}/author`,
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                    params: { category: lib } 
                }
            );
            setStories(response.data);
        } catch (error) {
            console.error("Error fetching stories:", error);
            if (axios.isAxiosError(error) && error.response?.status === 401) {
                navigate("/login");
            }
        }
    }
    const drafts = stories;
    return(
        
        <div className="mx-auto h-screen w-1/2 mt-25">
            <div className="flex flex-col justify-start gap-y-8">
            <div className="flex justify-between ">
                <h2 className="text-3xl">Your Story</h2>
                <button onClick={() => navigate("/new-story")}
                className="bg-black rounded-lg w-25 h-10 text-mist-200">New story</button>
            </div>
            
                <div className="flex gap-x-6 border-b-1 text-mist-100 py-2">
                    {storyItems.map((items) =>(
                    <button key={items} onClick={()=>{
                        StoryComponents(items)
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
                
            </div>
            {drafts.length === 0 ? (
            <div className="mt-16 flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center  justify-center rounded-full 
                    bg-gray-100  text-2xl">✎

                </div>

                <h3 className="mt-5 text-xl font-semibold">
                    No drafts yet
                </h3>

                <p className="mt-2 max-w-md text-sm text-gray-500">
                    Start writing your first story and share
                    your ideas with the DailyScope community.
                     </p>

                <button  onClick={() => navigate("/new-story")}
                className="mt-5 rounded-full bg-black text-white px-5 py-2 text-sm  hover:bg-gray-800 ">
                    + New Story
                 </button>
        
            </div>
         ) : (
            drafts.map((story) => (
    <div
        key={story.id}
        className="flex gap-5 border-b border-gray-200 py-5"
    >

        {story.image && (
            <img
                src={`http://localhost:8000${story.image}`}
                alt={story.title}
                className="h-28 w-40 rounded-lg object-cover"
            />
        )}

        <div className="flex-1">

            <span className="text-xs text-gray-500">
                {story.category}
            </span>

            <h3 className="mt-1 text-xl font-semibold">
                {story.title}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                {story.content}
            </p>

            <p className="mt-3 text-xs text-gray-400">
                Last edited{" "}
                {new Date(story.updatedAt).toLocaleDateString()}
            </p>

        </div>

    </div>
    ))
         )}
    </div>
    )
}
export default Story;



