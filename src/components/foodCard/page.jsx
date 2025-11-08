"use client"
import { motion } from "framer-motion";
import { Plus, Star } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";
import toast from "react-hot-toast";
import { useAppContext } from "@/context/AppContext";

export const FoodCard = ({ food }) => {
  const { addToCart } = useAppContext();

  const handleAddToCart = () => {
    addToCart(food);
    toast.success(`${food.name} added to cart!`);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -5 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow relative"
    >
      <div className="relative h-80 overflow-hidden">
        <Image
          src={food.image}
          alt={food.name}
          fill
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-full flex items-center gap-1 shadow-md">
          <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
          <span className="text-xs">{food.rating}</span>
        </div>
      </div>
      <div className="p-4 rounded-t-3xl bg-orange-50 absolute bottom-0 w-full">
        <h3 className="mb-1 text-sm md:text-base font-medium">{food.name}</h3>
        <p className="text-xs text-gray-600 mb-3 line-clamp-2">
          {food.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-orange-500 text-sm md:text-base">
            ₹{food.price.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            size="sm"
            className="bg-orange-500 hover:bg-orange-600 flex items-center gap-1 rounded-xl px-6 py-1 text-xs"
          >
            <Plus className="h-3 w-3" />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
};
