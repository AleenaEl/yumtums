"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, ChevronRight } from "lucide-react";
import { restaurants, foodItems } from "@/data/mockData";
import { FoodCard } from "@/components/foodCard/page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import Image from "next/image";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import {  Clock, Shield, Zap } from "lucide-react";

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

 
  const popularItems = foodItems.slice(0, 6);

  const filteredfoods = foodItems.filter((food) =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
    const features=[
              {
                title: "Fast Delivery",
                description: "Get your food delivered in 30 minutes or less",
                icon: <Clock/>,
              },
              {
                title: "Wide Selection",
                description: "Choose from hundreds of restaurants and cuisines",
                icon: <Shield/>,
              },
              {
                title: "Easy Ordering",
                description: "Simple and intuitive ordering process",
                icon: <Zap/>,
              },
            ]

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative text-white overflow-hidden pb-8">
        <div className="flex flex-col items-center justify-center text-center px-4 pt-16 relative z-20">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl sm:text-6xl font-bold mb-4 text-black"
          >
            Foody
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl text-black/80 mb-6 max-w-xl"
          >
            Any Food, Any Time, at Your Doorstep
          </motion.p>

          <div className="relative w-full max-w-lg mb-10">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search for restaurants or food..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-4 text-lg rounded-full bg-white text-black shadow-md border-0 focus:ring-2 focus:ring-orange-300"
            />
          </div>

          <div className="relative w-full max-w-[16rem] md:max-w-[25rem] xl:max-w-[25rem] z-30 ">
            <Swiper
              modules={[Autoplay]}
              autoplay={{ delay: 2000, disableOnInteraction: false }}
              loop
              spaceBetween={20}
              slidesPerView={1}
              className="overflow-hidden w-full "
            >
              {["/food-bowl.jpg", "/food-burger.jpg", "/food-noodles.jpg"].map(
                (img, idx) => (
                  <SwiperSlide key={idx}>
                    <Image
                      src={img}
                      alt={`Food ${idx + 1}`}
                      width={400}
                      height={400}
                      className="rounded-full object-cover w-64 sm:w-full sm:h-96"
                    />
                  </SwiperSlide>
                )
              )}
            </Swiper>
          </div>
        </div>

        <div className="absolute -bottom-1 left-0 w-full h-40 bg-neutral-800 rounded-t-[50px] z-10"></div>
      </section>

      <section className="bg-neutral-800 pt-24 pb-16 sm:pb-20 relative z-0 -mt-24 rounded-t-[50px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-bold mb-4 text-white"
            >
              Popular Dishes
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-white text-xs md:text-lg max-w-2xl mx-auto"
            >
              Check out our most loved dishes, handpicked by food lovers like
              you
            </motion.p>
          </div>

          <div className="flex items-center justify-between mb-8">
            <Button
              variant="ghost"
              onClick={() => router.push("/menu")}
              className="text-orange-500 hover:text-orange-600 flex items-center gap-1"
            >
              View Menu
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {searchQuery ? (
            filteredfoods.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {filteredfoods.map((food, index) => (
                  <motion.div
                    key={food.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <FoodCard food={food} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 text-white/70">
                <p className="text-lg">
                  No results found for &quot;{searchQuery}&quot;.
                </p>
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {popularItems.map((food, index) => (
                <motion.div
                  key={food.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <FoodCard food={food} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-neutral-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12 text-3xl md:text-4xl font-bold  text-white"
          >
            Why Choose FoodExpress?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="bg-white p-8 rounded-xl relative animate-scale-in shadow-md text-center hover:shadow-lg transition-shadow"
              >
                <div className="absolute inset-0 bg-white/10 rounded-3xl rotate-6"></div>
                <div className="relative">
                  <div className="text-5xl mb-4 text-black flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <h3 className="mb-2 text-black">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
