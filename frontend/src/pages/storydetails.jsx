import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { API } from "../api";

function StoryDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [story, setStory] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        const fetchStory = async () => {
            const accessToken = localStorage.getItem("access");
            if (!accessToken) {
                navigate("/login");
                return;
            }

            try {
                const response = await axios.get(
                    `${API}/stories/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${accessToken}`,
                        },
                    }
                );
                setStory(response.data);
            } catch (error) {
                console.error("Error fetching story details:", error);
                setErrorMessage("Could not load this story.");
            }
        };

        fetchStory();
    }, [id, navigate]);

    if (errorMessage) {
        return (
            <p role="alert" className="mx-auto mt-28 max-w-3xl text-center">
                {errorMessage}
            </p>
        );
    }

    if (!story) {
        return (
            <p className="mx-auto mt-28 max-w-3xl text-center">
                Loading story...
            </p>
        );
    }

    return (
        <article className="mx-auto mt-28 w-1/2 mt-30 max-w-3xl px-6 pb-12">
            <p className="mb-3 text-sm text-gray-500"></p>
            <h1 className="text-4xl font-semibold">{story.title}</h1>
            <p className="mt-4 text-sm text-gray-500">
                By {story.author}
                {story.created_at &&
                    ` · ${new Date(story.created_at).toLocaleDateString()} . `}
                    {story.category}
            </p>
            {story.image && (
                <img
                    src={`${API}${story.image}`}
                    alt={story.title}
                    className="mt-8 max-h-[28rem] w-full rounded-xl object-cover"
                />
            )}
            <p className="mt-8 whitespace-pre-wrap leading-8 text-gray-700">
                {story.content}
            </p>
        </article>
    );
}

export default StoryDetails;
