import config from "@/config"
import axios from "axios"
import api from "./api";

async function getTopRecipes() {
    
    return await api.get(`/api/recipe/top`)
}

export { getTopRecipes };