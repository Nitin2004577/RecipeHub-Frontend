import React from 'react'

const CreateForm = () => {
  return (
   <>
     {/* Form */}
          <form className="space-y-6">  
            {/* Title */}
            <div className="flex flex-col">
              <label className="font-semibold text-gray-700 mb-1">
                Recipe Title 
              </label>
              <input
                type="text"
                placeholder="Recipe Name"
                className="bg-white border border-black py-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-purple-300 text-sm"
              />
            </div>

            {/* Description */}
            <div className="flex flex-col">
              <label className="font-semibold text-gray-700 mb-1">
                Description
              </label>
              <textarea
                placeholder="Description"
                rows="4"
                className="bg-white border border-black py-1.5 px-3 resize-y focus:outline-none focus:ring-2 focus:ring-purple-300 text-sm"
              ></textarea>
            </div>

            {/* Photo */}
            <div className="flex flex-col border-b pb-4 border-gray-400">
              <label className="font-semibold text-gray-700 mb-1">
                Photo Required
              </label>
              <div className="w-32 h-32 border border-black bg-gray-100 flex items-center justify-center text-gray-400 text-sm cursor-pointer">
                Image Placeholder
              </div>
            </div>

            {/* Ingredients */}
            <fieldset>
              <legend className="font-semibold text-gray-700 mb-2">
                Ingredients
              </legend>
              <div className="flex flex-col gap-3 border-b pb-4 border-gray-400">
                <div className="flex gap-4 items-center">
                  <input
                    type="text"
                    placeholder="eg: 2 tablespoons salt"
                    className="bg-white border border-black py-1.5 px-3 w-full focus:outline-none text-sm"
                  />
                  <span className="text-gray-600 cursor-pointer">X</span>
                </div>

                <button
                  type="button"
                  className="mt-2 w-fit px-4 py-1.5 bg-white border-2 border-red-500 font-semibold text-sm hover:bg-red-700 hover:text-white"
                >
                  Add Ingredient
                </button>
              </div>
            </fieldset>

            {/* Directions */}
            <fieldset>
              <legend className="font-semibold text-gray-700 mb-2">
                Directions
              </legend>
              <div className="flex flex-col gap-3 border-b pb-4 border-gray-400">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-600">
                    Step 1
                  </label>
                  <div className="flex gap-4 items-center">
                    <input
                      type="text"
                      placeholder="eg: Preheat oven to 180°C"
                      className="bg-white border border-black py-1.5 px-3 w-full focus:outline-none text-sm"
                    />
                    <span className="text-gray-600 cursor-pointer">X</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-2 w-fit px-4 py-1.5 bg-white border-2 border-red-500 font-semibold text-sm hover:bg-red-700 hover:text-white"
                >
                  Add Direction
                </button>
              </div>
            </fieldset>

            {/* Nutrients */}
            <fieldset>
              <legend className="font-semibold text-gray-700 mb-2">
                Nutrients
              </legend>
              <div className="flex flex-col gap-3 border-b pb-4 border-gray-400">
                <div className="flex gap-4 items-center">
                  <input
                    type="text"
                    placeholder="eg: 200 Calories"
                    className="bg-white border border-black py-1.5 px-3 w-full focus:outline-none text-sm"
                  />
                  <span className="text-gray-600 cursor-pointer">X</span>
                </div>

                <button
                  type="button"
                  className="mt-2 w-fit px-4 py-1.5 bg-white border-2 border-red-500 font-semibold text-sm hover:bg-red-700 hover:text-white"
                >
                  Add Nutrient
                </button>
              </div>
            </fieldset>

            {/* Prep & Servings */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex flex-col w-full sm:w-1/2">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Prep Time
                </label>
                <input
                  type="text"
                  placeholder="eg: 30 min"
                  className="bg-white border border-black py-1.5 px-3 focus:outline-none text-sm"
                />
              </div>

              <div className="flex flex-col w-full sm:w-1/2">
                <label className="text-sm font-medium text-gray-700 mb-1">
                  Servings
                </label>
                <input
                  type="text"
                  placeholder="eg: 4"
                  className="bg-white border border-black py-1.5 px-3 focus:outline-none text-sm"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-4 pt-6 border-t border-gray-200 mt-4">
              <button
                type="reset"
                className="px-6 py-2 bg-gray-200 hover:bg-gray-300 font-medium text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-red-500 text-white font-semibold text-sm hover:bg-red-700"
              >
                Add Recipe
              </button>
            </div>

          </form>
   </>
  )
}

export default CreateForm