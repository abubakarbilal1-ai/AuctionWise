import { postCommissionProof } from "@/store/slices/commissionSlice";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const SubmitCommission = () => {
  const [proof, setProof] = useState("");
  const [amount, setAmount] = useState("");
  const [comment, setComment] = useState("");

  const proofHandler = (e) => {
    const file = e.target.files[0];
    setProof(file);
  };

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.commission);
  const handlePaymentProof = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("proof", proof);
    formData.append("amount", amount);
    formData.append("comment", comment);
    dispatch(postCommissionProof(formData));
  };

  return (
    <>
      <section className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen py-10 items-center justify-center bg-[#0a0a0c]">
        <div className="bg-[#141417]/80 backdrop-blur-3xl mx-auto w-full max-w-[600px] p-8 sm:p-12 flex flex-col gap-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#ff4d1c]/10 rounded-full blur-3xl"></div>
          
          <form
            className="flex flex-col gap-8 w-full"
            onSubmit={handlePaymentProof}
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                 <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
                 <h3 className="text-white text-2xl font-black tracking-tight uppercase">Upload Proof</h3>
              </div>
              <p className="text-stone-500 font-medium">Please provide your transaction details for verification.</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Transfer Amount</label>
                <input
                  type="number"
                  value={amount}
                  placeholder="eg. 5000"
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Payment Receipt (Image)</label>
                <div className="relative group">
                  <input
                    type="file"
                    onChange={proofHandler}
                    className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-stone-400 file:bg-[#ff4d1c]/10 file:border-0 file:text-[#ff4d1c] file:px-4 file:py-1 file:rounded-lg file:mr-4 file:font-bold file:uppercase file:text-[10px] cursor-pointer"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Additional Notes</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={5}
                  placeholder="Reference number or teller details..."
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700 resize-none"
                />
              </div>
            </div>

            <button
              className="w-full bg-[#ff4d1c] font-black hover:bg-[#e64619] transition-all duration-500 text-xl py-5 px-8 rounded-2xl text-white shadow-xl shadow-[#ff4d1c]/20 hover:-translate-y-1 active:scale-95 uppercase tracking-widest"
              type="submit"
              disabled={loading}
            >
              {loading ? "TRANSMITTING..." : "SUBMIT PROOF"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default SubmitCommission;
