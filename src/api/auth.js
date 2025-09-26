import config from "@/config";
import axios from "axios";

async function login({ email, password }) {
  console.log("Reached auth.js")
  console.log(config.appUrl)
  return await axios.post(`${config.appUrl}/api/auth/login`, { email, password });
}

export { login };
