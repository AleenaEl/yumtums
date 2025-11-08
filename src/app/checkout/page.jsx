"use client"
import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  MapPin,
  Phone,
  User as UserIcon,
  CreditCard,
} from "lucide-react";

import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppContext } from "@/context/AppContext";
import { useRouter } from "next/navigation";
import Image from "next/image";


export default function Checkout() {
     const router = useRouter();
  const { cart, getCartTotal, clearCart, user } = useAppContext();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    notes: "",
  });

  const subtotal = getCartTotal();
  const deliveryFee = 5.99;

  const total = subtotal + deliveryFee ;

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

     if (!user) {
         toast.error("Please login to place an order");
         setTimeout(() => {
             
             router.push("/auth");
         },2000)
       return;
     }

    if (
      !formData.name ||
      !formData.phone ||
      !formData.address ||
      !formData.city ||
      !formData.zipCode
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    
    setOrderPlaced(true);
    toast.success("Order placed successfully!");

 
    setTimeout(() => {
      clearCart();
      router.push("/");
    }, 5000);
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className=" bg-neutral-800 flex items-center justify-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Add items before checking out</p>
          <Button
            onClick={() => router.push("/menu")}
            className="bg-orange-500 hover:bg-orange-600"
          >
            Browse Menu
          </Button>
        </motion.div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-12 shadow-xl text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <CheckCircle2 className="h-24 w-24 text-green-500 mx-auto mb-6" />
          </motion.div>
          <h2 className="mb-2">Order Placed Successfully!</h2>
          <p className="text-gray-600 mb-4">
            Thank you for your order. We&apos;ll deliver it to you soon!
          </p>
          <div className="bg-orange-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 mb-1">Order Total</p>
            <p className="text-2xl text-orange-500">₹{total.toFixed(2)}</p>
          </div>
          <p className="text-sm text-gray-500">Redirecting to home page...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-800 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
   
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className=" text-3xl md:text-4xl font-bold mb-4 text-white ">
            Checkout
          </h1>
          <p className="text-white">Complete your order</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-lg p-6 shadow-md"
            >
              <h3 className="mb-6">Delivery Details</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label
                    htmlFor="name"
                    className="flex items-center gap-2 mb-2"
                  >
                    <UserIcon className="h-4 w-4 text-orange-500" />
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="phone"
                    className="flex items-center gap-2 mb-2"
                  >
                    <Phone className="h-4 w-4 text-orange-500" />
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 123-4567"
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="address"
                    className="flex items-center gap-2 mb-2"
                  >
                    <MapPin className="h-4 w-4 text-orange-500" />
                    Delivery Address *
                  </Label>
                  <Input
                    id="address"
                    name="address"
                    type="text"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="123 Main Street"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city" className="mb-2">
                      City *
                    </Label>
                    <Input
                      id="city"
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="New York"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="zipCode" className="mb-2">
                      ZIP Code *
                    </Label>
                    <Input
                      id="zipCode"
                      name="zipCode"
                      type="text"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      placeholder="10001"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes" className="mb-2">
                    Delivery Notes (Optional)
                  </Label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Ring the doorbell, leave at door, etc."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

               
                <div className="pt-6 border-t">
                  <Label className="flex items-center gap-2 mb-4">
                    <CreditCard className="h-4 w-4 text-orange-500" />
                    Payment Method
                  </Label>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <p className="text-sm text-gray-600 mb-2">
                      💳 Cash on Delivery
                    </p>
                    <p className="text-xs text-gray-500">
                      Pay when your order arrives
                    </p>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>

      
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-lg p-6 shadow-md sticky top-24"
            >
              <h3 className="mb-6">Order Summary</h3>

              
              <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                     <Image
                              src={item.image}
                              alt={item.name}
                              width={80}
                              height={80}
                              className="w-full h-full object-cover"
                            />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">{item.name}</p>
                      <p className="text-xs text-gray-600">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              
              <div className="space-y-3 mb-6 pt-6 border-t">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee.toFixed(2)}</span>
                </div>
               
                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span>Total</span>
                    <span className="text-orange-500">₹{total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleSubmit}
                className="w-full bg-orange-500 hover:bg-orange-600"
              >
                Place Order
              </Button>

              <p className="text-xs text-gray-500 text-center mt-4">
                By placing this order, you agree to our terms and conditions
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
