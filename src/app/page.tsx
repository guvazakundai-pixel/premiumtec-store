"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  Menu,
  MapPin,
  Clock,
  Truck,
  MessageCircle,
  ChevronDown,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "HP EliteBook 840 G3",
    category: "Laptops",
    processor: "Intel Core i7",
    ram: "16GB RAM",
    storage: "512GB SSD",
    condition: "Brand New Boxed",
    originalPrice: 240.0,
    price: 200.0,
    image: "💻",
    specs: "Core i7 • 16GB RAM • 512GB SSD",
  },
  {
    id: 2,
    name: "HP ZBook FireFly G9",
    category: "Laptops",
    processor: "Intel Core i7",
    ram: "32GB RAM",
    storage: "1TB SSD",
    condition: "Brand New Boxed",
    originalPrice: 1050.0,
    price: 1050.0,
    image: "🖥️",
    specs: "Core i7 • 32GB RAM • 1TB SSD",
  },
  {
    id: 3,
    name: "HP EliteBook 840 G5",
    category: "Laptops",
    processor: "Intel Core i7",
    ram: "16GB RAM",
    storage: "512GB SSD",
    condition: "Brand New Boxed",
    originalPrice: 280.0,
    price: 240.0,
    image: "💻",
    specs: "Core i7 • 16GB RAM • 512GB SSD",
  },
  {
    id: 4,
    name: "PlayStation 5 Slim",
    category: "Gaming Consoles",
    processor: "Next-Gen Console",
    ram: "16GB RAM",
    storage: "1TB SSD",
    condition: "Brand New Boxed",
    originalPrice: 550.0,
    price: 550.0,
    image: "🎮",
    specs: "Next-Gen • 1TB Storage • 4K Gaming",
  },
  {
    id: 5,
    name: "Xbox Series X",
    category: "Gaming Consoles",
    processor: "Next-Gen Console",
    ram: "16GB RAM",
    storage: "1TB SSD",
    condition: "Brand New Boxed",
    originalPrice: 650.0,
    price: 650.0,
    image: "🎯",
    specs: "Next-Gen • 1TB Storage • 4K Gaming",
  },
  {
    id: 6,
    name: "Laptop Chargers & Power Packs",
    category: "Laptop Accessories",
    processor: "Universal",
    ram: "—",
    storage: "—",
    condition: "New",
    originalPrice: 20.0,
    price: 15.0,
    image: "🔌",
    specs: "Universal Compatibility • Fast Charging",
  },
  {
    id: 7,
    name: "RAM, SSD & Harddrives Bundle",
    category: "Internal Components",
    processor: "Various",
    ram: "8-64GB",
    storage: "256GB-4TB",
    condition: "New",
    originalPrice: 150.0,
    price: 120.0,
    image: "⚙️",
    specs: "DDR4/DDR5 • NVMe • Storage Solutions",
  },
  {
    id: 8,
    name: "Laptop Keyboard Replacements",
    category: "Laptop Accessories",
    processor: "Universal",
    ram: "—",
    storage: "—",
    condition: "New",
    originalPrice: 50.0,
    price: 20.0,
    image: "⌨️",
    specs: "Mechanical • RGB Optional • Multi-Device",
  },
  {
    id: 9,
    name: "MacBook Pro M3",
    category: "Laptops",
    processor: "Apple Silicon",
    ram: "8-16GB",
    storage: "512GB SSD",
    condition: "Brand New Boxed",
    originalPrice: 1999.0,
    price: 1799.0,
    image: "🍎",
    specs: "M3 • 8-16GB • 512GB SSD",
  },
  {
    id: 10,
    name: "Premium Gaming Headphones",
    category: "Audio Gear",
    processor: "Wireless",
    ram: "—",
    storage: "—",
    condition: "New",
    originalPrice: 120.0,
    price: 85.0,
    image: "🎧",
    specs: "7.1 Surround • RGB • Wireless",
  },
];

