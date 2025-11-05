'use client'
import React, { useEffect, useState } from 'react'
import { getAllRecipes } from '@/api/recipe';
import RecipeCard from '../_components/RecipeCard';
import SearchBar from '@/components/SearchBar';
import Filter from '@/components/Filter';
const RecipePage = () => {

  const [recipes, setRecipes] = useState([]);
  useEffect(() => {
    const getAll = async () => {
      try {
        const response = await getAllRecipes();
        setRecipes(response.data);
      } catch (error) {
        console.log(error)
      }
    }
    getAll();
  }, [])

  const totalRecipeNumber = recipes.length;

  return (
    <div>
      <div className=" text-gray-800 mt-1">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className='w-full flex items-center justify-between'>
            <h1 className="text-3xl font-bold mb-4">Explore Recipes</h1>
            <div className='[&>div]:cursor-pointer flex gap-4 items-center'>
              <div title='search'> <SearchBar /></div>
              <div title='filter'><Filter /></div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            <button className="bg-orange-500 text-white px-4 py-2 rounded">All</button>
            <button className="bg-gray-200 px-4 py-2 rounded hover:bg-orange-300 cursor-pointer active:bg-orange-500">Most Rated</button>
          </div>

          <p className="mb-6">You have <span className="font-semibold">{totalRecipeNumber}</span> Recipes to Explore!</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {/* <!-- Recipe Card Start --> */}
            {recipes.map((recipe, indx) => (
              <RecipeCard key={indx} recipe={recipe} />
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="border border-gray-400 px-6 py-2 rounded hover:bg-gray-100">Load More</button>
          </div>

        </div>

      </div>

    </div>
  )
}

export default RecipePage