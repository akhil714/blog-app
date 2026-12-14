import Home from "../pages/home";
import Library from "../pages/library";
import News from "../pages/news";
import Profile from "../pages/profile";
import Story from "../pages/stories";
import Login from "../pages/login";
import Register from "../pages/register";
import NewStory from "../pages/newstory";
import StoryDetails from "../pages/storydetails";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";

function hasValidAccessToken() {
    const token = localStorage.getItem("access");
    const parts = token?.split(".");

    if (!parts || parts.length !== 3 || !parts[1] || !parts[2]) {
        return false;
    }

    try {
        const base64Payload = parts[1]
            .replace(/-/g, "+")
            .replace(/_/g, "/")
            .padEnd(Math.ceil(parts[1].length / 4) * 4, "=");
        const { exp } = JSON.parse(atob(base64Payload));
        return Number.isFinite(exp) && exp > Date.now() / 1000;
    } catch {
        return false;
    }
}

function RequireAuth() {
    const location = useLocation();

    return hasValidAccessToken()
        ? <Outlet />
        : <Navigate to="/login" replace state={{ from: location }} />;
}

function Center ({Posts,setPosts,API_KEY,sortBy,setSortBy,loading,setLoading,isSidebarOpen})
    {

    return(
        <>
            <Routes>
                <Route path="/login" element={<Login/>}/>
                <Route path="/register" element={<Register/>}/>
                <Route element={<RequireAuth />}>
                    <Route path="/" element={<Home Posts={Posts} setPosts={setPosts} API_KEY={API_KEY}
                     loading={loading} setLoading={setLoading}
                     isSidebarOpen={isSidebarOpen}
                     sortBy={sortBy} setSortBy={setSortBy}/>}/>
                    <Route path="/library" element={<Library/>}/>
                    <Route path="/news/:id" element={<News Posts={Posts}/>}/>
                    <Route path="/profile" element={<Profile/>}/>
                    <Route path="/stories" element={<Story/>}/>
                    <Route path="/stories/:id" element={<StoryDetails/>}/>
                    <Route path="/new-story" element={<NewStory/>}/>
                </Route>
            </Routes>
          
        </>
    )
}
export default Center;