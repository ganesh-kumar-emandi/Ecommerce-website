import { useEffect, useState } from "react";
import { Navbar } from "../../components/Navbar.jsx";
import { ProductCard } from "../../components/ProductCard.jsx";
import { Filters } from "../../components/Filters.jsx";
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

      <main className="bg-gray-100 min-h-screen">
        <div className="max-w-7xl mx-auto px-5 py-8 flex gap-8">

          {/* Sidebar */}
          <div className="w-72 shrink-0">
            <Filters
              categories={categories}
              search={search}
              setSearch={setSearch}
              selectedCategory={selectedCategory}
              onCategoryClick={setSelectedCategory}
              price={price}
              setPrice={setPrice}
              sort={sort}
              setSort={setSort}
              clearFilters={clearFilters}
            />
          </div>

          {/* Products */}
          <section className="flex-1">

            <h2 className="text-3xl font-bold mb-6">
              Explore Products
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

              {filteredProducts.length ? (
                filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))
              ) : (
                <div className="col-span-full text-center text-gray-600 text-xl">
                  No Products Found
                </div>
              )}

            </div>

          </section>
        </div>
      </main>
    </>
  );
};