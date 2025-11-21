import "./globals.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AppProvider from "@/redux/provider";
import RootClient from "@/components/RootClient";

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
          <RootClient>{children}</RootClient>
          <ToastContainer />
        </AppProvider>
      </body>
    </html>
  );
}
