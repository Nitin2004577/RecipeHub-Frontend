import React, { useEffect, useState } from 'react'
import { getCategories } from '@/api/category'
const Categories = () => {
    const [allCategories, setAllCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getCategories();
                setAllCategories(response.data);
            } catch (error) {
                console.log("Error fetching recipes: ", error)
            }
        }

        fetchCategories();
    }, [])
    return (
        <>

            <div id="categories" className="max-w-6xl mx-auto px-6 py-12 shadow-lg">
                <h2 className="text-4xl font-bold mb-10 text-center text-red-600 uppercase ">Categories</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 ">
                    {allCategories.map((category, indx) => {
                        return (
                            <div key={indx} className=" ">
                                <img src={category.image} alt="Category" className="w-60 h-60 object-cover rounded-full mb-4  hover:shadow-lg p-1" />
                                {category.name}
                            </div>
                        )
                    })}

                </div>
            </div></>
    )
}

export default Categories