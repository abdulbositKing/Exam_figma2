import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";

import Home from "./pages/Home";
import CategoriesPage from "./pages/CategoriesPage";
import Electronic from "./pages/Electronic";
import Carts from "./pages/Carts";
import Zara from "./pages/Zara";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/categoriesPage" element={<CategoriesPage />} />
          <Route path="/electronic" element={<Electronic />} />
          <Route path="/cart" element={<Carts />} />
          <Route path="/zara" element={<Zara />} />
        </Route>
      </Routes>
    </BrowserRouter>

  );
}

export default App;
