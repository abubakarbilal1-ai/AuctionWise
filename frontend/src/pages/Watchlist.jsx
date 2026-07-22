import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchWatchlist } from "@/store/slices/userSlice";
import Spinner from "@/custom-components/Spinner";
import Card from "@/custom-components/Card";
import { FaHeart } from "react-icons/fa";

const Watchlist = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated, watchlist = [], loading } = useSelector((state) => state.user);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Bidder") {
      navigate("/");
      return;
    }
    dispatch(fetchWatchlist());
  }, [isAuthenticated, dispatch, navigate, user]);

  return (
    <section className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen bg-[#0a0a0c] pb-20">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <div className="h-[3px] w-12 bg-pink-500 rounded-full"></div>
          <h1 className="text-white text-4xl font-black tracking-tighter uppercase sm:text-5xl">
            My <span className="text-pink-500">Watchlist</span>
          </h1>
        </div>
        <p className="text-stone-500 font-medium ml-1 mb-10">Auctions you are keeping an eye on</p>

        {/* Content */}
        {loading ? (
          <Spinner />
        ) : watchlist.length === 0 ? (
          <div className="w-full py-32 text-center bg-white/[0.02] rounded-[3rem] border border-dashed border-white/10 flex flex-col items-center">
            <FaHeart className="text-5xl text-stone-700 mx-auto mb-4" />
            <p className="text-stone-500 text-lg font-medium">Your watchlist is empty.</p>
            <p className="text-stone-600 text-sm mt-1 mb-6">Click the heart icon on any auction card to save it here.</p>
            <button onClick={() => navigate("/auctions")} className="px-6 py-2.5 rounded-xl bg-pink-500 text-white font-bold text-sm hover:bg-pink-600 transition-all">
              Browse Auctions
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-8 justify-start">
            {watchlist.map((element) => {
              // Populate returns objects, but fallback if not populated
              if (typeof element === "string") return null; 
              return (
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
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Watchlist;
