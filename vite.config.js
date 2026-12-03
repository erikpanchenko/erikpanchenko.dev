import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const staticPlannerRoutes = {
  "/BalticFoodCo/Planning/ProductOffering": "/BalticFoodCo/Planning/ProductOffering/index.html",
  "/BalticFoodCo/Planning/ProductOffering/": "/BalticFoodCo/Planning/ProductOffering/index.html",
  "/BalticFoodCo/Planning/PackagingDesignExamples": "/BalticFoodCo/Planning/PackagingDesignExamples/index.html",
  "/BalticFoodCo/Planning/PackagingDesignExamples/": "/BalticFoodCo/Planning/PackagingDesignExamples/index.html",
  "/BalticFoodCo/Planning/NoroPackageGenerator": "/BalticFoodCo/Planning/NoroPackageGenerator/index.html",
  "/BalticFoodCo/Planning/NoroPackageGenerator/": "/BalticFoodCo/Planning/NoroPackageGenerator/index.html",
  "/BalticFoodCo/Planning/ProductCalculations": "/BalticFoodCo/Planning/ProductCalculations/index.html",
  "/BalticFoodCo/Planning/ProductCalculations/": "/BalticFoodCo/Planning/ProductCalculations/index.html",
  "/BalticFoodCo/Pelmeni": "/BalticFoodCo/Pelmeni/index.html",
  "/BalticFoodCo/Pelmeni/": "/BalticFoodCo/Pelmeni/index.html",
  "/BalticFoodCo/Lestena": "/BalticFoodCo/Lestena/index.html",
  "/BalticFoodCo/Lestena/": "/BalticFoodCo/Lestena/index.html",
};
function servePlannerRoutes(server) {
  server.middlewares.use((req, _res, next) => {
    const [pathname, query] = (req.url || "").split("?");
    if (staticPlannerRoutes[pathname]) req.url = staticPlannerRoutes[pathname] + (query ? "?" + query : "");
    next();
  });
}
export default defineConfig({
  plugins: [react(), {name: "local-planner-routes", configureServer: servePlannerRoutes, configurePreviewServer: servePlannerRoutes}],
});
