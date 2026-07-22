import Spinner from "@/custom-components/Spinner";
import { getAuctionDetail } from "@/store/slices/auctionSlice";
import { placeBid } from "@/store/slices/bidSlice";
import React, { useEffect, useState } from "react";
import { FaGreaterThan } from "react-icons/fa";
import { RiAuctionFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";

const AuctionItem = () => {
  const { id } = useParams();
  console.log("DEBUG: AuctionItem ID from params:", id);
  const { loading, auctionDetail, auctionBidders } = useSelector(
    (state) => state.auction
  );
  const { isAuthenticated } = useSelector((state) => state.user);

  const navigateTo = useNavigate();
  const dispatch = useDispatch();

  const [amount, setAmount] = useState(0);
  const [selectedImage, setSelectedImage] = useState("");
  const handleBid = () => {
    const formData = new FormData();
    formData.append("amount", amount);
    dispatch(placeBid(id, formData));
    dispatch(getAuctionDetail(id));
  };

  useEffect(() => {
    if (id) {
      dispatch(getAuctionDetail(id));
    }
  }, [id]);
  return (
    <>
      <section className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen bg-[#0a0a0c] pb-20">
        <div className="text-sm flex flex-wrap gap-3 items-center mb-10 bg-white/5 w-fit px-6 py-2 rounded-full border border-white/10">
          <Link
            to="/"
            className="text-stone-400 hover:text-[#ff4d1c] transition-colors font-bold uppercase tracking-widest"
          >
            Home
          </Link>
          <span className="text-stone-700">/</span>
          <Link
            to={"/auctions"}
            className="text-stone-400 hover:text-[#ff4d1c] transition-colors font-bold uppercase tracking-widest"
          >
            Gallery
          </Link>
          <span className="text-stone-700">/</span>
          <p className="text-[#ff4d1c] font-bold uppercase tracking-widest">{auctionDetail.title}</p>
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <div className="flex gap-10 flex-col xl:flex-row max-w-7xl">
            {/* Left: Item Details */}
            <div className="flex-[1.5] flex flex-col gap-10">
              {/* Image Section - Top */}
              <div className="flex flex-col gap-6">
                <div className="bg-[#141417] border border-white/5 rounded-[3rem] overflow-hidden aspect-video relative group shadow-2xl">
                  <img
                    src={selectedImage || (auctionDetail.images && auctionDetail.images.length > 0 ? auctionDetail.images[0].url : auctionDetail.image?.url)}
                    alt={auctionDetail.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent opacity-60"></div>
                </div>
                
                {((auctionDetail.images && auctionDetail.images.length > 1) || (auctionDetail.images && auctionDetail.images.length > 0 && auctionDetail.image)) && (
                  <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                    {/* Handle new images array */}
                    {auctionDetail.images && auctionDetail.images.map((img, index) => (
                      <button 
                        key={index} 
                        onClick={() => setSelectedImage(img.url)}
                        className={`w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                          (selectedImage === img.url || (!selectedImage && index === 0)) 
                          ? "border-[#ff4d1c] scale-105 shadow-[0_0_15px_rgba(255,77,28,0.3)]" 
                          : "border-white/5 opacity-50 hover:opacity-100"
                        }`}
                      >
                        <img src={img.url} className="w-full h-full object-cover" alt={`Thumbnail ${index}`} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Detail Section - Below Images */}
              <div className="bg-[#141417] p-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#ff4d1c]/10 rounded-full blur-[80px]"></div>
                
                <div className="space-y-8 relative z-10">
                  <div className="space-y-2">
                    <h2 className="text-white text-5xl font-black tracking-tighter uppercase leading-none">
                      {auctionDetail.title}
                    </h2>
                    <div className="inline-block px-3 py-1 bg-[#ff4d1c]/10 border border-[#ff4d1c]/20 rounded-lg">
                      <p className="text-[#ff4d1c] text-[10px] font-black uppercase tracking-widest">
                        REF: {id?.substring(0, 8).toUpperCase()}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-10">
                    <div className="space-y-1">
                      <p className="text-stone-500 text-[10px] font-black uppercase tracking-[0.2em]">State</p>
                      <p className="text-white text-2xl font-black tracking-tight">{auctionDetail.condition}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-stone-500 text-[10px] font-black uppercase tracking-[0.2em]">Floor Price</p>
                      <p className="text-[#ff4d1c] text-2xl font-black tracking-tight">Rs. {auctionDetail.startingBid?.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description Section */}
              <div className="bg-[#141417]/60 backdrop-blur-xl p-10 rounded-[3.5rem] border border-white/5 relative">
                <div className="flex items-center gap-3 mb-8">
                   <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
                   <h3 className="text-white text-xl font-bold uppercase tracking-tight">Specification & Description</h3>
                </div>
                
                <div className="space-y-4">
                  {auctionDetail.description &&
                    auctionDetail.description.split(". ").map((element, index) => (
                      <p key={index} className="text-stone-400 text-lg leading-relaxed font-medium flex gap-3">
                        <span className="text-[#ff4d1c] mt-2">•</span>
                        {element}
                      </p>
                    ))}
                </div>
              </div>
            </div>

            {/* Right: Bidding Module */}
            <div className="flex-1 flex flex-col gap-6">
              <div className="bg-[#141417] rounded-[3.5rem] border border-white/5 shadow-2xl overflow-hidden flex flex-col">
                <header className="bg-white/5 py-8 text-center border-b border-white/5">
                  <h4 className="text-white text-xs font-black uppercase tracking-[0.4em]">Live Bid Stream</h4>
                </header>
                
                <div className="flex-1 px-8 py-6 min-h-[400px] max-h-[600px] overflow-y-auto space-y-4 custom-scrollbar">
                  {auctionBidders && auctionBidders.length > 0 ? (
                    auctionBidders.map((element, index) => (
                      <div
                        key={index}
                        className="py-4 px-6 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between group hover:bg-white/[0.04] transition-all"
                      >
                        <div className="flex items-center gap-4">
                          <img
                            src={element.profileImage}
                            alt={element.userName}
                            className="w-10 h-10 rounded-xl object-cover shadow-lg border border-white/10"
                          />
                          <p className="text-white font-bold tracking-tight">
                            {element.userName}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                           <p className="text-stone-500 font-black text-xs uppercase pr-2 border-r border-white/5 italic">
                             {index === 0 ? "Winner" : index === 1 ? "Chasing" : "Bidding"}
                           </p>
                           <span className={`text-lg font-black ${index === 0 ? "text-[#ff4d1c]" : "text-stone-600"}`}>
                              #{index + 1}
                           </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20 grayscale opacity-40">
                        <RiAuctionFill className="text-7xl text-[#ff4d1c]" />
                        <p className="text-stone-500 font-black uppercase tracking-[0.2em]">
                           {Date.now() < new Date(auctionDetail.startTime) ? "Stream Offline" : "No Bids Placed"}
                        </p>
                    </div>
                  )}
                </div>

                <div className="p-8 bg-gradient-to-t from-[#0a0a0c] to-transparent border-t border-white/5">
                  {Date.now() >= new Date(auctionDetail.startTime) &&
                  Date.now() <= new Date(auctionDetail.endTime) ? (
                    isAuthenticated ? (
                      <div className="space-y-6">
                        <div className="relative">
                          <input
                            type="number"
                            placeholder="Your Bid Amount"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white text-xl font-black focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                          />
                          <div className="absolute right-6 top-1/2 -translate-y-1/2 text-[#ff4d1c] font-black text-xs uppercase tracking-widest">
                             Rs.
                          </div>
                        </div>
                        <button
                          className="w-full bg-[#ff4d1c] font-black hover:bg-[#e64619] transition-all duration-500 text-lg py-5 px-8 rounded-2xl text-white shadow-xl shadow-[#ff4d1c]/20 hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 uppercase tracking-[0.2em]"
                          onClick={handleBid}
                        >
                          <RiAuctionFill className="text-2xl" /> Place Offer
                        </button>
                      </div>
                    ) : (
                      <Link
                        to="/login"
                        className="w-full bg-[#ff4d1c] font-black hover:bg-[#e64619] transition-all duration-500 text-lg py-5 px-8 rounded-2xl text-white shadow-xl shadow-[#ff4d1c]/20 hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 uppercase tracking-[0.2em]"
                      >
                         Login to Place Offer
                      </Link>
                    )
                  ) : (
                    <div className="py-6 px-10 rounded-3xl bg-white/5 border border-white/10 text-center">
                        <p className="text-stone-500 font-black uppercase tracking-widest text-xs leading-relaxed">
                          {new Date(auctionDetail.startTime) > Date.now() 
                            ? "Transmission Window Not Yet Open" 
                            : "Auction Status: Closed"}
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
