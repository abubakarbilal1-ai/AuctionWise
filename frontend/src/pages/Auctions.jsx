import Card from "@/custom-components/Card";
import Spinner from "@/custom-components/Spinner";
import React, { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight, X } from "lucide-react";

const CATEGORIES = [
  "All", "Electronics", "Jewelry", "Cars & Vehicles", "Art & Antiques",
  "Furniture", "Real Estate", "Sports", "Clothing & Fashion", "Books",
  "Musical Instruments", "Other"
];

const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Ends Soonest", value: "ending_soon" },
  { label: "Price: Low → High", value: "price_asc" },
  { label: "Price: High → Low", value: "price_desc" },
  { label: "Most Bids", value: "most_bids" },
];

const ITEMS_PER_PAGE = 12;

const Auctions = () => {
  const { allAuctions, loading } = useSelector((state) => state.auction);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [condition, setCondition] = useState("All");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  // Derived: filter + sort live auctions
  const liveAuctions = useMemo(() => {
    let arr = allAuctions.filter((a) => new Date(a.endTime) > new Date());
    if (search.trim()) arr = arr.filter((a) => a.title.toLowerCase().includes(search.toLowerCase()));
    if (category !== "All") arr = arr.filter((a) => a.category === category);
    if (condition !== "All") arr = arr.filter((a) => a.condition === condition);
    switch (sortBy) {
      case "ending_soon": arr = [...arr].sort((a, b) => new Date(a.endTime) - new Date(b.endTime)); break;
      case "price_asc": arr = [...arr].sort((a, b) => a.startingBid - b.startingBid); break;
      case "price_desc": arr = [...arr].sort((a, b) => b.startingBid - a.startingBid); break;
      case "most_bids": arr = [...arr].sort((a, b) => (b.bids?.length || 0) - (a.bids?.length || 0)); break;
      default: arr = [...arr].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return arr;
  }, [allAuctions, search, category, sortBy, condition]);

  const expiredAuctions = useMemo(() =>
    allAuctions.filter((a) => new Date(a.endTime) <= new Date()), [allAuctions]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(liveAuctions.length / ITEMS_PER_PAGE));
  const paginatedAuctions = liveAuctions.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleSearch = (val) => { setSearch(val); setPage(1); };
  const handleCategory = (cat) => { setCategory(cat); setPage(1); };
  const handleSort = (val) => { setSortBy(val); setPage(1); };
  const clearFilters = () => { setSearch(""); setCategory("All"); setSortBy("newest"); setCondition("All"); setPage(1); };
  const hasFilters = search || category !== "All" || sortBy !== "newest" || condition !== "All";

  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <article className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen bg-[#0a0a0c]">
          {/* Header */}
          <section className="mb-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[3px] w-12 bg-[#ff4d1c] rounded-full"></div>
              <h1 className="text-white text-3xl font-black tracking-tighter uppercase sm:text-5xl md:text-6xl">
                Asset <span className="text-[#ff4d1c]">Gallery</span>
              </h1>
            </div>

            {/* Search + Filter Bar */}
            <div className="flex flex-col gap-4 mb-8">
              <div className="flex gap-3 flex-wrap">
                {/* Search */}
                <div className="relative flex-1 min-w-[240px]">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-500" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder="Search auctions..."
                    className="w-full bg-[#141417] border border-white/5 rounded-2xl px-5 py-3.5 pl-12 text-white focus:outline-none focus:border-[#ff4d1c]/40 transition-all placeholder:text-stone-600"
                  />
                  {search && (
                    <button onClick={() => handleSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-500 hover:text-white">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => handleSort(e.target.value)}
                  className="bg-[#141417] border border-white/5 rounded-2xl px-4 py-3.5 text-stone-300 focus:outline-none focus:border-[#ff4d1c]/40 transition-all cursor-pointer"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>

                {/* Condition */}
                <select
                  value={condition}
                  onChange={(e) => { setCondition(e.target.value); setPage(1); }}
                  className="bg-[#141417] border border-white/5 rounded-2xl px-4 py-3.5 text-stone-300 focus:outline-none focus:border-[#ff4d1c]/40 transition-all cursor-pointer"
                >
                  <option value="All">All Conditions</option>
                  <option value="New">New</option>
                  <option value="Used">Used</option>
                </select>

                {/* Toggle Filters */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-5 py-3.5 rounded-2xl font-bold text-sm border transition-all ${showFilters ? "bg-[#ff4d1c] border-[#ff4d1c] text-white" : "bg-[#141417] border-white/5 text-stone-400 hover:text-white"}`}
                >
                  <SlidersHorizontal className="w-4 h-4" /> Filters
                </button>

                {hasFilters && (
                  <button onClick={clearFilters} className="flex items-center gap-2 px-5 py-3.5 rounded-2xl font-bold text-sm border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all">
                    <X className="w-4 h-4" /> Clear
                  </button>
                )}
              </div>

              {/* Category Pills */}
              {showFilters && (
                <div className="flex flex-wrap gap-2 p-4 bg-[#141417]/60 rounded-2xl border border-white/5">
                  <p className="w-full text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1">Category</p>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategory(cat)}
                      className={`px-4 py-1.5 rounded-xl text-xs font-bold border transition-all ${category === cat ? "bg-[#ff4d1c] border-[#ff4d1c] text-white shadow-lg shadow-[#ff4d1c]/20" : "bg-white/5 border-white/5 text-stone-400 hover:text-white hover:border-white/20"}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-stone-500 text-sm font-medium">
                {liveAuctions.length > 0
                  ? `Showing ${(page - 1) * ITEMS_PER_PAGE + 1}–${Math.min(page * ITEMS_PER_PAGE, liveAuctions.length)} of ${liveAuctions.length} live auctions`
                  : hasFilters ? "No auctions match your filters" : "No active auctions"}
              </p>
              {totalPages > 1 && (
                <p className="text-stone-600 text-xs">Page {page} of {totalPages}</p>
              )}
            </div>

            {/* Live Auctions Grid */}
            <div className="flex flex-wrap gap-8 justify-start">
              {paginatedAuctions.map((element) => (
                <Card
                  title={element.title}
                  startTime={element.startTime}
                  endTime={element.endTime}
                  imgSrc={element.images && element.images.length > 0 ? element.images[0].url : element.image?.url}
                  startingBid={element.startingBid}
                  currentBid={element.currentBid}
                  id={element._id}
                  key={element._id}
                  bidCount={element.bids?.length || 0}
                />
              ))}
            </div>

            {/* No results */}
            {liveAuctions.length === 0 && (
              <div className="w-full py-32 text-center bg-white/[0.02] rounded-[3rem] border border-dashed border-white/10">
                <p className="text-stone-500 text-xl font-medium">
                  {hasFilters ? "No auctions match your search. Try different filters." : "The gallery is currently empty."}
                </p>
                {hasFilters && (
                  <button onClick={clearFilters} className="mt-4 px-6 py-2.5 rounded-xl bg-[#ff4d1c] text-white font-bold text-sm hover:bg-[#e64619] transition-all">
                    Clear Filters
                  </button>
                )}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 mt-12">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#141417] border border-white/5 text-stone-400 font-bold text-sm hover:text-white hover:border-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>

                <div className="flex gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-10 h-10 rounded-xl font-black text-sm transition-all ${page === p ? "bg-[#ff4d1c] text-white shadow-lg shadow-[#ff4d1c]/20" : "bg-[#141417] text-stone-500 border border-white/5 hover:text-white"}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#141417] border border-white/5 text-stone-400 font-bold text-sm hover:text-white hover:border-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Expired Auctions */}
            {expiredAuctions.length > 0 && (
              <div className="mt-20">
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-[3px] w-12 bg-stone-600 rounded-full"></div>
                  <h2 className="text-stone-400 text-2xl font-black tracking-tighter uppercase sm:text-4xl md:text-5xl">
                    Expired <span className="text-stone-600">Auctions</span>
                  </h2>
                </div>
                <div className="flex flex-wrap gap-8 justify-start opacity-70 grayscale-[30%]">
                  {expiredAuctions.map((element) => (
                    <Card
                      title={element.title}
                      startTime={element.startTime}
                      endTime={element.endTime}
                      imgSrc={element.images && element.images.length > 0 ? element.images[0].url : element.image?.url}
                      startingBid={element.startingBid}
                      currentBid={element.currentBid}
                      id={element._id}
                      key={element._id}
                      bidCount={element.bids?.length || 0}
                    />
                  ))}
                </div>
              </div>
            )}
          </section>
        </article>
      )}
    </>
  );
};

export default Auctions;
