import { motion } from "framer-motion";
import { Plus, Minus, Trash2 } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { Button } from "../ui/button";
import Image from "next/image";


export const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useAppContext();

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="bg-white rounded-lg p-4 shadow-md flex items-center gap-4"
    >
      <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          width={80}
          height={80}
          className="w-full h-full object-cover"
        />
          </div>
          <div className=" flex flex-col gap-3 md:flex-row md:justify-between w-full">
              
      <div className="flex-1 min-w-0">
        <h3 className="mb-1 truncate">{item.name}</h3>
        <p className="text-orange-500">₹{item.price.toFixed(2)}</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
          <Button
            size="sm"
            variant="ghost"
            onClick={handleDecrease}
            className="h-8 w-8 p-0 hover:bg-orange-100"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-8 text-center">{item.quantity}</span>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleIncrease}
            className="h-8 w-8 p-0 hover:bg-orange-100"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        <Button
          size="sm"
          variant="ghost"
          onClick={handleRemove}
          className="text-red-500 hover:text-red-600 hover:bg-red-50"
        >
          <Trash2 className="h-5 w-5" />
        </Button>
      </div>
          </div>


      <div className="hidden sm:block text-right min-w-[80px] ">
        <p className="text-gray-700">
          ₹{(item.price * item.quantity).toFixed(2)}
        </p>
      </div>
    </motion.div>
  );
};
