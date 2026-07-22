import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { RiAuctionFill } from "react-icons/ri";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toggleWatchlistAction } from "@/store/slices/userSlice";

const Card = ({ imgSrc, title, startingBid, currentBid, startTime, endTime, id, bidCount = 0 }) => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, watchlist = [] } = useSelector((state) => state.user);
  const isBidder = isAuthenticated && user?.role === "Bidder";
  
  // A card is in watchlist if it exists in the watchlist array (could be strings or object IDs)
  // Or if it's already populated as an object
  const inWatchlist = watchlist.some((item) => item === id || item._id === id);

  const calculateTimeLeft = () => {
    const now = new Date();
    const startDifference = new Date(startTime) - now;
    const endDifference = new Date(endTime) - now;
    let timeLeft = {};

    if (startDifference > 0) {
      timeLeft = {
        type: "Starts In",
        days: Math.floor(startDifference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((startDifference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((startDifference / 1000 / 60) % 60),
        seconds: Math.floor((startDifference / 1000) % 60),
      };
    } else if (endDifference > 0) {
      timeLeft = {
        type: "Ends In",
        days: Math.floor(endDifference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((endDifference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((endDifference / 1000 / 60) % 60),
        seconds: Math.floor((endDifference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [startTime, endTime]);

  const formatTimeLeft = ({ days, hours, minutes, seconds }) => {
    const pad = (num) => String(num).padStart(2, "0");
    if (days > 0) return `${days}d ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  const handleWatchlist = (e) => {
    e.preventDefault(); // Prevent navigating to the auction item
    dispatch(toggleWatchlistAction(id));
  };

  const isLive = Object.keys(timeLeft).length > 1 && timeLeft.type === "Ends In";
  const isUpcoming = Object.keys(timeLeft).length > 1 && timeLeft.type === "Starts In";
  const activeBid = currentBid > 0 ? currentBid : startingBid;

  return (
    <>
      <Link
        to={`/auction/item/${id}`}
        className="bg-[#141417] rounded-[2rem] overflow-hidden group w-full sm:w-72 lg:w-80 2xl:w-96 border border-white/5 hover:border-[#ff4d1c]/30 shadow-2xl transition-all duration-700 hover:-translate-y-3 relative block"
      >
        <div className="relative overflow-hidden aspect-[4/3]">
          <img
            src={imgSrc}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[0.2] group-hover:grayscale-0"
          />
          {/* Status Badge */}
          <div className="absolute top-4 left-4 z-10">
            <div className={`px-3 py-1.5 rounded-xl backdrop-blur-xl border shadow-xl text-[10px] font-black uppercase tracking-[0.15em] ${isLive ? "bg-green-500/20 border-green-500/30 text-green-400" : isUpcoming ? "bg-[#ff4d1c]/20 border-[#ff4d1c]/30 text-[#ff4d1c]" : "bg-white/10 border-white/10 text-stone-400"}`}>
              {isLive ? "● Live" : isUpcoming ? "Upcoming" : "Closed"}
            </div>
          </div>
          {/* Bid Count Badge */}
          {bidCount > 0 && (
            <div className="absolute top-4 right-4 z-10">
              <div className="bg-[#0a0a0c]/70 backdrop-blur-xl px-2.5 py-1 rounded-xl border border-white/10 flex items-center gap-1.5">
                <RiAuctionFill className="text-[#ff4d1c] text-xs" />
                <span className="text-white text-[10px] font-black">{bidCount}</span>
              </div>
            </div>
          )}
          {/* Watchlist Button */}
          {isBidder && (
            <button
              onClick={handleWatchlist}
              className={`absolute bottom-4 right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-xl border transition-all duration-300 ${inWatchlist ? "bg-pink-500/20 border-pink-500/40 text-pink-500 hover:bg-pink-500/30 shadow-[0_0_15px_rgba(236,72,153,0.3)]" : "bg-[#0a0a0c]/60 border-white/10 text-stone-400 hover:text-pink-500 hover:border-pink-500/30"}`}
            >
              {inWatchlist ? <FaHeart className="w-4 h-4 scale-110" /> : <FaRegHeart className="w-4 h-4" />}
            </button>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent opacity-60"></div>
        </div>

        <div className="p-6 relative">
          <h5 className="font-extrabold text-xl text-white group-hover:text-[#ff4d1c] transition-colors mb-4 line-clamp-1 tracking-tight">
            {title}
          </h5>

          <div className="flex flex-col gap-3">
            {/* Current / Starting Bid */}
            <div className="flex justify-between items-center bg-white/[0.03] p-3.5 rounded-2xl border border-white/5">
              <div>
                <p className="text-stone-500 text-[10px] font-bold uppercase tracking-widest mb-0.5">
                  {currentBid > 0 ? "Current Bid" : "Starting Bid"}
                </p>
                <p className={`font-black text-xl tracking-tighter ${currentBid > 0 ? "text-[#ff4d1c]" : "text-white"}`}>
                  Rs. {activeBid?.toLocaleString()}
                </p>
              </div>
              {currentBid > 0 && startingBid && (
                <div className="text-right">
                  <p className="text-stone-600 text-[10px] font-bold uppercase tracking-widest mb-0.5">Start</p>
                  <p className="text-stone-500 text-sm font-bold">Rs. {startingBid?.toLocaleString()}</p>
                </div>
              )}
            </div>

            {/* Countdown */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-stone-500">
                <span>{timeLeft.type || "Ended"}</span>
                <span className={isLive ? "text-green-500" : isUpcoming ? "text-[#ff4d1c]" : "text-stone-600"}>
                  {isLive ? "Active" : isUpcoming ? "Scheduled" : "Closed"}
                </span>
              </div>
              <p className={`font-black text-base tabular-nums ${isLive ? "text-white" : isUpcoming ? "text-[#ff4d1c]" : "text-stone-600"}`}>
                {Object.keys(timeLeft).length > 1 ? formatTimeLeft(timeLeft) : "Auction Ended"}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </>
  );
};

export default Card;
