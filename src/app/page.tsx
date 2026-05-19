"use client";

import React, { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  MapPin,
  Clock,
  Truck,
  MessageCircle,
  ChevronDown,
  SlidersHorizontal,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  category: string;
  processor: string;
  ram: string;
  storage: string;
  condition: string;
  originalPrice: number;
  price: number;
  image: string;
  specs: string;
};

const products: Product[] = [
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
    specs: "Core i7 · 16GB RAM · 512GB SSD",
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
    specs: "Core i7 · 32GB RAM · 1TB SSD",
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
    specs: "Core i7 · 16GB RAM · 512GB SSD",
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
    specs: "Next-Gen · 1TB Storage · 4K Gaming",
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
    specs: "Next-Gen · 1TB Storage · 4K Gaming",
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
    specs: "Universal Compatibility · Fast Charging",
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
    specs: "DDR4/DDR5 · NVMe · Storage Solutions",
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
    specs: "Mechanical · RGB Optional · Multi-Device",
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
    specs: "M3 · 8-16GB · 512GB SSD",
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
    specs: "7.1 Surround · RGB · Wireless",
  },
];

const filterOptions: Record<string, string[]> = {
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

function matchFilter(product: Product, key: string, values: string[]): boolean {
  if (key === "Product Categories") return values.includes(product.category);
  if (key === "Processor Family")
    return values.some((v) => product.processor.includes(v.split(" ")[0]));
  if (key === "RAM")
    return values.some((v) => product.ram.includes(v.split("G")[0]));
  if (key === "Storage")
    return values.some((v) => product.storage.includes(v.split("G")[0]));
  if (key === "Product Status") return values.includes(product.condition);
  return true;
}

export default function PremiumTecStore() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  const [expandedFilter, setExpandedFilter] = useState<string | null>("Product Categories");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return products.filter((p) => {
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.processor.toLowerCase().includes(q) ||
        p.ram.toLowerCase().includes(q) ||
        p.storage.toLowerCase().includes(q) ||
        p.specs.toLowerCase().includes(q);

      const filterMatch = Object.entries(selectedFilters).every(
        ([key, values]) => values.length === 0 || matchFilter(p, key, values)
      );

      return searchMatch && filterMatch;
    });
  }, [searchQuery, selectedFilters]);

  const handleWhatsAppSecure = useCallback((product: Product) => {
    const message = `Hi PremiumTec, I am currently browsing your digital showroom and would like to secure and check the immediate availability of the following item:

📍 Product: ${product.name}
💻 Specifications: ${product.specs}
💰 Listed Price: $${product.price.toFixed(2)}

Please confirm if this is available for pickup or same-day Harare delivery.`;

    window.open(`https://wa.me/263780579633?text=${encodeURIComponent(message)}`, "_blank");
  }, []);

  const toggleFilter = useCallback((filterName: string, value: string) => {
    setSelectedFilters((prev) => {
      const current = prev[filterName] || [];
      return {
        ...prev,
        [filterName]: current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value],
      };
    });
  }, []);

  const clearAllFilters = useCallback(() => {
    setSelectedFilters({});
    setSearchQuery("");
  }, []);

  const activeFilterCount = Object.values(selectedFilters).reduce(
    (sum, arr) => sum + arr.length,
    0
  );

  return (
    <div className="min-h-screen bg-white text-zinc-900 overflow-x-hidden">
      {/* ─── Ambient background blurs ─── */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full opacity-[0.07]"
          style={{ background: "radial-gradient(circle, #9D4EDD 0%, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full opacity-[0.05]"
          style={{ background: "radial-gradient(circle, #71717A 0%, transparent 70%)" }}
        />
        {/* Micro-grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.02) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10">
        {/* ─── Liquid Glass Navigation ─── */}
        <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/60 border-b border-zinc-100">
          <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-0.5 select-none"
            >
              <span className="text-xl md:text-2xl font-black tracking-tighter text-zinc-900">
                PREMIUM
              </span>
              <span className="text-xl md:text-2xl font-black tracking-tighter text-[#7B2CBF]">
                TEC
              </span>
            </motion.div>

            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>
          </div>
        </nav>

        {/* ─── Hero ─── */}
        <section className="relative flex items-center justify-center px-4 md:px-6 pt-20 pb-16 md:pt-28 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl text-center"
          >
            {/* Location badge */}
            <div className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded-full border border-dashed border-zinc-200 bg-zinc-50/80 backdrop-blur-sm">
              <MapPin size={12} className="text-[#7B2CBF]" />
              <span className="text-[10px] font-semibold tracking-[0.15em] uppercase text-zinc-500">
                Curated in Harare, Zimbabwe
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[1.05] text-zinc-900 mb-6">
              Premium Hardware,
              <br />
              <span className="text-[#7B2CBF]">Zero Compromise</span>
            </h1>

            <p className="text-sm md:text-base text-zinc-500 max-w-lg mx-auto leading-relaxed">
              Zimbabwe&apos;s most premium digital hardware showroom. Curated
              elite technology for creators, professionals, gamers, and power
              users.
            </p>
          </motion.div>
        </section>

        {/* ─── Dot-matrix divider ─── */}
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="border-t border-dashed border-zinc-200" />
        </div>

        {/* ─── Search Block ─── */}
        <section className="px-4 md:px-6 py-10 md:py-12">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-[#7B2CBF] transition-colors" size={18} />
                <input
                  type="text"
                  placeholder="Search processor, memory, GPU, console..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#7B2CBF] focus:bg-white transition-colors duration-200"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition-colors"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ─── Catalog ─── */}
        <section className="px-4 md:px-6 pb-20">
          <div className="max-w-7xl mx-auto">
            {/* Active filters bar */}
            <AnimatePresence mode="wait">
              {activeFilterCount > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="mb-6 px-4 py-3 rounded-lg border border-dashed border-zinc-200 bg-zinc-50/60 backdrop-blur-sm flex items-center justify-between"
                >
                  <span className="text-xs text-zinc-500">
                    <span className="font-semibold text-[#7B2CBF]">{activeFilterCount}</span>{" "}
                    filter{activeFilterCount !== 1 ? "s" : ""} active
                  </span>
                  <button
                    onClick={clearAllFilters}
                    className="text-[10px] font-semibold tracking-wider uppercase px-3 py-1 rounded border border-zinc-200 text-zinc-500 hover:text-[#7B2CBF] hover:border-[#7B2CBF] transition-colors duration-200"
                  >
                    Clear All
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
              {/* ─── Filter Sidebar ─── */}
              <aside
                className={`lg:col-span-1 ${mobileFiltersOpen ? "block" : "hidden lg:block"}`}
              >
                <div className="sticky top-24 lg:top-20 bg-white/60 backdrop-blur-xl border border-zinc-200/60 rounded-xl p-5 space-y-4">
                  <div className="border-b border-dashed border-zinc-200 pb-3">
                    <h3 className="text-[10px] font-semibold tracking-[0.15em] uppercase text-zinc-400">
                      Filters
                    </h3>
                  </div>

                  {Object.entries(filterOptions).map(([filterName, values]) => (
                    <div key={filterName}>
                      <button
                        onClick={() =>
                          setExpandedFilter(
                            expandedFilter === filterName ? null : filterName
                          )
                        }
                        className="w-full flex items-center justify-between py-2 text-[11px] font-semibold tracking-[0.1em] uppercase text-zinc-600 hover:text-zinc-900 transition-colors"
                      >
                        {filterName}
                        <ChevronDown
                          size={14}
                          className={`text-zinc-400 transition-transform duration-200 ${
                            expandedFilter === filterName ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {expandedFilter === filterName && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="pt-2 pb-1 space-y-2">
                              {values.map((value) => (
                                <label
                                  key={value}
                                  className="flex items-center gap-2.5 cursor-pointer group"
                                >
                                  <input
                                    type="checkbox"
                                    checked={selectedFilters[filterName]?.includes(value) || false}
                                    onChange={() => toggleFilter(filterName, value)}
                                  />
                                  <span className="text-[11px] text-zinc-500 group-hover:text-zinc-900 transition-colors">
                                    {value}
                                  </span>
                                </label>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </aside>

              {/* ─── Products Grid ─── */}
              <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <motion.article
                      key={product.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="group will-change-transform"
                    >
                      <div className="h-full bg-white/60 backdrop-blur-md border border-zinc-200/60 rounded-xl overflow-hidden transition-all duration-200 hover:border-zinc-300 hover:shadow-lg hover:shadow-zinc-200/50">
                        {/* Image plate */}
                        <div className="relative h-44 flex items-center justify-center bg-zinc-50 border-b border-dashed border-zinc-100 overflow-hidden">
                          <span className="text-6xl transition-transform duration-200 group-hover:scale-110 will-change-transform">
                            {product.image}
                          </span>
                        </div>

                        {/* Content */}
                        <div className="p-5 space-y-3">
                          <div>
                            <h3 className="text-sm font-bold leading-snug text-zinc-900 group-hover:text-[#7B2CBF] transition-colors duration-200">
                              {product.name}
                            </h3>
                          </div>

                          <p className="text-[10px] font-medium tracking-[0.08em] uppercase text-zinc-400">
                            {product.specs}
                          </p>

                          <div className="border-t border-dashed border-zinc-100" />

                          <div className="flex items-baseline gap-2">
                            <span className="text-xl font-black text-zinc-900">
                              ${product.price.toFixed(2)}
                            </span>
                            {product.originalPrice > product.price && (
                              <span className="text-[11px] text-zinc-400 line-through">
                                ${product.originalPrice.toFixed(2)}
                              </span>
                            )}
                          </div>

                          <span className="inline-block text-[10px] font-semibold tracking-[0.1em] uppercase px-2 py-0.5 rounded border border-dashed border-zinc-200 text-zinc-400">
                            {product.condition}
                          </span>

                          <motion.button
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleWhatsAppSecure(product)}
                            className="w-full py-2.5 mt-1 bg-zinc-900 hover:bg-[#7B2CBF] text-white font-bold text-xs rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                          >
                            <MessageCircle size={14} />
                            Secure via WhatsApp
                          </motion.button>
                        </div>
                      </div>
                    </motion.article>
                  ))
                ) : (
                  <div className="col-span-full text-center py-20">
                    <p className="text-sm text-zinc-400">
                      No products match your filters. Try adjusting your selection.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Results footer */}
            <div className="mt-12 text-center text-[11px] tracking-widest uppercase text-zinc-400 border-t border-dashed border-zinc-200 pt-8">
              Showing{" "}
              <span className="font-semibold text-zinc-600">{filteredProducts.length}</span>{" "}
              of{" "}
              <span className="font-semibold text-zinc-600">{products.length}</span>{" "}
              products
            </div>
          </div>
        </section>

        {/* ─── Trust & Geolocation ─── */}
        <section className="relative px-4 md:px-6 py-20 border-t border-dashed border-zinc-200">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-black tracking-tighter text-zinc-900 mb-2">
                Your Premium Showroom
              </h2>
              <div className="h-px w-10 bg-[#7B2CBF]" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 mb-16">
              {[
                {
                  icon: MapPin,
                  title: "Store Location",
                  lines: [
                    "Corner Speke & Mbuya Nehanda",
                    "Sirus Mall, 1st Floor",
                    "Office B10",
                  ],
                  accent: "Harare, Zimbabwe",
                },
                {
                  icon: Clock,
                  title: "Operations",
                  lines: ["Monday – Saturday", "08:30 – 17:00"],
                  accent: "Harare Delivery Available",
                },
                {
                  icon: Truck,
                  title: "Shipping",
                  lines: ["Same-day delivery within Harare", "Nationwide shipping across Zimbabwe"],
                  accent: "Fast & Reliable",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="bg-white/60 backdrop-blur-md border border-zinc-200/60 rounded-xl p-6"
                >
                  <div className="flex items-start gap-4">
                    <item.icon className="text-[#7B2CBF] flex-shrink-0 mt-0.5" size={20} />
                    <div>
                      <h3 className="text-[10px] font-semibold tracking-[0.15em] uppercase text-zinc-400 mb-2">
                        {item.title}
                      </h3>
                      <div className="space-y-1">
                        {item.lines.map((line) => (
                          <p key={line} className="text-sm text-zinc-600 leading-relaxed">
                            {line}
                          </p>
                        ))}
                        <p className="text-sm font-semibold text-[#7B2CBF] mt-1">
                          {item.accent}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/60 backdrop-blur-md border border-zinc-200/60 rounded-xl p-8 md:p-10 text-center space-y-4"
            >
              <h3 className="text-lg font-bold tracking-tight text-zinc-900">
                Stay Updated on Latest Arrivals
              </h3>
              <p className="text-sm text-zinc-500 max-w-lg mx-auto leading-relaxed">
                Join our official WhatsApp community channel to receive daily
                stock updates and exclusive product arrivals.
              </p>
              <motion.a
                whileTap={{ scale: 0.97 }}
                href="https://whatsapp.com/channel/0029Vb6hJE6F1YlVNfnyBk21"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-zinc-900 hover:bg-[#7B2CBF] text-white font-bold text-xs tracking-wide uppercase rounded-lg transition-colors duration-200"
              >
                Join WhatsApp Channel for Daily Stock List
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* ─── Footer ─── */}
        <footer className="border-t border-dashed border-zinc-200 px-4 md:px-6 py-12 text-center">
          <p className="text-[11px] text-zinc-400 tracking-wide">
            © 2024 PremiumTec Zimbabwe. All rights reserved.
          </p>
          <p className="text-[10px] text-zinc-300 mt-1 tracking-[0.15em] uppercase">
            Zimbabwe&apos;s Most Premium Digital Hardware Showroom
          </p>
        </footer>
      </div>
    </div>
  );
}