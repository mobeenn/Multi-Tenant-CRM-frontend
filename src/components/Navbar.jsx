import { useAuth } from "../context/AuthContext";

export default function Navbar() {
   const { user, logout } = useAuth();

   return (
      <div className="bg-white flex justify-between items-center p-4 border-b">
         <div className="text-xl font-bold">CRM Dashboard</div>
         <div className="flex items-center space-x-4">
            {user && (
               <>
                  <span className="text-gray-700">{user.name}</span>
                  <button
                     onClick={logout}
                     className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                     Logout
                  </button>
               </>
            )}
         </div>
      </div>
   );
}
