import React, { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { ImCross } from "react-icons/im";
import { createRecipes } from '@/api/recipe';
import { getCategories } from '@/api/category';
import { toast } from "react-toastify";
import ImageUpload from './ImageUpload';

const CreateForm = () => {
  const { register, handleSubmit, control, formState: { errors }, watch, setValue } = useForm({
    defaultValues: {
      defaultValues: {
        ingredients: [""],
        directions: [""],
        nutrients: [""],
        otherIngredients: "",
        category: "",
        preparationTime: "",
        servings: "",
        title: "",
        description: "",
      } 
    }
  });

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await getCategories()
      setCategories(res.data);
    }
    fetchCategories();

  }, []);

  const {
    fields: ingredientFields,
    append: appendIngredient,
    remove: removeIngredient
  } = useFieldArray({ name: "ingredients", control });

  const {
    fields: directionFields,
    append: appendDirection,
    remove: removeDirection
  } = useFieldArray({ name: "directions", control });

  const {
    fields: nutrientFields,
    append: appendNutrient,
    remove: removeNutrient
  } = useFieldArray({ name: "nutrients", control });

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      // Append simple fields
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("preparationTime", data.preparationTime);
      formData.append("servings", data.servings);
      formData.append("category", data.category);

      // Ingredients, directions, nutrients (convert to JSON strings)
      formData.append("ingredients", JSON.stringify(data.ingredients.map(i => i.name)));
      formData.append("directions", JSON.stringify(data.directions.map(d => d.step)));
      formData.append("nutrients", JSON.stringify(data.nutrients.map(n => n.name)));

      // Other ingredients
      formData.append("otherIngredients", data.otherIngredients);

      // Image file
      if (data.image && data.image[0]) {
        formData.append("image", data.image[0]);
      }

      const response = await createRecipes(formData);
      console.log(response.data);
    } catch (error) {
      toast.error(
        error.response?.data || error.message || "Something went wrong",
        { autoClose: 1200 }
      );

      console.log(error);
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      {/* Recipe Title */}
      <div className="flex flex-col">
        <label className="font-semibold text-gray-700 mb-1">Recipe Title</label>
        <input
          {...register("title", { required: "Title is required" })}
          type="text"
          placeholder="Recipe Name"
          className="bg-white border border-black py-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-purple-300 text-sm"
        />
        {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
      </div>

      {/* Category Dropdown */}
      <div className="flex flex-col">
        <label className="font-semibold text-gray-700 mb-1">Category</label>
        <select
          {...register("category", { required: "Category is required" })}
          className="bg-white border border-black py-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-purple-300 text-sm"
        >
          <option value="">Select a category</option>
          {categories.map(cat => (
            <option key={cat._id} value={cat._id}>{cat.name}</option> // send ID
          ))}
        </select>
        {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
      </div>

      {/* Description (optional) */}
      <div className="flex flex-col">
        <label className="font-semibold text-gray-700 mb-1">Description</label>
        <textarea
          {...register("description")}
          placeholder="Description"
          rows="4"
          className="bg-white border border-black py-1.5 px-3 resize-y focus:outline-none focus:ring-2 focus:ring-purple-300 text-sm"
        ></textarea>
      </div>

    
<ImageUpload register={register} watch={watch} setValue={setValue} />



      {/* Ingredients (required, max 5 main) */}
      <fieldset>
        <legend className="font-semibold text-gray-700 mb-2">Ingredients</legend>
        <div className="flex flex-col gap-3 border-b pb-4 border-gray-400">
          {ingredientFields.map((field, index) => (
            <div key={field.id} className="flex gap-4 items-center">
              <input
                {...register(`ingredients.${index}.name`, { required: "Ingredient required" })}
                type="text"
                placeholder={`Ingredient ${index + 1}`}
                className="bg-white border border-black py-1.5 px-3 w-full focus:outline-none text-sm"
              />
              <span className="text-black cursor-pointer p-2 rounded-full bg-gray-300"
                onClick={() => removeIngredient(index)}>
                <ImCross className='hover:text-red-700' />
              </span>
            </div>
          ))}


          {ingredientFields.length < 5 && (
            <button
              type="button"
              className="mt-2 w-fit px-4 py-1.5 bg-white border-2 border-red-500 font-semibold text-sm hover:bg-red-700 hover:text-white"
              onClick={() => appendIngredient({ name: "" })}
            >
              Add Ingredient
            </button>
          )}

          {/* Other ingredients optional */}
          <input
            {...register("otherIngredients")}
            type="text"
            placeholder="Other Ingredients (optional)"
            className="bg-white border border-black py-1.5 px-3 mt-2 focus:outline-none text-sm"
          />
        </div>
      </fieldset>

      {/* Directions */}
      <fieldset>
        <legend className="font-semibold text-gray-700 mb-2">Directions</legend>
        <div className="flex flex-col gap-3 border-b pb-4 border-gray-400">
          {directionFields.map((field, index) => (
            <div key={field.id} className="flex gap-4 items-center">
              <input
                {...register(`directions.${index}.name`)}
                type="text"
                placeholder={`Step ${index + 1}`}
                className="bg-white border border-black py-1.5 px-3 w-full focus:outline-none text-sm"
              />
              <span className="text-black cursor-pointer p-2 rounded-full bg-gray-300"
                onClick={() => removeDirection(index)}>
                <ImCross className='hover:text-red-700' />
              </span>
            </div>
          ))}

          <button
            type="button"
            className="mt-2 w-fit px-4 py-1.5 bg-white border-2 border-red-500 font-semibold text-sm hover:bg-red-700 hover:text-white"
            onClick={() => appendDirection({ step: "" })}
          >
            Add Direction
          </button>
        </div>
      </fieldset>

      {/* Nutrients (optional) */}
      <fieldset>
        <legend className="font-semibold text-gray-700 mb-2">Nutrients</legend>
        <div className="flex flex-col gap-3 border-b pb-4 border-gray-400">
          {nutrientFields.map((field, index) => (
            <div key={field.id} className="flex gap-4 items-center">
              <input
                {...register(`nutrients.${index}.name`)}
                type="text"
                placeholder="eg: 200 Calories"
                className="bg-white border border-black py-1.5 px-3 w-full focus:outline-none text-sm"
              />
              <span className="text-black cursor-pointer p-2 rounded-full bg-gray-300"
                onClick={() => removeNutrient(index)}>
                <ImCross className='hover:text-red-700' />
              </span>
            </div>
          ))}

          <button
            type="button"
            className="mt-2 w-fit px-4 py-1.5 bg-white border-2 border-red-500 font-semibold text-sm hover:bg-red-700 hover:text-white"
            onClick={() => appendNutrient({ name: "" })}
          >
            Add Nutrient
          </button>
        </div>
      </fieldset>

      {/* Prep & Servings */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex flex-col w-full sm:w-1/2">
          <label className="text-sm font-medium text-gray-700 mb-1">Prep Time</label>
          <input
            {...register("preparationTime")}
            type="text"
            placeholder="eg: 30 min"
            className="bg-white border border-black py-1.5 px-3 focus:outline-none text-sm"
          />
        </div>
        <div className="flex flex-col w-full sm:w-1/2">
          <label className="text-sm font-medium text-gray-700 mb-1">Servings</label>
          <input
            {...register("servings")}
            type="text"
            placeholder="eg: 4"
            className="bg-white border border-black py-1.5 px-3 focus:outline-none text-sm"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-4 pt-6 border-t border-gray-200 mt-4">
        <button type="reset" className="px-6 py-2 bg-gray-200 hover:bg-gray-300 font-medium text-sm">
          Cancel
        </button>
        <button type="submit" className="px-6 py-2 bg-red-500 text-white font-semibold text-sm hover:bg-red-700">
          Add Recipe
        </button>
      </div>
    </form>
  );
};

export default CreateForm;
