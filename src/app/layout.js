import { ToastContainer } from "react-toastify";
import "@fortawesome/fontawesome-svg-core/styles.css";

import "./globals.css";
import AppProvider from "@/redux/provider";

export const metadata = {
  title: "RecipeHub",
  description: "Discover and Share Delicious Recipes on RecipeHub",
  keywords:
    "Online Recipe, Food, Recipe Sharing, Cooking, Meal Ideas, Recipe Collection, Easy Recipes, Healthy Recipes",
};

export default function RootLayout({ children }) {
  
  return (
    <html lang="en">
      <body>
        <AppProvider>
          {children}

          <ToastContainer />
        </AppProvider>
      </body>
    </html>
  );
}
