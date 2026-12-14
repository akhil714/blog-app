import { useParams } from "react-router-dom";
function News({Posts}){
    const {id} = useParams();
    const p1 =Posts.find((item)=> item.title ===id)
    console.log(p1)
    if (!p1) {
        return (
            <div className="mx-auto w-1/2 mt-25 text-center">
                <h2>Article not found</h2>
            </div>
        );
    }
    const saveToLibrary = ()=>{
        const savePosts = JSON.parse(localStorage.getItem("library")) || [];
        savePosts.push(p1);
        localStorage.setItem( "library", JSON.stringify(savePosts) );
        alert("Article saved to library");
        console.log(savePosts)
    }

    return(
        <div className="flex flex-col  mx-auto w-1/2 mt-25 gap-5">
            <h1 className="text-3xl">{p1.title}</h1>
            <button onClick={saveToLibrary} className="w-fit rounded-full bg-black px-5 py-2 text-white hover:bg-gray-800" >
                 read later
            </button>
            <p>{p1.description}</p>
            <div className="flex">
                <span>{p1.author}</span>.
                <span>{p1.publishedAt}</span>

            </div>
            <p>{p1.content}</p>
            <a href={p1.url} 
                className="text-mist-700 underline">
                Read full article
            </a>
           
            <img src={p1.urlToImage} alt={p1.urlToImage}/>
        </div>
    )
}
export default News;