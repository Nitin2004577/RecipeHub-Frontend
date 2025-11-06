import config from "@/config"
import axios from "axios"
import api from "./api";

async function getTopRecipes() {

    return await api.get(`/api/recipe/top`)
}

async function getAllRecipes() {
    return await api.get("/api/recipe/")
}
export { getTopRecipes, getAllRecipes };