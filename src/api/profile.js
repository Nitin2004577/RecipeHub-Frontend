import config from "@/config";
import axios from "axios";

//get the currently logged in user
async function loggedInUser() {
  return await axios.get(`${config.appUrl}/api/user/me`);
}

export default { loggedInUser };
