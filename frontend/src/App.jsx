import Navbar from "./components/Navbar";
import Sidebar from "./components/sidebar";
import Center from "./components/Centerlayout";
import Footer from "./components/footer";
import { useState } from "react";
import { useLocation } from "react-router-dom";
function App() {
  const { pathname } = useLocation();
  const hideNavigation = pathname === "/login" || pathname === "/register";
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [Posts ,setPosts] = useState([]);
  const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
  const [sortBy, setSortBy] = useState("publishedAt");
  const [loading, setLoading] = useState(false);
  
    return (
        <div className="min-h-screen flex flex-col">
          {!hideNavigation && (
            <Navbar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen}
             sortBy={sortBy} setSortBy={setSortBy}
             loading={loading} setLoading={setLoading}
              API_KEY={API_KEY}  Posts={Posts} setPosts={setPosts}
             />
          )}
          <div className="flex flex-1 ">
            {!hideNavigation && (
              <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
            )}
            <Center Posts={Posts} setPosts={setPosts} API_KEY={API_KEY}
              loading={loading} setLoading={setLoading} isSidebarOpen={isSidebarOpen}
              sortBy={sortBy} setSortBy={setSortBy}/>
            
          </div>
          <Footer />

        </div>
    )
}
export default App