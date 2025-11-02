"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { getTopRecipes } from "@/api/recipe";

const ExploreSection = () => {
  const [topRecipes, setTopRecipes] = useState([]);

  useEffect(() => {
    const fetchTopRecipes = async () => {
      try {
        const response = await getTopRecipes();
        setTopRecipes(response.data);
        console.log("Fetched recipes:", response.data);
      } catch (error) {
        console.error("Error fetching top recipes:", error);
      }
    };

    fetchTopRecipes();
  }, []);

  return (
    <section className="py-12 border-b-2 border-gray-400">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-10 text-center text-red-600 uppercase">
          Explore Recipes
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 px-32">
          {topRecipes.length > 0 ? (
            topRecipes.map((recipe, i) => (
              <div
                key={i}
                className="bg-white border rounded-lg shadow hover:shadow-lg p-4 cursor-pointer"
              >
                <Image
                  src={recipe.image.url || null}
                  alt={recipe.title}
                  width={400}
                  height={256}
                  className="w-fit h-64 mx-auto object-cover object-center rounded-md mb-4"
                />

                <h3 className="text-xl font-semibold mb-2">
                  {recipe.title || "Unnamed Recipe"}
                </h3>
                <div className="flex items-center mb-2">
                  <span className="flex text-yellow-400">
                    {[...Array(5)].map((_, j) => (
                      <svg
                        key={j}
                        className={`w-5 h-5 ${j < Math.round(recipe.averageRating || 0)
                          ? "fill-current"
                          : "text-gray-300 fill-current"
                          }`}
                        viewBox="0 0 20 20"
                      >
                        <polygon points="9.9,1.1 7.6,6.6 1.6,7.6 6,11.9 4.8,17.8 9.9,14.8 15,17.8 13.8,11.9 18.2,7.6 12.2,6.6 " />
                      </svg>
                    ))}
                  </span>
                  <span className="ml-2 text-sm text-gray-600">
                    {recipe.averageRating?.toFixed(1) || "0.0"}
                  </span>
                </div>
                <p className="text-gray-600">
                  <span className="font-semibold">Main Ingredients:</span>{" "}
                  {recipe.ingredients
                    ? recipe.ingredients.slice(0, 3).join(", ") + (recipe.ingredients.length > 3 ? "..." : "")
                    : "N/A"}
                </p>



              </div>
            ))
          ) : (
            <p className="text-center col-span-3 text-gray-600">
              No top recipes available.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;
