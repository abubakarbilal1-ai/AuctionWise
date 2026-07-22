import React from "react";
import { RiAuctionFill } from "react-icons/ri";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const UpcomingAuctions = () => {
  const { allAuctions } = useSelector((state) => state.auction);

  const today = new Date();
  const todayString = today.toDateString();

  const auctionsStartingToday = allAuctions.filter((item) => {
    const auctionDate = new Date(item.startTime);
    return auctionDate.toDateString() === todayString;
  });

  return (
    <>
      <section className="my-16">
        <div className="flex items-center gap-4 mb-10">
          <div className="h-[3px] w-12 bg-[#ff4d1c] rounded-full"></div>
          <h3 className="text-white text-2xl font-extrabold tracking-tight uppercase">
            Auctions For Today
          </h3>
        </div>
        
        <div className="flex flex-wrap gap-6">
          {/* Main Today Badge */}
          <div className="bg-gradient-to-br from-[#141417] to-[#0a0a0c] w-full p-8 rounded-[2rem] flex flex-col justify-between border border-white/5 lg:w-72 shadow-2xl">
            <div className="bg-[#ff4d1c] text-white w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-xl shadow-[#ff4d1c]/20">
              <RiAuctionFill />
            </div>
            <div className="mt-8">
              <h3 className="text-stone-500 text-sm font-bold uppercase tracking-[0.2em] mb-1">Schedule</h3>
              <h3 className="text-white text-4xl font-black tracking-tighter leading-none">
                Today's <br/> <span className="text-[#ff4d1c]">Drops</span>
              </h3>
            </div>
          </div>

          {/* Auction Lists */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {auctionsStartingToday.slice(0, 6).map((element) => {
              return (
                <Link
                  to={`/auction/item/${element._id}`}
                  key={element._id}
                  className="group flex flex-col gap-4 bg-[#141417] p-5 rounded-[1.5rem] border border-white/5 hover:border-[#ff4d1c]/30 hover:bg-[#1a1a1e] transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={element.images && element.images.length > 0 ? element.images[0].url : element.image?.url}
                      alt={element.title}
                      className="w-20 h-20 rounded-2xl object-cover shadow-lg group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="space-y-1">
                      <p className="font-bold text-white text-lg group-hover:text-[#ff4d1c] transition-colors truncate max-w-[150px]">
                        {element.title}
                      </p>
                      <div className="inline-flex items-center px-2 py-0.5 rounded-lg bg-green-500/10 text-green-500 text-[10px] font-black uppercase tracking-wider">
                         Starts Today
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center py-2 border-t border-white/5 mt-auto">
                    <div>
                      <p className="text-stone-500 text-[10px] font-bold uppercase tracking-widest">Entry Bid</p>
                      <p className="text-white font-black">Rs. {element.startingBid.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-stone-500 text-[10px] font-bold uppercase tracking-widest">Time</p>
                      <p className="text-stone-300 text-xs font-medium">{element.startTime.split('T')[1].substring(0, 5)}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
            
            {auctionsStartingToday.length === 0 && (
                <div className="col-span-full py-12 text-center bg-white/[0.02] rounded-[2rem] border border-dashed border-white/10">
                    <p className="text-stone-500 font-medium">No auctions scheduled for today.</p>
                </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default UpcomingAuctions;
