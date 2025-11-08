// components/navbar/page.jsx
"use client";

import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  User,
  Menu,
  X,
  LogOut,
  Home,
  UtensilsCrossed,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useState } from "react";


export const Navbar = ({ currentPage }) => {
   
    
  const router = useRouter();
  const { user, logout, getCartItemsCount } = useAppContext();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", icon: Home, path: "/" },
    { name: "Menu", icon: UtensilsCrossed, path: "/menu" },
    {
      name: "Cart",
      icon: ShoppingCart,
      path: "/cart",
      badge: getCartItemsCount(),
    },
  ];

  const handleNavigation = (path) => {
    router.push(path);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-black shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => handleNavigation("/")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className=" p-2 rounded-lg">
              <UtensilsCrossed className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Foody
            </span>
          </motion.div>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <motion.button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`flex items-center gap-2 px-4 py-2  transition-colors ${
                  currentPage ===
                  (item.path === "/" ? "home" : item.path.slice(1))
                    ? "text-black bg-white rounded-full"
                    : "text-gray-700 hover:text-orange-500"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <item.icon className="h-4 w-4" />
                <span className="text-sm">{item.name}</span>
                {item.badge > 0 && (
                  <Badge className="bg-orange-500 text-white ml-1">
                    {item.badge}
                  </Badge>
                )}
              </motion.button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <div className="flex items-center gap-2 px-3 py-2  rounded-lg">
                  <User className="h-5 w-5 text-orange-500" />
                  <span className="text-sm text-white">{user.name}</span>
                </div>
                <button
                  className="bg-orange-500   px-5 rounded-full flex  py-2  text-xs text-black text-wrap"
                  onClick={logout}
                >
                  <LogOut className="h-4 w-4 mr-1" /> Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => handleNavigation("/auth")}
                className="border-orange-500 border hover:bg-orange-600 px-5 rounded-full flex  py-2 hover:text-white text-xs text-orange-300 text-wrap"
              >
                <User className="h-4 w-4 mr-2" /> Login
              </button>
            )}
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-gray-100"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNavigation(item.path)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full ${
                    currentPage ===
                    (item.path === "/" ? "home" : item.path.slice(1))
                      ? "bg-orange-50 text-orange-500"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                  {item.badge > 0 && (
                    <Badge className="bg-orange-500 text-white ml-auto">
                      {item.badge}
                    </Badge>
                  )}
                </button>
              ))}

              <div className="pt-3 border-t">
                {user ? (
                  <>
                    <div className="flex items-center gap-2 px-4 py-3 bg-orange-50 rounded-lg">
                      <User className="h-5 w-5 text-orange-500" />
                      <span className="text-sm">{user.name}</span>
                    </div>
                    <Button
                      variant="outline"
                      onClick={logout}
                      className="w-full"
                    >
                      <LogOut className="h-4 w-4 mr-1" /> Logout
                    </Button>
                  </>
                ) : (
                  <Button
                    onClick={() => handleNavigation("/auth")}
                    className="w-full bg-orange-500 hover:bg-orange-600"
                  >
                    <User className="h-4 w-4 mr-2" /> Login
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
