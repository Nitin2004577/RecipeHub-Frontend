import api from "./api";

async function getTopRecipes() {

    return await api.get(`/api/recipe/top`)
}

async function getAllRecipes() {
    return await api.get("/api/recipe/")
}

//create recipes
async function createRecipes(formData) {
    return await api.post("/api/recipe", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
}

export { getTopRecipes, getAllRecipes, createRecipes };