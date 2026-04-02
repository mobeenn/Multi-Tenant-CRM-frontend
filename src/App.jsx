import {
   BrowserRouter as Router,
   Routes,
   Route,
   Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { UIProvider } from "./context/UIContext";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Notes from "./pages/Notes";
import ActivityLogs from "./pages/ActivityLogs";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

const PrivateRoute = ({ children }) => {
   const { user } = useAuth();
   return user ? children : <Navigate to="/login" />;
};

function App() {
   return (
      <AuthProvider>
         <UIProvider>
            <Router>
               <div className="flex min-h-screen">
                  <Sidebar />
                  <div className="flex-1 flex flex-col">
                     <Navbar />
                     <div className="p-4 flex-1">
                        <Routes>
                           <Route path="/login" element={<Login />} />
                           <Route
                              path="/"
                              element={
                                 <PrivateRoute>
                                    <Dashboard />
                                 </PrivateRoute>
                              }
                           />
                           <Route
                              path="/customers"
                              element={
                                 <PrivateRoute>
                                    <Customers />
                                 </PrivateRoute>
                              }
                           />
                           <Route
                              path="/notes"
                              element={
                                 <PrivateRoute>
                                    <Notes />
                                 </PrivateRoute>
                              }
                           />
                           <Route
                              path="/activity-logs"
                              element={
                                 <PrivateRoute>
                                    <ActivityLogs />
                                 </PrivateRoute>
                              }
                           />
                        </Routes>
                     </div>
                  </div>
               </div>
            </Router>
         </UIProvider>
      </AuthProvider>
   );
}

export default App;
