    "use client"
    import { motion, AnimatePresence } from "framer-motion";
    import { ShoppingBag, ArrowRight } from "lucide-react";
    import { Button } from "@/components/ui/button";
    import { useAppContext } from "@/context/AppContext";
    import { CartItem } from "@/components/cartItem/page";
import { useRouter } from "next/navigation";


export default function Cart() {
        const router= useRouter()
    const { cart, getCartTotal, getCartItemsCount } = useAppContext();

    const subtotal = getCartTotal();
    const deliveryFee = subtotal > 0 ? 15.99 : 0;
    const total = subtotal + deliveryFee ;

    const handleCheckout = () => {
        router.push("/checkout");
    };

    if (cart.length === 0) {
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center py-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-6" />
              <h2 className="mb-2">Your cart is empty</h2>
              <p className="text-gray-600 mb-8">
                Add some delicious food to get started!
              </p>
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

    return (
      <div className=" bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className=" text-3xl md:text-4xl font-bold mb-4 text-black ">
              Your Cart
            </h1>
            <p className="text-gray-600">
              {getCartItemsCount()}{" "}
              {getCartItemsCount() === 1 ? "item" : "items"} in your cart
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {cart.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </AnimatePresence>
            </div>

           
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-lg p-6 shadow-md sticky top-24"
              >
                <h3 className="mb-6">Order Summary</h3>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span>₹{deliveryFee.toFixed(2)}</span>
                  </div>
                
                  <div className="border-t pt-4">
                    <div className="flex justify-between">
                      <span>Total</span>
                      <span className="text-orange-500">
                        ₹{total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleCheckout}
                  className="w-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center gap-2"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </Button>

                <Button
                  onClick={() => router.push("/menu")}
                  variant="outline"
                  className="w-full mt-3"
                >
                  Continue Shopping
                </Button>

                
                <div className="mt-6 pt-6 border-t">
                  <div className="text-sm text-gray-600">
                    <p className="mb-2">🚚 Free delivery on orders over ₹50</p>
                    <p>⏱️ Estimated delivery: 30-45 min</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    );
    };
