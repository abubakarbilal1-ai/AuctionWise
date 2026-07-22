import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import FeaturedAuctions from "./home-sub-components/FeaturedAuctions";
import UpcomingAuctions from "./home-sub-components/UpcomingAuctions";
import Leaderboard from "./home-sub-components/Leaderboard";
import Spinner from "@/custom-components/Spinner";

const Home = () => {
  const howItWorks = [
    { title: "Post Items", description: "Auctioneer posts items for bidding." },
    { title: "Place Bids", description: "Bidders place bids on listed items." },
    {
      title: "Win Notification",
      description: "Highest bidder receives a winning email.",
    },
    {
      title: "Payment & Fees",
      description: "Bidder pays; auctioneer pays 5% fee.",
    },
  ];

  const { isAuthenticated } = useSelector((state) => state.user);
  return (
    <>
      <section className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen py-16 bg-[#0a0a0c]">
        <div className="relative mb-24 max-w-6xl">
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#ff4d1c]/10 rounded-full blur-[120px] opacity-60"></div>
          
          <div className="space-y-6 relative z-10">
            <p className="text-[#ff4d1c] font-bold text-lg tracking-[0.2em] uppercase animate-pulse mb-6">
              Exclusive Access to Elite Assets
            </p>
            <h1 className="text-white text-5xl font-black mb-2 min-[480px]:text-6xl md:text-8xl xl:text-9xl tracking-tighter leading-[0.85]">
              Future of <br/> 
              <span className="orange-gradient">Auctions.</span>
            </h1>
            
            <p className="text-stone-400 text-xl md:text-2xl max-w-2xl font-medium leading-relaxed pt-4">
              Experience the world's most transparent and secure bidding platform for ultra-premium assets.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-6 mt-12 relative z-10">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/sign-up"
                  className="bg-[#ff4d1c] font-bold hover:bg-[#e64619] rounded-2xl px-12 py-5 text-white text-xl transition-all duration-500 shadow-2xl shadow-[#ff4d1c]/20 hover:-translate-y-1 hover:scale-105"
                >
                  Get Started
                </Link>
                <Link
                  to={"/login"}
                  className="text-white bg-white/5 border border-white/10 font-bold text-xl rounded-2xl px-12 py-5 hover:bg-white/10 transition-all duration-500 backdrop-blur-md"
                >
                  Member Login
                </Link>
              </>
            ) : (
               <Link
                  to="/auctions"
                  className="bg-[#ff4d1c] font-bold hover:bg-[#e64619] rounded-2xl px-12 py-5 text-white text-xl transition-all duration-500 shadow-2xl shadow-[#ff4d1c]/20 hover:-translate-y-1"
                >
                  Live Auctions
                </Link>
            )}
          </div>
        </div>

        <div className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-[3px] w-16 bg-[#ff4d1c] rounded-full"></div>
            <h3 className="text-white text-3xl font-extrabold tracking-tight uppercase">The Process</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
            {howItWorks.map((element, index) => {
              return (
                <div
                  key={element.title}
                  className="group relative bg-[#141417] p-10 rounded-[2.5rem] border border-white/5 hover:border-[#ff4d1c]/30 transition-all duration-500 overflow-hidden"
                >
                  <div className="absolute -right-4 -bottom-4 text-9xl font-black text-white/[0.02] group-hover:text-[#ff4d1c]/[0.05] transition-colors duration-500">
                    {index + 1}
                  </div>
                  <div className="bg-[#ff4d1c]/10 text-[#ff4d1c] w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl mb-6 shadow-inner">
                    0{index + 1}
                  </div>
                  <h5 className="font-bold text-2xl text-white mb-4 tracking-tight">{element.title}</h5>
                  <p className="text-stone-400 text-lg leading-relaxed">{element.description}</p>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="space-y-32">
          <FeaturedAuctions />
          <UpcomingAuctions />
          <Leaderboard />
        </div>
      </section>
    </>
  );
};

export default Home;
