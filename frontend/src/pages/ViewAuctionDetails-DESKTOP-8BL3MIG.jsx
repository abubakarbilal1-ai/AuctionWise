import Spinner from "@/custom-components/Spinner";
import { getAuctionDetail } from "@/store/slices/auctionSlice";
import React, { useEffect, useState } from "react";
import { FaGreaterThan } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";

const ViewAuctionDetails = () => {
  const { id } = useParams();
  const { loading, auctionDetail, auctionBidders } = useSelector(
    (state) => state.auction
  );
  const { isAuthenticated, user } = useSelector((state) => state.user);

  const navigateTo = useNavigate();
  const dispatch = useDispatch();
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    if (!isAuthenticated || user.role === "Bidder") {
      navigateTo("/");
    }
    if (id) {
      dispatch(getAuctionDetail(id));
    }
  }, [isAuthenticated]);

  return (
    <>
      <section className="w-full ml-0 m-0 h-fit px-5 pt-20 lg:pl-[320px] flex flex-col">
        <div className="text-[16px] flex flex-wrap gap-2 items-center">
          <Link
            to="/"
            className="font-semibold transition-all duration-300 hover:text-[#D6482B]"
          >
            Home
          </Link>
          <FaGreaterThan className="text-stone-400" />
          <Link
            to={"/view-my-auctions"}
            className="font-semibold transition-all duration-300 hover:text-[#D6482B]"
          >
            My Auctions
          </Link>
          <FaGreaterThan className="text-stone-400" />
          <p className="text-stone-600">{auctionDetail.title}</p>
        </div>
        {loading ? (
          <Spinner />
        ) : (
          <div className="flex gap-10 flex-col 2xl:flex-row">
            <div className="flex-1 flex flex-col gap-10">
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
              <div className="bg-[#141417]/60 backdrop-blur-3xl p-8 sm:p-12 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#ff4d1c]/10 rounded-full blur-[80px]"></div>
                
                <div className="space-y-8 relative z-10">
                  <div className="space-y-2">
                    <h2 className="text-white text-5xl font-black tracking-tighter uppercase leading-none">
                      {auctionDetail.title}
                    </h2>
                    <div className="inline-block px-3 py-1 bg-[#ff4d1c]/10 border border-[#ff4d1c]/20 rounded-lg">
                      <p className="text-[#ff4d1c] text-[10px] font-black uppercase tracking-widest">
                        REF: {auctionDetail._id?.substring(0, 8).toUpperCase()}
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
              <div className="bg-white/[0.02] p-8 sm:p-12 rounded-[3rem] border border-white/5">
                <div className="flex items-center gap-3 mb-8">
                   <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
                   <h3 className="text-white text-xl font-bold uppercase tracking-tight">Specification & Description</h3>
                </div>
                
                <ul className="space-y-4">
                  {auctionDetail.description &&
                    auctionDetail.description.split(". ").map((element, index) => (
                      <li key={index} className="text-stone-400 text-lg leading-relaxed flex gap-3">
                        <span className="text-[#ff4d1c] mt-2">•</span>
                        {element}
                      </li>
                    ))}
                </ul>
              </div>
            </div>
            <div className="flex-1">
              <header className="bg-stone-200 py-4 text-[24px] font-semibold px-4">
                BIDS
              </header>
              <div className="bg-white px-4 min-h-fit lg:min-h-[650px]">
                {auctionBidders &&
                auctionBidders.length > 0 &&
                new Date(auctionDetail.startTime) < Date.now() &&
                new Date(auctionDetail.endTime) > Date.now() ? (
                  auctionBidders.map((element, index) => {
                    return (
                      <div
                        key={index}
                        className="py-2 flex items-center justify-between"
                      >
                        <div className="flex flex-1 items-center gap-4">
                          <img
                            src={element.profileImage}
                            alt={element.userName}
                            className="w-12 h-12 rounded-full my-2 hidden md:block"
                          />
                          <p className="text-[18px] font-semibold">
                            {element.userName}
                          </p>
                        </div>
                        <p className="flex-1 text-center">{element.amount}</p>
                        {index === 0 ? (
                          <p className="text-[20px] font-semibold text-green-600 flex-1 text-end">
                            1st
                          </p>
                        ) : index === 1 ? (
                          <p className="text-[20px] font-semibold text-blue-600 flex-1 text-end">
                            2nd
                          </p>
                        ) : index === 2 ? (
                          <p className="text-[20px] font-semibold text-yellow-600 flex-1 text-end">
                            3rd
                          </p>
                        ) : (
                          <p className="text-[20px] font-semibold text-gray-600 flex-1 text-end">
                            {index + 1}th
                          </p>
                        )}
                      </div>
                    );
                  })
                ) : Date.now() < new Date(auctionDetail.startTime) ? (
                  <img
                    src="/notStarted.png"
                    alt="not-started"
                    className="w-full max-h-[650px]"
                  />
                ) : (
                  <img
                    src="/auctionEnded.png"
                    alt="ended"
                    className="w-full max-h-[650px]"
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default ViewAuctionDetails;
