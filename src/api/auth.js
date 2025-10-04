import config from "@/config";
import axios from "axios";

//login the user
async function login({ email, password }) {
  return await axios.post(`${config.appUrl}/api/auth/login`, {
    email,
    password,
  });
}
//registers the user
async function signUp({ fullName, email, password, confirmPassword }) {
  return await axios.post(`${config.appUrl}/api/auth/register`, {
    fullName,
    email,
    password,
    confirmPassword,
  });
}
export { login, signUp };
