import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
   const { user } = useAuth();

   const links = [
      { name: "Dashboard", path: "/" },
      { name: "Customers", path: "/customers" },
      { name: "Notes", path: "/notes" },
      { name: "Activity Logs", path: "/activity-logs" },
   ];

   return (
      <div className="bg-white w-64 border-r h-screen hidden md:flex flex-col">
         <div className="p-6 font-bold text-xl border-b">CRM System</div>
         <nav className="flex-1 p-4 space-y-2">
            {links.map((link) => (
               <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                     `block px-4 py-2 rounded hover:bg-blue-100 ${
                        isActive ? "bg-blue-200 font-semibold" : ""
                     }`
                  }
               >
                  {link.name}
               </NavLink>
            ))}
         </nav>
         <div className="p-6 border-t">
            <p className="text-sm text-gray-600">Logged in as:</p>
            <p className="font-medium">{user?.name || "Guest"}</p>
         </div>
      </div>
   );
}
