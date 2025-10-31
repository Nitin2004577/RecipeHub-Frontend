import api from "./api";

async function getCategories() {

    return await api.get('/api/category/')

}

export { getCategories };