import { useEffect, useState } from "react";
import { Navbar } from "../../components/Navbar.jsx";
import { ProductCard } from "../../components/productCard.jsx";
import { getAllProducts } from "../../api/getAllProducts.js";

export const Home = () => {
  const [allProducts, setAllProducts] = useState([]);

  const [categories, setCategories] = useState([
    { id: "all", name: "All" },
    { id: "1", name: "Clothes" },
    { id: "2", name: "Electronics" },
    { id: "3", name: "Furniture" },
    { id: "4", name: "Shoes" },
    { id: "5", name: "Miscellaneous" },
  ]);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [price, setPrice] = useState(1000);
  const [sort, setSort] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getAllProducts();
      setAllProducts(data);
    };

    fetchProducts();
  }, []);

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setPrice(1000);
    setSort("");
  };

  let filteredProducts = [...allProducts];

  // Search
  filteredProducts = filteredProducts.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  // Category
  if (selectedCategory !== "All") {
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.category.name.toLowerCase() ===
        selectedCategory.toLowerCase()
    );
  }

  // Price
  filteredProducts = filteredProducts.filter(
    (product) => product.price <= price
  );

  // Sorting
  if (sort === "LOW_TO_HIGH") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "HIGH_TO_LOW") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <>
      <Navbar />

      <main style={{ background: "#e3f2fd", minHeight: "100vh" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 20px" }}>

          <h2 style={{ textAlign: "center", fontSize: "26px", fontWeight: "700", color: "#111", marginBottom: "28px" }}>
            Choose your one get more!
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "24px" }}>

            {filteredProducts.length ? (
              filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))
            ) : (
              <div style={{ gridColumn: "1/-1", textAlign: "center", color: "#666", fontSize: "18px" }}>
                No Products Found
              </div>
            )}

          </div>

        </div>
      </main>
    </>
  );
};