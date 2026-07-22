import {
  deletePaymentProof,
  getSinglePaymentProofDetail,
  updatePaymentProof,
} from "@/store/slices/superAdminSlice";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";

const PaymentProofs = () => {
  const { paymentProofs } = useSelector((state) => state.superAdmin);
  const [openDrawer, setOpenDrawer] = useState(false);
  const dispatch = useDispatch();

  const handlePaymentProofDelete = (id) => {
    dispatch(deletePaymentProof(id));
  };

  const handleFetchPaymentDetail = (id) => {
    dispatch(getSinglePaymentProofDetail(id));
  };

  const { singlePaymentProof } = useSelector((state) => state.superAdmin);

  useEffect(() => {
    if (singlePaymentProof && Object.keys(singlePaymentProof).length > 0) {
      setOpenDrawer(true);
    }
  }, [singlePaymentProof]);

  return (
    <>
      <div className="overflow-x-auto rounded-[2rem] border border-white/5 overflow-hidden">
        <table className="min-w-full bg-[#141417]/30 backdrop-blur-sm">
          <thead>
            <tr className="border-b border-white/5 bg-white/[0.02]">
              <th className="px-8 py-6 text-left text-xs font-black text-stone-500 uppercase tracking-[0.2em]">Transaction ID</th>
              <th className="px-8 py-6 text-left text-xs font-black text-stone-500 uppercase tracking-[0.2em]">Current Status</th>
              <th className="px-8 py-6 text-right text-xs font-black text-stone-500 uppercase tracking-[0.2em]">Control</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {paymentProofs.length > 0 ? (
              paymentProofs.map((element, index) => {
                return (
                  <tr key={index} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-8 py-6">
                       <span className="text-stone-300 font-mono text-sm group-hover:text-white transition-colors">{element.userId}</span>
                    </td>
                    <td className="px-8 py-6">
                       <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                          element.status === "Settled" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                          element.status === "Rejected" ? "bg-red-500/10 text-red-500 border-red-500/20" :
                          "bg-[#ff4d1c]/10 text-[#ff4d1c] border-[#ff4d1c]/20"
                       }`}>
                          {element.status}
                       </span>
                    </td>
                    <td className="px-8 py-6 text-right space-x-3">
                      <button
                        className="text-white/60 hover:text-[#ff4d1c] text-xs font-black uppercase tracking-widest transition-colors"
                        onClick={() => handleFetchPaymentDetail(element._id)}
                      >
                        Adjust
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
               <tr>
                 <td colSpan="3" className="px-8 py-20 text-center">
                    <p className="text-stone-600 font-bold uppercase tracking-widest text-sm italic">Archive Empty</p>
                 </td>
               </tr>
            )}
          </tbody>
        </table>
      </div>
      <Drawer setOpenDrawer={setOpenDrawer} openDrawer={openDrawer} />
    </>
  );
};

export const Drawer = ({ setOpenDrawer, openDrawer }) => {
  const { singlePaymentProof, loading } = useSelector((state) => state.superAdmin);
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (singlePaymentProof) {
      setAmount(singlePaymentProof.amount || "");
      setStatus(singlePaymentProof.status || "");
    }
  }, [singlePaymentProof]);

  const dispatch = useDispatch();
  const handlePaymentProofUpdate = () => {
    dispatch(updatePaymentProof(singlePaymentProof._id, status, amount));
  };

  return createPortal(
    <>
      <section
        className={`fixed inset-0 z-[1000] transition-opacity duration-500 flex items-center justify-center p-5 ${
          openDrawer ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setOpenDrawer(false)}></div>
        
        <div className={`relative bg-[#0a0a0c] w-full max-w-xl rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden transition-transform duration-500 max-h-[95vh] overflow-y-auto custom-scrollbar ${
          openDrawer ? "scale-100 translate-y-0" : "scale-95 translate-y-10"
        }`}>
          <div className="absolute top-0 right-0 p-8">
             <button onClick={() => setOpenDrawer(false)} className="text-stone-500 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
             </button>
          </div>

          <div className="p-12 space-y-10">
            <div className="space-y-2">
              <h3 className="text-[#ff4d1c] text-3xl font-black uppercase tracking-tighter italic">
                Payment Verification
              </h3>
              <p className="text-stone-600 text-[10px] font-bold uppercase tracking-[0.2em]">Transaction Adjustment & Audit Protocol</p>
            </div>

            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">Entity Identifier</label>
                  <input
                    type="text"
                    value={singlePaymentProof.userId || ""}
                    disabled
                    className="w-full bg-white/[0.02] p-5 rounded-2xl border border-white/5 text-stone-500 font-mono text-sm"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">Verified Amount (Rs)</label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-white/[0.05] p-5 rounded-2xl border border-white/10 text-white font-bold focus:outline-none focus:border-[#ff4d1c]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">Approval Protocol</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full bg-[#141417] p-5 rounded-2xl border border-white/10 text-white font-bold focus:outline-none focus:border-[#ff4d1c]"
                    >
                      <option value="Pending" className="bg-[#141417]">Pending</option>
                      <option value="Approved" className="bg-[#141417]">Approved</option>
                      <option value="Rejected" className="bg-[#141417]">Rejected</option>
                      <option value="Settled" className="bg-[#141417]">Settled</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">Internal Remarks</label>
                  <textarea
                    rows={3}
                    value={singlePaymentProof.comment || "N/A"}
                    disabled
                    className="w-full bg-white/[0.02] p-5 rounded-2xl border border-white/5 text-stone-500 font-medium text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 pt-4">
                <Link
                  to={singlePaymentProof.proof?.url || "#"}
                  target="_blank"
                  className="w-full py-4 rounded-2xl bg-white/5 text-white font-black text-xs uppercase tracking-widest border border-white/10 hover:bg-white/10 transition-all text-center"
                >
                  Inspect Attachment
                </Link>
                <button
                  type="button"
                  className="w-full py-5 rounded-2xl bg-[#ff4d1c] text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-[#ff4d1c]/20 hover:bg-[#e64619] transition-all"
                  onClick={handlePaymentProofUpdate}
                >
                  {loading ? "Transmitting..." : "Update Transaction"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>,
    document.body
  );
};

export default PaymentProofs;
