import React from 'react'
import Image from 'next/image';
import { RiStarSFill } from "react-icons/ri";
import { RiStarSLine } from "react-icons/ri";
import Link from 'next/link';
const RecipeCard = ({ recipe }) => {
    const stars = Math.round(recipe.rating || 0);
    return (
        <>
            <div
                
                className="bg-white border border-gray-300 rounded-lg shadow hover:shadow-lg p-4 cursor-pointer"
            >
                <Image
                    src={recipe.image.url || null}
                    alt={recipe.title}
                    width={400}
                    height={256}
                    className="w-full h-64 mx-auto object-cover object-center rounded-md mb-4"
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
                <Link href="recipe-detail.html?recipeId=6" class="mt-4 inline-block bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600">View Recipe</Link>



            </div></>
    )
}

export default RecipeCard