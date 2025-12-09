import config from "@/config";
import axios from "axios";
import api from "./api";

//get the currently logged in user
async function loggedInUser() {
  return await axios.get(`${config.appUrl}/api/user/me`);
}

async function updateUser(id, data) {
  return await api.put(`/api/user/${id}`, 
    data
  )
}

export  { loggedInUser, updateUser };
