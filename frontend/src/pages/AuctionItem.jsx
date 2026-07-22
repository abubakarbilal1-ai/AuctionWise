import Spinner from "@/custom-components/Spinner";
import { getAuctionDetail, getAuctionDetailSuccess } from "@/store/slices/auctionSlice";
import { io } from "socket.io-client";
import { placeBid } from "@/store/slices/bidSlice";
import React, { useEffect, useState, useCallback } from "react";
import { RiAuctionFill } from "react-icons/ri";
import { FaWhatsapp, FaTwitter, FaLink } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

// Countdown hook
const useCountdown = (targetTime) => {
  const calc = useCallback(() => {
    const diff = new Date(targetTime) - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      expired: false,
    };
  }, [targetTime]);

  const [time, setTime] = useState(calc());
  useEffect(() => {
    const t = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(t);
  }, [calc]);
  return time;
};

const pad = (n) => String(n).padStart(2, "0");

const AuctionItem = () => {
  const { id } = useParams();
  const { loading, auctionDetail, auctionBidders } = useSelector((state) => state.auction);
  const { isAuthenticated } = useSelector((state) => state.user);

  const navigateTo = useNavigate();
  const dispatch = useDispatch();

  const [amount, setAmount] = useState("");
  const [selectedImage, setSelectedImage] = useState("");
  const [bidError, setBidError] = useState("");
  const [newBidFlash, setNewBidFlash] = useState(false);

  const isStarted = Date.now() >= new Date(auctionDetail.startTime);
  const isEnded = Date.now() > new Date(auctionDetail.endTime);
  const isLive = isStarted && !isEnded;

  const endCountdown = useCountdown(auctionDetail.endTime);
  const startCountdown = useCountdown(auctionDetail.startTime);
  const countdown = isStarted ? endCountdown : startCountdown;

  useEffect(() => {
    if (auctionDetail?.images && auctionDetail.images.length > 0) {
      setSelectedImage(auctionDetail.images[0].url);
    } else if (auctionDetail?.image) {
      setSelectedImage(auctionDetail.image.url);
    }
  }, [auctionDetail]);

  const handleBid = () => {
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) {
      setBidError("Please enter a valid bid amount.");
      return;
    }
    if (numAmount <= auctionDetail.currentBid) {
      setBidError(`Bid must be greater than current bid: Rs. ${auctionDetail.currentBid?.toLocaleString()}`);
      return;
    }
    if (numAmount < auctionDetail.startingBid) {
      setBidError(`Bid must be at least the starting bid: Rs. ${auctionDetail.startingBid?.toLocaleString()}`);
      return;
    }
    setBidError("");
    const formData = new FormData();
    formData.append("amount", numAmount);
    dispatch(placeBid(id, formData));
    dispatch(getAuctionDetail(id));
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    const text = `Check out this auction: ${auctionDetail.title}`;
    if (platform === "whatsapp") window.open(`https://wa.me/?text=${encodeURIComponent(text + " " + url)}`, "_blank");
    if (platform === "twitter") window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, "_blank");
    if (platform === "copy") {
      navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard!");
    }
  };

  useEffect(() => {
    if (!isAuthenticated) { navigateTo("/"); }
    if (id) {
      dispatch(getAuctionDetail(id));
      const socket = io(import.meta.env.VITE_API_URL || "http://localhost:5000", { withCredentials: true });
      socket.emit("joinAuction", id);
      socket.on("auctionUpdated", (data) => {
        dispatch(getAuctionDetailSuccess(data));
        // Flash animation on new bid
        setNewBidFlash(true);
        setTimeout(() => setNewBidFlash(false), 1500);
      });
      return () => { socket.disconnect(); };
    }
  }, [isAuthenticated, id, dispatch]);

  return (
    <>
      <section className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen bg-[#0a0a0c] pb-20">
        {/* Breadcrumb */}
        <div className="text-sm flex flex-wrap gap-3 items-center mb-10 bg-white/5 w-fit px-6 py-2 rounded-full border border-white/10">
          <Link to="/" className="text-stone-400 hover:text-[#ff4d1c] transition-colors font-bold uppercase tracking-widest">Home</Link>
          <span className="text-stone-700">/</span>
          <Link to="/auctions" className="text-stone-400 hover:text-[#ff4d1c] transition-colors font-bold uppercase tracking-widest">Gallery</Link>
          <span className="text-stone-700">/</span>
          <p className="text-[#ff4d1c] font-bold uppercase tracking-widest truncate max-w-[200px]">{auctionDetail.title}</p>
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <div className="flex gap-10 flex-col xl:flex-row max-w-7xl">
            {/* Left: Item Details */}
            <div className="flex-[1.5] flex flex-col gap-6">
              <div className="bg-[#141417] p-10 rounded-[3rem] border border-white/5 shadow-2xl flex flex-col md:flex-row gap-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#ff4d1c]/5 rounded-bl-[100px]"></div>
                <div className="flex flex-col gap-4">
                  <div className="bg-stone-900/50 rounded-[2rem] p-4 w-full md:w-64 h-64 flex justify-center items-center overflow-hidden border border-white/5">
                    <img src={selectedImage} alt={auctionDetail.title} className="w-full h-full object-cover rounded-xl" />
                  </div>
                  {auctionDetail.images && auctionDetail.images.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-64">
                      {auctionDetail.images.map((img, idx) => (
                        <div
                          key={idx}
                          onClick={() => setSelectedImage(img.url)}
                          className={`w-16 h-16 rounded-xl flex-shrink-0 cursor-pointer border-2 transition-all ${selectedImage === img.url ? "border-[#ff4d1c]" : "border-transparent opacity-50 hover:opacity-100"}`}
                        >
                          <img src={img.url} alt={`thumb-${idx}`} className="w-full h-full object-cover rounded-lg" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex flex-col justify-center space-y-6">
                  <div>
                    <h3 className="text-white text-4xl md:text-5xl font-black tracking-tighter leading-none mb-2">{auctionDetail.title}</h3>
                    <div className="inline-flex items-center px-3 py-1 rounded-lg bg-[#ff4d1c]/10 text-[#ff4d1c] text-xs font-black uppercase tracking-widest">
                      Ref: {id?.slice(-6).toUpperCase()}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6 pt-2">
                    <div>
                      <p className="text-stone-500 text-[10px] font-black uppercase tracking-widest mb-1">Condition</p>
                      <p className="text-white text-lg font-bold">{auctionDetail.condition}</p>
                    </div>
                    <div>
                      <p className="text-stone-500 text-[10px] font-black uppercase tracking-widest mb-1">Starting Bid</p>
                      <p className="text-[#ff4d1c] text-lg font-black">Rs.{auctionDetail.startingBid?.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-stone-500 text-[10px] font-black uppercase tracking-widest mb-1">Category</p>
                      <p className="text-white text-lg font-bold">{auctionDetail.category || "—"}</p>
                    </div>
                    <div>
                      <p className="text-stone-500 text-[10px] font-black uppercase tracking-widest mb-1">Total Bids</p>
                      <p className="text-white text-lg font-bold">{auctionBidders?.length || 0}</p>
                    </div>
                  </div>

                  {/* Share Buttons */}
                  <div className="flex items-center gap-3 pt-2">
                    <p className="text-stone-600 text-xs font-bold uppercase tracking-widest">Share:</p>
                    <button onClick={() => handleShare("whatsapp")} className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-500 hover:bg-green-500/20 transition-all">
                      <FaWhatsapp className="text-sm" />
                    </button>
                    <button onClick={() => handleShare("twitter")} className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 hover:bg-sky-500/20 transition-all">
                      <FaTwitter className="text-sm" />
                    </button>
                    <button onClick={() => handleShare("copy")} className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-stone-400 hover:text-white hover:bg-white/10 transition-all">
                      <FaLink className="text-sm" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-[#141417]/60 backdrop-blur-xl p-10 rounded-[3rem] border border-white/5">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
                  <h3 className="text-white text-xl font-bold uppercase tracking-tight">Description</h3>
                </div>
                <div className="space-y-3">
                  {auctionDetail.description &&
                    auctionDetail.description.split(". ").map((element, index) => (
                      <p key={index} className="text-stone-400 text-base leading-relaxed font-medium">• {element}</p>
                    ))}
                </div>
              </div>
            </div>

            {/* Right: Bidding Module */}
            <div className="flex-1 flex flex-col gap-6">
              {/* Countdown Timer */}
              <div className={`p-6 rounded-[2.5rem] border text-center ${isLive ? "bg-green-500/5 border-green-500/20" : isStarted ? "bg-stone-900/40 border-white/5" : "bg-[#ff4d1c]/5 border-[#ff4d1c]/20"}`}>
                <p className={`text-xs font-black uppercase tracking-[0.3em] mb-3 ${isLive ? "text-green-400" : isStarted ? "text-stone-500" : "text-[#ff4d1c]"}`}>
                  {isEnded ? "Auction Ended" : isLive ? "⚡ Ends In" : "Starts In"}
                </p>
                {!isEnded && (
                  <div className="flex items-center justify-center gap-3">
                    {[["Days", countdown.days], ["Hours", countdown.hours], ["Min", countdown.minutes], ["Sec", countdown.seconds]].map(([label, val]) => (
                      <div key={label} className="flex flex-col items-center">
                        <div className={`text-3xl font-black tabular-nums min-w-[50px] text-center ${isLive ? "text-white" : "text-[#ff4d1c]"}`}>
                          {pad(val)}
                        </div>
                        <p className="text-[9px] font-bold text-stone-600 uppercase tracking-widest mt-1">{label}</p>
                      </div>
                    ))}
                  </div>
                )}
                {isEnded && (
                  <p className="text-stone-500 font-bold text-sm">This auction has concluded.</p>
                )}
              </div>

              {/* Current Bid */}
              {auctionDetail.currentBid > 0 && (
                <div className="bg-[#141417] p-5 rounded-2xl border border-white/5 flex items-center justify-between">
                  <div>
                    <p className="text-stone-500 text-[10px] font-black uppercase tracking-widest">Current Highest Bid</p>
                    <p className="text-[#ff4d1c] text-3xl font-black tracking-tighter">Rs.{auctionDetail.currentBid?.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-[#ff4d1c]/10 flex items-center justify-center">
                    <RiAuctionFill className="text-[#ff4d1c] text-xl" />
                  </div>
                </div>
              )}

              {/* Live Bid Stream */}
              <div className="bg-[#141417] rounded-[3rem] border border-white/5 shadow-2xl overflow-hidden flex flex-col">
                <header className="bg-white/5 py-5 text-center border-b border-white/5">
                  <h4 className="text-white text-xs font-black uppercase tracking-[0.4em]">
                    Live Bid Stream {isLive && <span className="inline-block w-2 h-2 bg-green-500 rounded-full ml-2 animate-pulse" />}
                  </h4>
                </header>

                <div className="flex-1 px-6 py-4 min-h-[300px] max-h-[500px] overflow-y-auto space-y-3">
                  {auctionBidders && isLive ? (
                    auctionBidders.length > 0 ? (
                      auctionBidders.map((element, index) => (
                        <div
                          key={index}
                          className={`py-3 px-5 rounded-2xl border flex items-center justify-between group transition-all duration-500 ${index === 0 && newBidFlash ? "bg-green-500/10 border-green-500/30" : "bg-white/[0.02] border-white/5 hover:bg-white/[0.04]"}`}
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={element.profileImage}
                              alt={element.userName}
                              className="w-9 h-9 rounded-xl object-cover shadow-lg border border-white/10"
                            />
                            <p className="text-white font-bold text-sm tracking-tight">{element.userName}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`text-xs font-black italic ${index === 0 ? "text-[#ff4d1c]" : "text-stone-600"}`}>
                              {index === 0 ? "Leading" : index === 1 ? "Chasing" : `#${index + 1}`}
                            </span>
                            <span className={`font-black text-base ${index === 0 ? "text-[#ff4d1c]" : "text-stone-500"}`}>
                              Rs.{element.amount?.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-16 opacity-40">
                        <RiAuctionFill className="text-5xl text-stone-500" />
                        <p className="text-stone-500 font-bold uppercase tracking-widest text-xs">Awaiting first offer</p>
                      </div>
                    )
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-16 opacity-40">
                      <RiAuctionFill className="text-6xl text-[#ff4d1c]" />
                      <p className="text-stone-500 font-black uppercase tracking-[0.15em] text-xs">
                        {!isStarted ? "Stream Offline — Not Started Yet" : "Auction Concluded"}
                      </p>
                    </div>
                  )}
                </div>

                {/* Bid Input */}
                <div className="p-6 border-t border-white/5 bg-gradient-to-t from-[#0a0a0c] to-transparent">
                  {isLive ? (
                    <div className="space-y-4">
                      <div className="relative">
                        <input
                          type="number"
                          placeholder={`Min: Rs. ${(auctionDetail.currentBid || auctionDetail.startingBid)?.toLocaleString()}`}
                          className={`w-full bg-white/5 border rounded-2xl px-5 py-4 text-white text-lg font-black focus:outline-none transition-all placeholder:text-stone-700 pr-14 ${bidError ? "border-red-500/50 focus:border-red-500" : "border-white/10 focus:border-[#ff4d1c]/50"}`}
                          value={amount}
                          onChange={(e) => { setAmount(e.target.value); if (bidError) setBidError(""); }}
                        />
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 text-[#ff4d1c] font-black text-xs uppercase tracking-widest">Rs.</div>
                      </div>
                      {bidError && (
                        <p className="text-red-400 text-xs font-bold px-2">{bidError}</p>
                      )}
                      <button
                        className="w-full bg-[#ff4d1c] font-black hover:bg-[#e64619] transition-all duration-300 text-base py-4 px-8 rounded-2xl text-white shadow-xl shadow-[#ff4d1c]/20 hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 uppercase tracking-[0.15em]"
                        onClick={handleBid}
                      >
                        <RiAuctionFill className="text-xl" /> Place Offer
                      </button>
                    </div>
                  ) : (
                    <div className="py-5 px-8 rounded-2xl bg-white/5 border border-white/10 text-center">
                      <p className="text-stone-500 font-black uppercase tracking-widest text-xs">
                        {!isStarted ? "Bidding Opens Soon" : "Auction Closed"}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default AuctionItem;