const filterOptions = {
  "Product Categories": [
    "Laptops",
    "Gaming Consoles",
    "Smartphones",
    "Laptop Accessories",
    "Internal Components",
    "Audio Gear",
    "Gaming Equipment",
  ],
  "Processor Family": [
    "Intel Core i5",
    "Intel Core i7",
    "Ryzen 5",
    "Ryzen 7",
    "Apple Silicon",
    "Next-Gen Console",
  ],
  RAM: ["8GB RAM", "16GB RAM", "32GB RAM", "64GB RAM"],
  Storage: ["256GB SSD", "512GB SSD", "1TB SSD", "NVMe SSD"],
  "Product Status": [
    "Brand New Boxed",
    "Certified Pre-Owned",
    "Refurbished",
    "Sealed Stock",
  ],
};

export default function PremiumTecStore() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [expandedFilter, setExpandedFilter] = useState<string | null>(null);
  const [hoveredProductId, setHoveredProductId] = useState<number | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchMatch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.processor
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        product.ram.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.storage.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.specs.toLowerCase().includes(searchQuery.toLowerCase());

      const filterMatch = Object.entries(selectedFilters).every(
        ([key, values]) => {
          if (values.length === 0) return true;

          if (key === "Product Categories") {
            return values.includes(product.category);
          }
          if (key === "Processor Family") {
            return values.some((val) =>
              product.processor.includes(val.split(" ")[0])
            );
          }
          if (key === "RAM") {
            return values.some((val) => product.ram.includes(val.split("G")[0]));
          }
          if (key === "Storage") {
            return values.some((val) =>
              product.storage.includes(val.split("G")[0])
            );
          }
          if (key === "Product Status") {
            return values.includes(product.condition);
          }
          return true;
        }
      );

      return searchMatch && filterMatch;
    });
  }, [searchQuery, selectedFilters]);

  const handleWhatsAppSecure = (product: (typeof products)[number]) => {
    const message = `Hi PremiumTec, I am currently browsing your digital showroom and would like to secure and check the immediate availability of the following item:

📍 Product: ${product.name}
💻 Specifications: ${product.specs}
💰 Listed Price: $${product.price.toFixed(2)}

Please confirm if this is available for pickup or same-day Harare delivery.`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/263780579633?text=${encodedMessage}`, "_blank");
  };

  const toggleFilter = (filterName: string, value: string) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [filterName]: prev[filterName]?.includes(value)
        ? prev[filterName].filter((v) => v !== value)
        : [...(prev[filterName] || []), value],
    }));
  };

  const clearAllFilters = () => {
    setSelectedFilters({});
    setSearchQuery("");
  };

  const activeFilterCount = Object.values(selectedFilters).reduce(
    (sum, arr) => sum + arr.length,
    0
  );

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Ambient Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-black" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 40%, rgba(157, 78, 221, 0.08) 0%, transparent 50%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 85% 60%, rgba(157, 78, 221, 0.04) 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Premium Navigation */}
        <nav className="border-b border-white/5 backdrop-blur-xl bg-black/40 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2"
            >
              <span className="text-2xl md:text-3xl font-black tracking-tighter">
                PREMIUM
              </span>
              <span className="text-2xl md:text-3xl font-black tracking-tighter text-purple-600">
                TEC
              </span>
            </motion.div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-white/5 rounded transition"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-[60vh] md:min-h-[50vh] flex items-center justify-center px-4 md:px-6 py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative max-w-5xl text-center"
          >
            <div className="absolute -inset-40 blur-3xl opacity-30 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-b from-purple-600/20 to-transparent" />
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 tracking-tighter"
            >
              Premium Hardware
              <br />
              <span className="text-purple-500">Zero Compromise</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed"
            >
              Zimbabwe's most premium digital hardware showroom. Curated elite
              technology for creators, professionals, gamers, and power users.
            </motion.p>
          </motion.div>
        </section>

        {/* Advanced Search Section */}
        <section className="relative px-4 md:px-6 py-12 border-t border-b border-white/5">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="relative"
            >
              <div className="relative group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-purple-500/60 group-focus-within:text-purple-500 transition-colors" size={20} />
                <input
                  type="text"
                  placeholder="Search by processor, memory, GPU, or console (e.g. Ryzen 7, 16GB RAM, PS5 Slim)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-6 py-4 bg-white/[0.02] border border-purple-500/20 group-focus-within:border-purple-500/60 text-white placeholder-gray-600 focus:outline-none transition-all duration-300 text-sm md:text-base"
                  style={{
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
                  }}
                />
                <div className="absolute inset-0 pointer-events-none border border-purple-500/0 group-focus-within:border-purple-500/30 transition-all duration-300" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main Catalog Section */}
        <section className="relative px-4 md:px-6 py-16">
          <div className="max-w-7xl mx-auto">
            {/* Active Filters Display */}
            <AnimatePresence>
              {activeFilterCount > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-8 p-4 border border-purple-500/20 bg-purple-500/5 rounded flex items-center justify-between"
                >
                  <span className="text-sm text-gray-400">
                    <span className="text-purple-400 font-semibold">
                      {activeFilterCount}
                    </span>{" "}
                    filter{activeFilterCount !== 1 ? "s" : ""} active
                  </span>
                  <button
                    onClick={clearAllFilters}
                    className="text-xs px-3 py-1 border border-purple-500/40 hover:border-purple-500 hover:bg-purple-500/10 text-purple-400 transition-all"
                  >
                    Clear All
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Premium Filter Sidebar */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`lg:col-span-1 ${mobileFiltersOpen ? "block" : "hidden lg:block"}`}
              >
                <div className="sticky top-24 space-y-6">
                  <div className="border-b border-white/5 pb-4">
                    <h3 className="text-sm font-bold text-white/80 tracking-wide uppercase">
                      Filters
                    </h3>
                  </div>

                  {Object.entries(filterOptions).map(
                    ([filterName, values]) => (
                      <motion.div
                        key={filterName}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-3"
                      >
                        <button
                          onClick={() =>
                            setExpandedFilter(
                              expandedFilter === filterName
                                ? null
                                : filterName
                            )
                          }
                          className="w-full flex items-center justify-between text-xs font-semibold text-white/70 hover:text-white/90 uppercase tracking-wide py-2 hover:bg-white/5 px-3 transition"
                        >
                          <span>{filterName}</span>
                          <ChevronDown
                            size={16}
                            className={`transition-transform ${expandedFilter === filterName ? "rotate-180" : ""}`}
                          />
                        </button>

                        <AnimatePresence>
                          {expandedFilter === filterName && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="space-y-2 pl-2"
                            >
                              {values.map((value) => (
                                <label
                                  key={value}
                                  className="flex items-center gap-3 cursor-pointer group"
                                >
                                  <input
                                    type="checkbox"
                                    checked={
                                      selectedFilters[filterName]?.includes(
                                        value
                                      ) || false
                                    }
                                    onChange={() =>
                                      toggleFilter(filterName, value)
                                    }
                                    className="w-4 h-4 appearance-none border border-purple-500/30 bg-transparent checked:bg-purple-600 checked:border-purple-600 cursor-pointer transition"
                                  />
                                  <span className="text-xs text-gray-500 group-hover:text-gray-300 transition">
                                    {value}
                                  </span>
                                </label>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    )
                  )}
                </div>
              </motion.div>

              {/* Products Grid */}
              <motion.div
                layout
                className="lg:col-span-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product, idx) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      onMouseEnter={() => setHoveredProductId(product.id)}
                      onMouseLeave={() => setHoveredProductId(null)}
                      className="group"
                    >
                      <div
                        className="relative h-full bg-white/[0.01] border border-white/5 group-hover:border-purple-500/40 rounded transition-all duration-300 overflow-hidden"
                        style={{
                          boxShadow:
                            hoveredProductId === product.id
                              ? "0 0 20px rgba(157, 78, 221, 0.15)"
                              : "none",
                          transition:
                            "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        }}
                      >
                        <div className="relative h-48 flex items-center justify-center overflow-hidden bg-gradient-to-br from-white/[0.02] to-transparent border-b border-white/5">
                          <motion.div
                            initial={{
                              scale: 1,
                              filter: "grayscale(100%) brightness(0.9)",
                            }}
                            animate={
                              hoveredProductId === product.id
                                ? {
                                    scale: 1.02,
                                    filter: "grayscale(0%) brightness(1)",
                                  }
                                : {
                                    scale: 1,
                                    filter: "grayscale(100%) brightness(0.9)",
                                  }
                            }
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="text-7xl"
                          >
                            {product.image}
                          </motion.div>
                        </div>

                        <div className="p-6 space-y-4">
                          <div>
                            <h3 className="text-base font-bold leading-tight text-white group-hover:text-purple-300 transition-colors duration-300">
                              {product.name}
                            </h3>
                          </div>

                          <div className="text-xs text-gray-500 font-medium tracking-wide">
                            {product.specs}
                          </div>

                          <div className="h-px bg-white/5" />

                          <div className="flex items-baseline gap-3">
                            <span className="text-2xl font-black text-white">
                              ${product.price.toFixed(2)}
                            </span>
                            {product.originalPrice > product.price && (
                              <span className="text-xs text-gray-600 line-through">
                                ${product.originalPrice.toFixed(2)}
                              </span>
                            )}
                          </div>

                          <div className="text-xs text-gray-600 font-medium">
                            {product.condition}
                          </div>

                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleWhatsAppSecure(product)}
                            className="w-full py-3 mt-2 bg-purple-600/80 hover:bg-purple-600 text-white font-bold text-sm rounded transition-all duration-300 flex items-center justify-center gap-2 group/btn border border-purple-600"
                            style={{
                              transition:
                                "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                            }}
                          >
                            <MessageCircle size={16} />
                            Secure via WhatsApp
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="col-span-full text-center py-16"
                  >
                    <p className="text-gray-500 text-lg">
                      No products match your filters. Try adjusting your
                      selection.
                    </p>
                  </motion.div>
                )}
              </motion.div>
            </div>

            {/* Results Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="mt-12 text-center text-gray-600 text-sm border-t border-white/5 pt-8"
            >
              Showing{" "}
              <span className="text-purple-400">
                {filteredProducts.length}
              </span>{" "}
              of <span className="text-purple-400">{products.length}</span>{" "}
              products
            </motion.div>
          </div>
        </section>

        {/* Premium Trust & Geolocation Footer */}
        <section className="relative px-4 md:px-6 py-20 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-black mb-2">
                Your Premium Showroom
              </h2>
              <div className="h-px w-12 bg-purple-500/50" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex items-start gap-4">
                  <MapPin
                    className="text-purple-500/60 flex-shrink-0 mt-1"
                    size={24}
                  />
                  <div>
                    <h3 className="text-sm font-bold text-white/80 uppercase tracking-wide mb-2">
                      Store Location
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      Corner Speke & Mbuya Nehanda
                      <br />
                      Sirus Mall, 1st Floor
                      <br />
                      Office B10
                      <br />
                      <span className="text-purple-400">
                        Harare, Zimbabwe 🇿🇼
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-4"
              >
                <div className="flex items-start gap-4">
                  <Clock
                    className="text-purple-500/60 flex-shrink-0 mt-1"
                    size={24}
                  />
                  <div>
                    <h3 className="text-sm font-bold text-white/80 uppercase tracking-wide mb-2">
                      Operations
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      Monday – Saturday
                      <br />
                      <span className="font-semibold">08:30 – 17:00</span>
                      <br />
                      <br />
                      <span className="text-purple-400">
                        Harare Delivery Available
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-start gap-4">
                  <Truck
                    className="text-purple-500/60 flex-shrink-0 mt-1"
                    size={24}
                  />
                  <div>
                    <h3 className="text-sm font-bold text-white/80 uppercase tracking-wide mb-2">
                      Shipping
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      🚚 Same-day delivery within Harare
                      <br />
                      🚛 Nationwide shipping across Zimbabwe
                      <br />
                      <br />
                      <span className="text-purple-400">Fast & Reliable</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="border border-purple-500/20 bg-purple-500/5 p-8 rounded text-center space-y-4"
            >
              <h3 className="text-lg font-bold">
                Stay Updated on Latest Arrivals
              </h3>
              <p className="text-gray-500 text-sm max-w-xl mx-auto">
                Join our official WhatsApp community channel to receive daily
                stock updates and exclusive product arrivals.
              </p>
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://whatsapp.com/channel/0029Vb6hJE6F1YlVNfnyBk21"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 border border-purple-500/60 hover:border-purple-500 text-white font-bold text-sm rounded hover:bg-purple-500/10 transition-all duration-300"
                style={{
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                Join WhatsApp Channel for Daily Stock List
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/5 px-4 md:px-6 py-12 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="space-y-3"
          >
            <p className="text-sm text-gray-600">
              © 2024 PremiumTec Zimbabwe. All rights reserved.
            </p>
            <p className="text-xs text-gray-700">
              Zimbabwe's Most Premium Futuristic Digital Hardware Showroom
            </p>
          </motion.div>
        </footer>
      </div>
    </div>
  );
}
