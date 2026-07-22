import Spinner from "@/custom-components/Spinner";
import React from "react";
import { useSelector } from "react-redux";

const Leaderboard = () => {
  const { loading, leaderboard } = useSelector((state) => state.user);
  return (
    <>
      <section className="w-full ml-0 m-0 min-h-screen px-5 pt-28 lg:pl-[360px] flex flex-col bg-[#0a0a0c]">
        {loading ? (
          <Spinner />
        ) : (
          <div className="max-w-7xl mx-auto w-full space-y-12 pb-20 animate-fade-in">
             {/* Header */}
             <div className="space-y-2">
               <h1 className="text-[#ff4d1c] text-6xl md:text-8xl font-black tracking-tighter uppercase italic">
                  Hall of Prestige
               </h1>
               <p className="text-stone-500 font-bold uppercase tracking-[0.3em] text-xs ml-2">Top Acquisitions & Market Dominance</p>
            </div>

            {/* Leaderboard Table */}
            <div className="overflow-x-auto rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl">
              <table className="min-w-full bg-[#141417]/40 backdrop-blur-3xl">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.02]">
                    <th className="px-10 py-8 text-left text-xs font-black text-stone-500 uppercase tracking-[0.2em]">Rank & Identity</th>
                    <th className="px-10 py-8 text-left text-xs font-black text-stone-500 uppercase tracking-[0.2em]">Capital Spent</th>
                    <th className="px-10 py-8 text-right text-xs font-black text-stone-500 uppercase tracking-[0.2em]">Victories</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {leaderboard.slice(0, 100).map((element, index) => {
                    return (
                      <tr
                        key={element._id}
                        className="hover:bg-white/[0.02] transition-colors group"
                      >
                        <td className="px-10 py-6">
                           <div className="flex items-center gap-6">
                              <span className={`text-2xl font-black italic w-10 ${
                                 index === 0 ? "text-[#ff4d1c]" :
                                 index === 1 ? "text-stone-300" :
                                 index === 2 ? "text-orange-900" : "text-stone-600"
                              }`}>
                                 {index + 1 < 10 ? `0${index + 1}` : index + 1}
                              </span>
                              <div className="flex items-center gap-4">
                                 <img
                                   src={element.profileImage?.url}
                                   alt={element.userName}
                                   className="h-14 w-14 object-cover rounded-2xl border-2 border-white/5 shadow-xl group-hover:scale-110 transition-transform duration-500"
                                 />
                                 <span className="text-white font-bold text-lg tracking-tight">{element.userName}</span>
                              </div>
                           </div>
                        </td>
                        <td className="px-10 py-6">
                           <span className="text-[#ff4d1c] font-black text-xl tracking-tighter">Rs. {element.moneySpent.toLocaleString()}</span>
                        </td>
                        <td className="px-10 py-6 text-right">
                           <span className="px-5 py-2 rounded-xl bg-white/5 text-stone-400 font-black text-xs uppercase tracking-widest border border-white/5">
                              {element.auctionsWon} Won
                           </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default Leaderboard;
