import config from "@/config";
import axios from "axios";

async function login({ email, password }) {
  return await axios.post(`${config.appUrl}/api/auth/login`, { email, password });
}

export { login };
