"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, User as UserIcon, LogIn, UserPlus } from "lucide-react";
import { useAppContext } from "../../context/AppContext";


import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function Auth({ onNavigate }) {
  const router = useRouter();
  const { login,register } = useAppContext();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = (e) => {
   e.preventDefault();

   if (!formData.email || !formData.password) {
     toast.error("Please fill in all required fields");
     return;
   }

   if (!isLogin && !formData.name) {
     toast.error("Please enter your name");
     return;
   }

   try {
     if (isLogin) {
     
       login(formData.email, formData.password);
       toast.success("Welcome back!");
       router.push("/");
     } else {

       register(
         formData.name,
         formData.email,
         formData.password
       );

       toast.success("Account created! Please login now.");
       setIsLogin(true);
     }
   } catch (error) {
     toast.error(error.message);
   }
 };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({ name: "", email: "", password: "" });
  };

  return (
    <div className="h-screen  py-12  flex items-center justify-center   px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md perspective-1000 h-full ">
        <motion.div
          className="relative w-full h-full "
          style={{ transformStyle: "preserve-3d" }}
          animate={{ rotateY: isLogin ? 0 : 180 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
        >
          <motion.div
            className="absolute inset-0 backface-hidden h-full border overflow-hidden border-red-500 rounded-2xl shadow-2xl  p-8 "
            style={{ backfaceVisibility: "hidden" }}
          >
            <AuthForm
              isLogin={true}
              formData={formData}
              handleInputChange={handleInputChange}
              handleSubmit={handleSubmit}
              toggleMode={toggleMode}
              onNavigate={onNavigate}
            />
          </motion.div>

          <motion.div
            className="absolute inset-0 backface-hidden overflow-hidden h-full border border-red-500 rounded-2xl shadow-2xl p-8"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <AuthForm
              isLogin={false}
              formData={formData}
              handleInputChange={handleInputChange}
              handleSubmit={handleSubmit}
              toggleMode={toggleMode}
              onNavigate={onNavigate}
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};



const AuthForm = ({
  isLogin,
  formData,
  handleInputChange,
  handleSubmit,
  toggleMode,
  onNavigate,
}) => {
  return (
    <>
      <div className="text-center mb-8">
        {/* <div className="bg-gradient-to-br from-orange-600 via-yellow-500 to-green-300 bg-clip-text text-transparent font-bold mx-auto mb-4 flex items-center justify-center text-4xl">
          <h2>Yum Tum</h2>
          
        </div> */}
        <h2 className="text-2xl font-bold mb-2 text-white ">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>
        <p className="text-gray-300 text-sm">
          {isLogin ? "Login to continue ordering" : "Sign up to start ordering"}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {!isLogin && (
          <div>
            <Label
              htmlFor="name"
              className="flex items-center gap-2 mb-2 font-normal  text-sm text-white"
            >
              <UserIcon className="h-4 w-4 text-orange-500" />
              Full Name
            </Label>
            <Input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="John Doe"
              required={!isLogin}
            />
          </div>
        )}

        <div>
          <Label
            htmlFor="email"
            className="flex items-center gap-2 mb-2 text-sm font-normal text-white"
          >
            <Mail className="h-4 w-4 text-orange-500" />
            Email Address
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="john@example.com"
            required
          />
        </div>

        <div>
          <Label
            htmlFor="password"
            className="flex items-center gap-2 mb-2 font-normal text-sm text-white"
          >
            <Lock className="h-4 w-4 text-orange-500" />
            Password
          </Label>
          <Input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="••••••••"
            required
          />
        </div>

        {isLogin && (
          <div className="flex flex-col gap-2 md:flex-row md:gap-0 items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-300" />
              <span className="text-gray-600">Remember me</span>
            </label>
            <a href="#" className="text-orange-500 hover:text-orange-600">
              Forgot password?
            </a>
          </div>
        )}

        <Button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center gap-2"
        >
          {isLogin ? (
            <>
              <LogIn className="h-4 w-4" />
              Login
            </>
          ) : (
            <>
              <UserPlus className="h-4 w-4" />
              Sign Up
            </>
          )}
        </Button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={toggleMode}
            className="text-orange-500 hover:text-orange-600 font-medium"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>

      <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
        <p className="text-xs text-gray-600 mb-2">
          <strong>Demo Mode:</strong> Use any email and password
        </p>
        <p className="text-xs text-gray-500">
          Example: demo@example.com / password123
        </p>
      </div>
    </>
  );
};
