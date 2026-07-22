import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { deleteAuction, republishAuction } from "@/store/slices/auctionSlice";

const CardTwo = ({ imgSrc, title, startingBid, startTime, endTime, id }) => {
  const calculateTimeLeft = () => {
    const now = new Date();
    const startDifference = new Date(startTime) - now;
    const endDifference = new Date(endTime) - now;
    let timeLeft = {};

    if (startDifference > 0) {
      timeLeft = {
        type: "Starts In:",
        days: Math.floor(startDifference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((startDifference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((startDifference / 1000 / 60) % 60),
        seconds: Math.floor((startDifference / 1000) % 60),
      };
    } else if (endDifference > 0) {
      timeLeft = {
        type: "Ends In:",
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
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  const formatTimeLeft = ({ days, hours, minutes, seconds }) => {
    const pad = (num) => String(num).padStart(2, "0");
    return `(${days}d) ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  const dispatch = useDispatch();
  const handleDeleteAuction = () => {
    dispatch(deleteAuction(id));
  };

  const [openDrawer, setOpenDrawer] = useState(false);

  return (
    <>
      <div className="basis-full bg-[#141417]/80 backdrop-blur-2xl rounded-[2.5rem] group sm:basis-80 border border-white/5 overflow-hidden flex flex-col hover:border-[#ff4d1c]/20 transition-all duration-500 shadow-2xl">
        <div className="relative overflow-hidden aspect-[4/3] bg-stone-900/50">
           <img
            src={imgSrc}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
           <div className="absolute top-4 left-4">
              <div className="px-3 py-1 rounded-lg bg-[#0a0a0c]/80 backdrop-blur-md text-[#ff4d1c] text-[10px] font-black uppercase tracking-widest border border-[#ff4d1c]/20">
                 Asset Management
              </div>
           </div>
        </div>
        
        <div className="p-8 flex flex-col flex-1 gap-6">
          <div className="space-y-1">
             <h5 className="font-black text-xl text-white tracking-tight line-clamp-1 group-hover:text-[#ff4d1c] transition-colors">
               {title}
             </h5>
             {startingBid && (
               <p className="text-stone-500 text-xs font-bold uppercase tracking-widest">
                 Floor: <span className="text-white ml-1">Rs. {startingBid.toLocaleString()}</span>
               </p>
             )}
          </div>

          <div className="bg-white/[0.02] p-4 rounded-2xl border border-white/5">
             <p className="text-stone-600 text-[10px] font-black uppercase tracking-widest mb-1">
               {timeLeft.type || "Status"}
             </p>
             {Object.keys(timeLeft).length > 1 ? (
               <p className="text-white font-mono text-sm tracking-widest">
                 {formatTimeLeft(timeLeft)}
               </p>
             ) : (
               <p className="text-red-500 font-black text-sm uppercase">Concluded</p>
             )}
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <Link
              className="w-full bg-white/[0.05] text-center text-white text-xs font-black py-4 rounded-xl border border-white/5 hover:bg-[#ff4d1c] hover:border-[#ff4d1c] transition-all duration-300 uppercase tracking-widest shadow-lg"
              to={`/auction/details/${id}`}
            >
              Examine
            </Link>
            <div className="grid grid-cols-2 gap-3">
               <button
                 className="bg-red-500/10 text-red-500 text-[10px] font-black py-4 rounded-xl border border-red-500/20 hover:bg-red-500 hover:text-white transition-all duration-300 uppercase tracking-widest"
                 onClick={handleDeleteAuction}
               >
                 Delete
               </button>
               <button
                 disabled={new Date(endTime) > Date.now()}
                 onClick={() => setOpenDrawer(true)}
                 className="bg-sky-500/10 text-sky-500 text-[10px] font-black py-4 rounded-xl border border-sky-500/20 hover:bg-sky-500 hover:text-white disabled:opacity-30 disabled:hover:bg-sky-500/10 disabled:hover:text-sky-500 transition-all duration-300 uppercase tracking-widest"
               >
                 Repost
               </button>
            </div>
          </div>
        </div>
      </div>
      {openDrawer && <Drawer id={id} openDrawer={openDrawer} setOpenDrawer={setOpenDrawer} />}
    </>
  );
};

export default CardTwo;

const Drawer = ({ setOpenDrawer, openDrawer, id }) => {
  const dispatch = useDispatch();
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const {loading} = useSelector(state => state.auction);
  
  const handleRepbulishAuction = () => {
    const formData = new FormData();
    formData.append("startTime", startTime);
    formData.append("endTime", endTime);
    dispatch(republishAuction(id, formData));
  };

  return (
    <section
      className={`fixed inset-0 z-[9999] transition-all duration-500 flex items-center justify-center p-6 ${
        openDrawer ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
    >
      <div className="absolute inset-0 bg-[#0a0a0c]/90 backdrop-blur-md" onClick={() => setOpenDrawer(false)}></div>
      
      <div className="bg-[#141417] w-full max-w-[500px] p-10 rounded-[3rem] border border-white/10 shadow-full relative z-10 animate-fade-in-up">
          <div className="text-center mb-8 space-y-2">
            <h3 className="text-white text-3xl font-black tracking-tighter uppercase">
               Republish <span className="text-[#ff4d1c]">Asset</span>
            </h3>
            <p className="text-stone-500 text-sm font-medium leading-relaxed">
              Define a new transmission window to reactivate this listing.
            </p>
          </div>

          <form className="flex flex-col gap-8">
            <div className="space-y-6">
               <div className="space-y-2">
                 <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">
                   New Activation Window
                 </label>
                 <DatePicker
                   selected={startTime}
                   onChange={(date) => setStartTime(date)}
                   showTimeSelect
                   timeFormat="HH:mm"
                   timeIntervals={15}
                   dateFormat={"MMMM d, yyyy h:mm aa"}
                   className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all"
                 />
               </div>
               <div className="space-y-2">
                 <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">
                   New Closure Window
                 </label>
                 <DatePicker
                   selected={endTime}
                   onChange={(date) => setEndTime(date)}
                   showTimeSelect
                   timeFormat="HH:mm"
                   timeIntervals={15}
                   dateFormat={"MMMM d, yyyy h:mm aa"}
                   className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all"
                 />
               </div>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-4">
              <button
                type="button"
                className="bg-[#ff4d1c] w-full py-5 rounded-2xl text-white font-black text-lg hover:bg-[#e64619] transition-all hover:-translate-y-1 active:scale-95 uppercase tracking-widest shadow-xl shadow-[#ff4d1c]/20"
                onClick={handleRepbulishAuction}
              >
                {loading ? "PROCESSING..." : "COMMIT CHANGES"} 
              </button>
              <button
                type="button"
                className="bg-white/5 w-full py-5 rounded-2xl text-stone-400 font-bold text-lg hover:bg-white/10 transition-all uppercase tracking-widest"
                onClick={() => setOpenDrawer(false)}
              >
                Cancel
              </button>
            </div>
          </form>
      </div>
    </section>
  );
};
