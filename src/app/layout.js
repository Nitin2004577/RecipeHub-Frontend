import { ToastContainer } from "react-toastify";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css"; 
config.autoAddCss = false;

import "./globals.css";

export const metadata = {
  title: "RecipeHub",
  description: "Discover and Share Delicious Recipes on RecipeHub",
  keywords: "Online Recipe, Food, Recipe Sharing, Cooking, Meal Ideas, Recipe Collection, Easy Recipes, Healthy Recipes",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}
        <ToastContainer/>
      </body>
      
    </html>
  );
}
