import { useState } from "react";
import { useNavigate } from "react-router-dom";
 import axios from "axios";
 import { API } from "../api";

function NewStory() {
    const navigate = useNavigate();
    const [imageFile, setImageFile] = useState(null);
    const [story, setStory] = useState({
        title: "",
        coverImage: "",
        content: "",
        category: "Technology",
    });

    const categories = [
        "Technology",
        "Business",
        "Health",
        "Travel",
        "Sports",
        "Politics",
        "Entertainment",
    ];

    // Handle text inputs
    const handleChange = (e) => {
        const { name, value } = e.target;

        setStory((previousStory) => ({
            ...previousStory,
            [name]: value,
        }));
    };

    // Handle cover image
    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select an image");
            return;
        }
        setImageFile(file);

        const reader = new FileReader();
        
        reader.onload = () => {
            setStory((previousStory) => ({
                ...previousStory,
                coverImage: reader.result,
            }));
        };

        reader.readAsDataURL(file);
    };

    // Save story to localStorage
    const saveDraft = async() => {
        if (!story.title.trim()) {
            alert("Please enter a title");
            return;
        }

        if (!story.content.trim()) {
            alert("Please write some content");
            return;
        }

        const existingStories =
            JSON.parse(localStorage.getItem("stories")) || [];

        const newStory = {
            id: Date.now(),
            title: story.title,
            coverImage: story.coverImage,
            content: story.content,
            category: story.category,
            status: "Draft",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        const updatedStories = [
            ...existingStories,
            newStory,
        ];
{/*}
        localStorage.setItem(
            "stories",
            JSON.stringify(updatedStories)
        );
        */}
        const formData = new FormData();

        formData.append("title", story.title);
        if (imageFile) {
            formData.append("image", imageFile);
        }
        formData.append("content", story.content);
        formData.append("category",story.category);

        const accessToken = localStorage.getItem("access");
        if (!accessToken) {
            alert("Please sign in before saving a story.");
            navigate("/login");
            return;
        }

    try {
        const response = await axios.post(
            `${API}/stories`,
            formData,
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            }
        );

        console.log("Story created:", response.data);

        alert("Draft saved successfully!");

        navigate("/stories");
    } catch (error) {
        const responseData = axios.isAxiosError(error)
            ? error.response?.data
            : null;
        const status = axios.isAxiosError(error)
            ? error.response?.status
            : undefined;
        console.error("Error creating story:", responseData ?? error);
        if (axios.isAxiosError(error) && error.response?.status === 401) {
            alert("Your session is invalid or expired. Please sign in again.");
            navigate("/login");
            return;
        }
        const message = typeof responseData === "string"
            ? responseData
            : responseData
                ? JSON.stringify(responseData)
                : "No error details were returned by the server.";
        alert(`Failed to save draft (HTTP ${status ?? "network error"}): ${message}`);
    }
    };

    return (
        <div className="mx-auto min-h-screen mt-25 w-full max-w-4xl px-6 py-10">

            {/* Header */}
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-semibold">
                        New Story
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Create and save your story
                    </p>
                </div>

                <button
                    onClick={() => navigate("/story")}
                    className="rounded-full border border-gray-300 px-5 py-2 text-sm hover:bg-gray-100"
                >
                    Cancel
                </button>
            </div>


            {/* Cover Image */}
            <div className="mb-8">

                <label className="mb-2 block text-sm font-medium">
                    Cover Image
                </label>

                {story.coverImage ? (
                    <div className="relative">

                        <img
                            src={story.coverImage}
                            alt="Story cover"
                            className="h-64 w-full rounded-xl object-cover"
                        />

                        <label className="absolute bottom-4 right-4 cursor-pointer rounded-full bg-white px-4 py-2 text-sm shadow hover:bg-gray-100">

                            Change Image

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="hidden"
                            />

                        </label>

                    </div>
                ) : (
                    <label className="flex h-64 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100">

                        <span className="text-3xl">
                            +
                        </span>

                        <span className="mt-2 text-sm text-gray-500">
                            Add cover image
                        </span>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="hidden"
                        />

                    </label>
                )}

            </div>


            {/* Title */}
            <div className="mb-6">

                <input
                    type="text"
                    name="title"
                    value={story.title}
                    onChange={handleChange}
                    placeholder="Story title"
                    className="w-full border-b border-gray-300 bg-transparent py-3 text-4xl font-semibold outline-none placeholder:text-gray-300 focus:border-black"
                />

            </div>


            {/* Category */}
            <div className="mb-8">

                <label className="mb-2 block text-sm font-medium">
                    Category
                </label>

                <select
                    name="category"
                    value={story.category}
                    onChange={handleChange}
                    className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-black"
                >
                    {categories.map((category) => (
                        <option
                            key={category}
                            value={category}
                        >
                            {category}
                        </option>
                    ))}
                </select>

            </div>


            {/* Content */}
            <div className="mb-8">

                <textarea
                    name="content"
                    value={story.content}
                    onChange={handleChange}
                    placeholder="Tell your story..."
                    rows="18"
                    className="w-full resize-none border-none bg-transparent text-lg leading-8 outline-none placeholder:text-gray-400"
                />

            </div>


            {/* Bottom actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-5">

                <span className="text-sm text-gray-500">
                    {story.content.length} characters
                </span>

                <button
                    onClick={saveDraft}
                    className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800"
                >
                    Save Draft
                </button>

            </div>

        </div>
    );
}

export default NewStory;