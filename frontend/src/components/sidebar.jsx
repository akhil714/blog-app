import { IoHomeOutline } from "react-icons/io5";
import { BiLibrary } from "react-icons/bi";
import { IoIosPerson } from "react-icons/io";
import { MdOutlineAutoStories } from "react-icons/md";
import { IoMdStats } from "react-icons/io";
import { Link } from "react-router-dom";
function Sidebar({isSidebarOpen,setIsSidebarOpen}){
    return(
        <div className={`
                fixed top-16 flex  h-[calc(100vh-64px)] w-64 mt-3 py-6 justify-start border-r-1
                transform transition-transform duration-500 ease-in-out bg-[#171C1F] text-mist-50
                rounded-lg
                ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`
            }>
            <ul className="pl-8  space-y-8  w-40">
                <Link to="/" className="flex  gap-2 cursor-pointer hover:text-gray-500">
                   <IoHomeOutline className="text-2xl"/> Home
                </Link>

                <Link to="/library" className="flex  gap-2 cursor-pointer hover:text-gray-500">
                    <BiLibrary  className="text-2xl"/>Library
                </Link>

                <Link to="/profile" className=" flex  gap-2 cursor-pointer hover:text-gray-500">
                    <IoIosPerson  className="text-2xl"/>Profile
                </Link>

                <Link to="/stories" className=" flex  gap-2 cursor-pointer hover:text-gray-500 ">
                    <MdOutlineAutoStories  className="text-2xl"/>Stories
                </Link>
            </ul>
        </div>
    )
}
export default Sidebar;