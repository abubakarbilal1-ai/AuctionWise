import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const UnpaidCommission = () => {
  const { user, isAuthenticated } = useSelector((state) => state.user);
  const navigateTo = useNavigate();

  useEffect(() => {
    if (!isAuthenticated || user.role !== "Auctioneer") {
      navigateTo("/");
    }
  }, [isAuthenticated]);

  return (
    <>
      <section className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen py-10 items-center justify-center bg-[#0a0a0c]">
        <div className="bg-[#141417]/80 backdrop-blur-3xl mx-auto w-full max-w-[700px] p-10 flex flex-col gap-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#ff4d1c]/10 rounded-full blur-3xl"></div>
          
          <div className="text-center space-y-4">
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-stone-500 text-[10px] font-black uppercase tracking-[0.2em]">
                System Protocol: Commission
             </div>
             <h1 className="text-white text-4xl font-black tracking-tighter sm:text-6xl">
                Account <span className="text-[#ff4d1c]">Settlement</span>
             </h1>
          </div>

          <div className="flex flex-col gap-8 w-full items-center">
            <div className="w-full bg-gradient-to-br from-[#1c1c21] to-[#141417] p-10 rounded-[2.5rem] border border-white/5 flex flex-col items-center gap-2 shadow-inner">
               <p className="text-stone-500 font-bold uppercase tracking-widest text-xs">Total Outstanding Balance</p>
               <h2 className="text-white text-5xl sm:text-7xl font-black tracking-tighter">
                  <span className="text-[#ff4d1c]">Rs.</span> {user.unpaidCommission?.toLocaleString()}
               </h2>
            </div>
            
            {user.unpaidCommission > 0 ? (
              <div className="flex flex-col items-center gap-8 text-center bg-[#ff4d1c]/5 p-8 rounded-[2rem] border border-[#ff4d1c]/10">
                <p className="text-stone-400 text-lg font-medium leading-relaxed max-w-[400px]">
                  Your account has <span className="text-white font-bold">active pending fees</span>. 
                  Access to posting new auctions is currently <span className="text-[#ff4d1c] font-bold">restricted</span>.
                </p>
                <button
                  onClick={() => navigateTo("/submit-commission")}
                  className="w-full bg-[#ff4d1c] font-black hover:bg-[#e64619] transition-all duration-500 text-xl py-5 px-8 rounded-2xl text-white shadow-xl shadow-[#ff4d1c]/20 hover:-translate-y-1 active:scale-95 uppercase tracking-widest"
                >
                  Clear Balance Now
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 text-center bg-green-500/5 p-8 rounded-[2rem] border border-green-500/10">
                 <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center text-3xl mb-2">
                    ✓
                 </div>
                 <h4 className="text-white text-2xl font-black">Account Verified</h4>
                 <p className="text-stone-500 font-medium tracking-wide">
                    Your balance is clear. All platform features are unlocked.
                 </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default UnpaidCommission;
