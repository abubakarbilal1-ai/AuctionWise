import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Leaderboard = () => {
  const { leaderboard } = useSelector((state) => state.user);
  return (
    <>
      <section className="my-16">
        <div className="flex items-center gap-4 mb-10">
          <div className="h-[3px] w-12 bg-[#ff4d1c] rounded-full"></div>
          <h3 className="text-white text-2xl font-extrabold tracking-tight uppercase">
            Bidders <span className="text-[#ff4d1c]">Leaderboard</span>
          </h3>
        </div>
        
        <div className="overflow-x-auto bg-[#141417] rounded-[2.5rem] border border-white/5 p-4 shadow-2xl">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="py-6 px-6 text-left text-stone-500 text-xs font-black uppercase tracking-[0.2em]">Rank & User</th>
                <th className="py-6 px-6 text-left text-stone-500 text-xs font-black uppercase tracking-[0.2em]">Expenditure</th>
                <th className="py-6 px-6 text-left text-stone-500 text-xs font-black uppercase tracking-[0.2em]">Victories</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.slice(0, 10).map((element, index) => {
                return (
                  <tr key={element._id} className="border-b border-white/[0.02] hover:bg-white/[0.02] transition-colors group">
                    <td className="py-6 px-6">
                      <div className="flex items-center gap-6">
                        <span className="text-[#ff4d1c] font-black text-xl w-8">
                          {index + 1}
                        </span>
                        <div className="relative">
                          <img
                            src={element.profileImage?.url}
                            alt={element.userName}
                            className="h-14 w-14 object-cover rounded-2xl shadow-xl group-hover:scale-105 transition-transform"
                          />
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-4 border-[#141417]"></div>
                        </div>
                        <p className="font-bold text-white text-lg">{element.userName}</p>
                      </div>
                    </td>
                    <td className="py-6 px-6">
                       <p className="text-white font-black tracking-tighter text-xl">Rs. {element.moneySpent.toLocaleString()}</p>
                    </td>
                    <td className="py-6 px-6">
                        <div className="inline-flex items-center px-4 py-1.5 rounded-xl bg-[#ff4d1c]/10 text-[#ff4d1c] text-sm font-black uppercase tracking-wider border border-[#ff4d1c]/20">
                            {element.auctionsWon} Wins
                        </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to={"/leaderboard"}
            className="text-white bg-white/5 border border-white/10 hover:bg-[#ff4d1c] hover:text-white font-bold text-xl px-12 py-4 rounded-2xl transition-all duration-500 backdrop-blur-md hover:-translate-y-1 shadow-lg hover:shadow-[#ff4d1c]/20"
          >
            Full Rankings
          </Link>
        </div>
      </section>
    </>
  );
};

export default Leaderboard;
