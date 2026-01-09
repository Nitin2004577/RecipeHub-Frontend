"use client";
import React from 'react';

// Data array for your favorite items
const FAVORITE_ITEMS = [
  { 
    id: 1, 
    name: "Pealla", 
    img: "https://images.unsplash.com/photo-1534080564607-c98752441017?q=80&w=500", 
    desc: "3 cloves garlic, 1/2 onion, 1/2 red bell pepper, 1 tube of squid (cleaned), 12 raw jumbo shrimp" 
  },
  { 
    id: 2, 
    name: "Pizza", 
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500", 
    desc: "Main Ingredient : Avocado , Onion , Corainder" 
  },
  { 
    id: 3, 
    name: "Pancakes", 
    img: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=500", 
    desc: "Main Ingredient : Avocado , Onion , Corainder" 
  },
  { 
    id: 4, 
    name: "-Hot-Burger", 
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500", 
    desc: "Main Ingredient : Avocado , Onion , Corainder" 
  },
  { 
    id: 5, 
    name: "Juicy Roasted Chicken", 
    img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?q=80&w=500", 
    desc: "Main Ingredient : Avocado , Onion , Corainder" 
  },
  { 
    id: 6, 
    name: "Paneer_Tikka", 
    img: "https://images.unsplash.com/photo-1567184109171-969977ec146b?q=80&w=500", 
    desc: "Main Ingredient : Avocado , Onion , Corainder" 
  },
];

const FavoritesPage = () => {
  return (
    <section className="bg-white shadow min-h-screen">
      {/* Favorite Page Title Section */}
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 font-sans">
          My Favorites
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          {FAVORITE_ITEMS.length} items added to your favorites list
        </p>
      </div>

      {/* Favorites Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {FAVORITE_ITEMS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-md shadow-md overflow-hidden hover:shadow-lg relative transition duration-300 transform hover:scale-[1.02]"
            >
              {/* Image using inline style to replicate your HTML exactly */}
              <div 
                className="h-48 bg-cover bg-center" 
                style={{ backgroundImage: `url('${item.img}')` }}
              ></div>

              {/* Heart Icon Overlay */}
              <div className="absolute top-3 right-3 cursor-pointer">
                <div className="text-red-500 text-2xl drop-shadow-md">❤️</div>
              </div>

              {/* Text Content */}
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>
                <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FavoritesPage;