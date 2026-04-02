import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Login() {
   const { login } = useAuth();
   const navigate = useNavigate();

   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const [errors, setErrors] = useState({});
   const [loading, setLoading] = useState(false);

   const validate = () => {
      const errs = {};
      if (!email) errs.email = "Email is required";
      if (!password) errs.password = "Password is required";
      return errs;
   };

   const handleSubmit = async (e) => {
      e.preventDefault();
      const errs = validate();
      if (Object.keys(errs).length > 0) {
         setErrors(errs);
         return;
      }

      setLoading(true);
      try {
         await login(email, password);
         navigate("/");
      } catch (err) {
         setErrors({ general: "Invalid credentials" });
      } finally {
         setLoading(false);
      }
   };

   return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
         <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
            {errors.general && (
               <p className="text-red-500 mb-4">{errors.general}</p>
            )}
            <form onSubmit={handleSubmit}>
               <Input
                  label="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={errors.email}
               />
               <Input
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={errors.password}
               />
               <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
               </Button>
            </form>
         </div>
      </div>
   );
}
