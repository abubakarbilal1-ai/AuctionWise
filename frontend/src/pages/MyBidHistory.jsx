import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { fetchMyBids } from "@/store/slices/bidSlice";
import Spinner from "@/custom-components/Spinner";
import { RiAuctionFill } from "react-icons/ri";

const MyBidHistory = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { myBids, myBidsLoading } = useSelector((state) => state.bid);
  const { isAuthenticated, user } = useSelector((state) => state.user);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Bidder") { navigate("/"); return; }
    dispatch(fetchMyBids());
  }, [isAuthenticated, dispatch]);

  const filtered = myBids.filter((b) => {
    if (filter === "won") return b.isWinner;
    if (filter === "lost") return b.auctionEnded && !b.isWinner;
    if (filter === "active") return !b.auctionEnded;
    return true;
  });

  const won = myBids.filter((b) => b.isWinner).length;
  const active = myBids.filter((b) => !b.auctionEnded).length;

  return (
    <section className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen bg-[#0a0a0c] pb-20">
      {/* Header */}
      <div className="max-w-6xl w-full mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-[3px] w-12 bg-[#ff4d1c] rounded-full"></div>
          <h1 className="text-white text-4xl font-black tracking-tighter uppercase sm:text-5xl">
            My Bid <span className="text-[#ff4d1c]">History</span>
          </h1>
        </div>
        <p className="text-stone-500 font-medium ml-1 mb-10">All auctions you've participated in</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total Bids", value: myBids.length, color: "text-white" },
            { label: "Auctions Won", value: won, color: "text-green-400" },
            { label: "Active Bids", value: active, color: "text-[#ff4d1c]" },
          ].map((stat) => (
            <div key={stat.label} className="bg-[#141417] p-5 rounded-2xl border border-white/5 text-center">
              <p className={`text-3xl font-black ${stat.color}`}>{stat.value}</p>
              <p className="text-stone-500 text-xs font-bold uppercase tracking-widest mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {[["all", "All"], ["active", "Active"], ["won", "Won 🏆"], ["lost", "Ended"]].map(([val, label]) => (
            <button
              key={val}
              onClick={() => setFilter(val)}
              className={`px-5 py-2 rounded-xl font-bold text-sm border transition-all ${filter === val ? "bg-[#ff4d1c] border-[#ff4d1c] text-white shadow-lg shadow-[#ff4d1c]/20" : "bg-[#141417] border-white/5 text-stone-400 hover:text-white"}`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Bid List */}
        {myBidsLoading ? (
          <Spinner />
        ) : filtered.length === 0 ? (
          <div className="w-full py-32 text-center bg-white/[0.02] rounded-[3rem] border border-dashed border-white/10">
            <RiAuctionFill className="text-5xl text-stone-700 mx-auto mb-4" />
            <p className="text-stone-500 text-lg font-medium">No bids found in this category.</p>
            <Link to="/auctions" className="mt-4 inline-block px-6 py-2.5 rounded-xl bg-[#ff4d1c] text-white font-bold text-sm hover:bg-[#e64619] transition-all">
              Browse Auctions
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((bid) => {
              const auction = bid.auction;
              const isLive = auction && !bid.auctionEnded;
              return (
                <div
                  key={bid._id}
                  className={`bg-[#141417] rounded-[2rem] border p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6 transition-all hover:border-[#ff4d1c]/20 ${bid.isWinner ? "border-green-500/20" : "border-white/5"}`}
                >
                  {/* Image */}
                  <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 bg-stone-900 border border-white/5">
                    {auction?.images?.[0]?.url ? (
                      <img src={auction.images[0].url} alt={auction.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <RiAuctionFill className="text-stone-600 text-2xl" />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-white font-bold text-lg truncate">{auction?.title || "Unknown Auction"}</h3>
                      {bid.isWinner && (
                        <span className="px-2 py-0.5 rounded-lg bg-green-500/10 text-green-400 text-[10px] font-black uppercase tracking-wider border border-green-500/20">🏆 Won</span>
                      )}
                      {isLive && (
                        <span className="px-2 py-0.5 rounded-lg bg-[#ff4d1c]/10 text-[#ff4d1c] text-[10px] font-black uppercase tracking-wider border border-[#ff4d1c]/20">● Live</span>
                      )}
                      {bid.auctionEnded && !bid.isWinner && (
                        <span className="px-2 py-0.5 rounded-lg bg-stone-500/10 text-stone-500 text-[10px] font-black uppercase tracking-wider border border-stone-500/20">Ended</span>
                      )}
                    </div>
                    <p className="text-stone-500 text-xs font-medium">{auction?.category || "—"} • Ref: {bid.auctionItem?.toString().slice(-6).toUpperCase()}</p>
                  </div>

                  {/* Bid Amount */}
                  <div className="text-right flex-shrink-0">
                    <p className="text-stone-500 text-[10px] font-bold uppercase tracking-widest">Your Bid</p>
                    <p className="text-[#ff4d1c] text-2xl font-black">Rs. {bid.amount?.toLocaleString()}</p>
                    {bid.createdAt && (
                      <p className="text-stone-600 text-xs mt-1">{new Date(bid.createdAt).toLocaleDateString()}</p>
                    )}
                  </div>

                  {/* View Button */}
                  {auction && (
                    <Link
                      to={`/auction/item/${bid.auctionItem}`}
                      className="flex-shrink-0 px-5 py-2.5 rounded-xl bg-white/5 border border-white/5 text-stone-400 font-bold text-sm hover:text-white hover:border-white/20 transition-all"
                    >
                      View
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyBidHistory;
