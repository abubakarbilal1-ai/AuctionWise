import { deleteAuctionItem } from "@/store/slices/superAdminSlice";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

const AuctionItemDelete = () => {
  const { allAuctions } = useSelector((state) => state.auction);
  const dispatch = useDispatch();

  const handleAuctionDelete = (id) => {
    dispatch(deleteAuctionItem(id));
  };

  return (
    <>
      <div className="overflow-x-auto rounded-[2rem] border border-white/5 overflow-hidden">
        <table className="min-w-full bg-[#141417]/30 backdrop-blur-sm">
          <thead>
            <tr className="border-b border-white/5 bg-white/[0.02]">
              <th className="px-8 py-6 text-left text-xs font-black text-stone-500 uppercase tracking-[0.2em]">Asset Preview</th>
              <th className="px-8 py-6 text-left text-xs font-black text-stone-500 uppercase tracking-[0.2em]">Listing Title</th>
              <th className="px-8 py-6 text-right text-xs font-black text-stone-500 uppercase tracking-[0.2em]">Sanitization</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {allAuctions.length > 0 ? (
              allAuctions.map((element) => {
                return (
                  <tr key={element._id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-8 py-4">
                      <img
                        src={element.images && element.images.length > 0 ? element.images[0].url : element.image?.url}
                        alt={element.title}
                        className="h-16 w-16 object-cover rounded-2xl border border-white/10 shadow-lg group-hover:scale-105 transition-transform duration-500"
                      />
                    </td>
                    <td className="px-8 py-4">
                       <span className="text-white font-bold tracking-tight text-lg group-hover:text-[#ff4d1c] transition-colors">{element.title}</span>
                    </td>
                    <td className="px-8 py-4 text-right space-x-4">
                      <Link
                        to={`/auction/details/${element._id}`}
                        className="text-stone-400 hover:text-white text-xs font-black uppercase tracking-widest transition-colors"
                      >
                        Inspect
                      </Link>
                      <button
                        className="text-red-500/60 hover:text-red-500 text-xs font-black uppercase tracking-widest transition-colors border-l border-white/5 pl-4"
                        onClick={() => handleAuctionDelete(element._id)}
                      >
                        Terminate
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="3" className="px-8 py-20 text-center">
                   <p className="text-stone-600 font-bold uppercase tracking-widest text-sm italic">No Assets Registered</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AuctionItemDelete;
