import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigateTo = useNavigate();
  const handleContactForm = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/v1/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });

      if (response.ok) {
        toast.success("Thank You! Your message has been sent successfully.");
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
      } else {
        toast.error("Failed to send message.");
      }
    } catch (err) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen bg-[#0a0a0c] pb-20">
        <div className="max-w-4xl w-full mx-auto">
          <div className="bg-[#141417] p-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#ff4d1c]/10 rounded-full blur-[80px]"></div>
            
            <div className="relative z-10 mb-10">
               <div className="flex items-center gap-4 mb-4">
                  <div className="h-[3px] w-12 bg-[#ff4d1c] rounded-full"></div>
                  <h3 className="text-white text-3xl font-black tracking-tighter uppercase">Connect with <span className="text-[#ff4d1c]">Us</span></h3>
               </div>
               <p className="text-stone-500 text-sm font-medium tracking-wide">We're here to assist with your premium asset acquisitions.</p>
            </div>

            <form
              className="flex flex-col gap-8 w-full"
              onSubmit={handleContactForm}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">Your Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all font-medium"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">Your Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all font-medium"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">Your Phone</label>
                  <input
                    type="number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all font-medium"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">Subject</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all font-medium"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">Message</label>
                <textarea
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/5 rounded-[2rem] px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all font-medium resize-none"
                  required
                />
              </div>

              <button
                className="bg-[#ff4d1c] w-full md:w-fit px-12 py-5 rounded-2xl text-white font-black text-sm uppercase tracking-[0.2em] hover:bg-[#e64619] transition-all hover:-translate-y-1 shadow-xl shadow-[#ff4d1c]/20 disabled:opacity-50"
                type="submit"
                disabled={loading}
              >
                {loading ? "TRANSMITTING..." : "SEND MESSAGE"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
