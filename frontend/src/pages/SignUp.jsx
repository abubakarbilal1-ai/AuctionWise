import { register, verifyOTP } from "@/store/slices/userSlice";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [step, setStep] = useState(1);
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [bankAccountName, setBankAccountName] = useState("");
  const [bankAccountNumber, setBankAccountNumber] = useState("");
  const [bankName, setBankName] = useState("");
  const [easypaisaAccountNumber, setEasypaisaAccountNumber] = useState("");
  const [paypalEmail, setPaypalEmail] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [profileImagePreview, setProfileImagePreview] = useState("");

  const [emailOTP, setEmailOTP] = useState("");
  const [phoneOTP, setPhoneOTP] = useState("");

  const { loading, isAuthenticated, otpSent, registrationUserId } = useSelector((state) => state.user);
  const navigateTo = useNavigate();
  const dispatch = useDispatch();

  const handleRegister = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("userName", userName);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("password", password);
    formData.append("address", address);
    formData.append("role", role);
    formData.append("profileImage", profileImage);
    role === "Auctioneer" &&
      (formData.append("bankAccountName", bankAccountName),
      formData.append("bankAccountNumber", bankAccountNumber),
      formData.append("bankName", bankName),
      formData.append("easypaisaAccountNumber", easypaisaAccountNumber),
      formData.append("paypalEmail", paypalEmail));
    dispatch(register(formData));
  };

  const handleOTPVerify = (e) => {
    e.preventDefault();
    dispatch(verifyOTP({ userId: registrationUserId, emailOTP, phoneOTP }));
  };

  useEffect(() => {
    if (isAuthenticated) {
      navigateTo("/");
    }
  }, [dispatch, loading, isAuthenticated]);

  const imageHandler = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setProfileImagePreview(reader.result);
      setProfileImage(file);
    };
  };

  return (
    <>
      <section className="w-full ml-0 m-0 h-fit px-5 pt-24 lg:pl-[360px] flex flex-col min-h-screen py-10 items-center justify-center bg-[#0a0a0c]">
        <div className="bg-[#141417]/80 backdrop-blur-3xl mx-auto w-full max-w-[900px] p-8 sm:p-12 flex flex-col gap-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-32 -left-32 w-64 h-64 bg-[#ff4d1c]/10 rounded-full blur-[100px]"></div>
          
          {!otpSent ? (
            step === 1 ? (
            <div className="text-center space-y-12 py-10 relative z-10">
              <div className="space-y-4">
                <h1 className="text-white text-4xl font-black tracking-tighter sm:text-6xl">
                   Join the <span className="text-[#ff4d1c]">Elite</span>
                </h1>
                <p className="text-stone-500 font-medium tracking-wide">Choose your path on the platform</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <button
                  onClick={() => { setRole("Auctioneer"); setStep(2); }}
                  className="group relative bg-white/[0.03] border border-white/5 p-10 rounded-[2.5rem] flex flex-col items-center gap-6 hover:bg-[#ff4d1c]/5 hover:border-[#ff4d1c]/30 transition-all duration-500"
                >
                  <div className="w-20 h-20 bg-[#ff4d1c]/10 rounded-3xl flex items-center justify-center group-hover:scale-110 group-hover:bg-[#ff4d1c] transition-all duration-500">
                    <svg className="w-10 h-10 text-[#ff4d1c] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="text-white text-2xl font-black uppercase">Seller</h3>
                    <p className="text-stone-500 text-sm">List premium assets and manage high-stakes auctions</p>
                  </div>
                  <div className="absolute top-4 right-4 text-[#ff4d1c] opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </div>
                </button>

                <button
                  onClick={() => { setRole("Bidder"); setStep(2); }}
                  className="group relative bg-white/[0.03] border border-white/5 p-10 rounded-[2.5rem] flex flex-col items-center gap-6 hover:bg-[#ff4d1c]/5 hover:border-[#ff4d1c]/30 transition-all duration-500"
                >
                  <div className="w-20 h-20 bg-[#ff4d1c]/10 rounded-3xl flex items-center justify-center group-hover:scale-110 group-hover:bg-[#ff4d1c] transition-all duration-500">
                    <svg className="w-10 h-10 text-[#ff4d1c] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="text-white text-2xl font-black uppercase">Buyer</h3>
                    <p className="text-stone-500 text-sm">Bid on exclusive items and grow your collection</p>
                  </div>
                  <div className="absolute top-4 right-4 text-[#ff4d1c] opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </div>
                </button>
              </div>
              
              <p className="text-stone-500 font-medium pt-8">
                Already authenticated?{" "}
                <button onClick={() => navigateTo("/login")} className="text-[#ff4d1c] font-black hover:underline transition-all">SIGN IN</button>
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between relative z-10">
                <button 
                  onClick={() => setStep(1)}
                  className="flex items-center gap-2 text-stone-500 hover:text-white transition-colors font-bold uppercase text-xs"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                  Back
                </button>
                <div className="px-4 py-1.5 bg-[#ff4d1c]/10 border border-[#ff4d1c]/20 rounded-full text-[#ff4d1c] text-[10px] font-black uppercase tracking-widest">
                  {role} Registration
                </div>
              </div>

              <div className="text-center space-y-3 relative z-10">
                <h1 className="text-white text-4xl font-black tracking-tighter sm:text-6xl">
                   Profile <span className="text-[#ff4d1c]">Details</span>
                </h1>
                <p className="text-stone-500 font-medium tracking-wide">Configure your professional identity</p>
              </div>

              <form className="flex flex-col gap-10 relative z-10" onSubmit={handleRegister}>
                {/* Personal Section */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                     <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
                     <h3 className="text-white text-xl font-bold tracking-tight uppercase">Identity Details</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Full Name</label>
                      <input
                        type="text"
                        value={userName}
                        placeholder="eg. Alex J"
                        onChange={(e) => setUserName(e.target.value)}
                        className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        placeholder="eg. alex@gmail.com"
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Phone Number</label>
                      <input
                        type="number"
                        value={phone}
                        placeholder="03XXXXXXXXX"
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Shipping Address</label>
                      <input
                        type="text"
                        value={address}
                        placeholder="Physical Address"
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700"
                        required
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Secure Password</label>
                      <input
                    type="password"
                    value={password}
                    placeholder="Create a strong password"
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Profile Image Section */}
            <div className="bg-white/[0.02] p-8 rounded-[2rem] border border-white/5 flex flex-col sm:flex-row items-center gap-8">
               <div className="relative group">
                  <img
                    src={profileImagePreview || "/imageHolder.jpg"}
                    alt="Preview"
                    className="w-24 h-24 rounded-full object-cover border-4 border-[#ff4d1c]/20 group-hover:border-[#ff4d1c]/50 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                     <span className="text-[10px] text-white font-black uppercase">Upload</span>
                  </div>
               </div>
               <div className="flex-1 space-y-2">
                  <h4 className="text-white font-bold">Profile Identity</h4>
                  <p className="text-stone-500 text-sm">Upload a professional headshot for maximum trust.</p>
                  <input 
                    type="file" 
                    onChange={imageHandler} 
                    className="text-stone-400 text-xs mt-2 file:bg-[#ff4d1c]/10 file:border-0 file:text-[#ff4d1c] file:px-4 file:py-2 file:rounded-xl file:font-black file:uppercase file:cursor-pointer hover:file:bg-[#ff4d1c]/20"
                    required
                  />
               </div>
            </div>

            {/* Payment Section (Conditional) */}
            {role === "Auctioneer" && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center gap-3 mb-6">
                   <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
                   <div className="flex flex-col">
                      <h3 className="text-white text-xl font-bold tracking-tight uppercase">Financial Verification</h3>
                      <p className="text-stone-500 text-[10px] uppercase font-bold tracking-[0.1em]">Required for sellers only</p>
                   </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2 md:col-span-2">
                     <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Preferred Banking Institution</label>
                     <select
                        value={bankName}
                        onChange={(e) => setBankName(e.target.value)}
                        className="w-full bg-stone-900 border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all appearance-none"
                      >
                        <option value="">Select Verified Bank</option>
                        <option value="Meezan Bank">Meezan Bank</option>
                        <option value="UBL">UBL</option>
                        <option value="HBL">HBL</option>
                        <option value="Allied Bank">Allied Bank</option>
                      </select>
                   </div>
                   <div className="space-y-2">
                     <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Account Identifier (IBAN)</label>
                     <input
                        type="text"
                        value={bankAccountNumber}
                        placeholder="PKXXXXXXXXXXXXXX"
                        onChange={(e) => setBankAccountNumber(e.target.value)}
                        className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700"
                      />
                   </div>
                   <div className="space-y-2">
                     <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Legal Account Name</label>
                     <input
                        type="text"
                        value={bankAccountName}
                        placeholder="As shown on CNIC/Bank"
                        onChange={(e) => setBankAccountName(e.target.value)}
                        className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700"
                      />
                   </div>
                   <div className="space-y-2">
                     <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Easypaisa Identifier</label>
                     <input
                        type="number"
                        value={easypaisaAccountNumber}
                        placeholder="Account Phone Number"
                        onChange={(e) => setEasypaisaAccountNumber(e.target.value)}
                        className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700"
                      />
                   </div>
                   <div className="space-y-2">
                     <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">PayPal Email Access (Optional)</label>
                     <input
                        type="email"
                        value={paypalEmail}
                        placeholder="International Payments"
                        onChange={(e) => setPaypalEmail(e.target.value)}
                        className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700"
                      />
                   </div>
                </div>
              </div>
            )}

            <div className="pt-6 space-y-6">
              <button
                className="w-full bg-[#ff4d1c] font-black hover:bg-[#e64619] transition-all duration-500 text-xl py-6 px-10 rounded-2xl text-white shadow-2xl shadow-[#ff4d1c]/30 hover:-translate-y-1 active:scale-95 flex items-center justify-center uppercase tracking-widest"
                type="submit"
                disabled={loading}
              >
                {loading ? "INITIALIZING..." : "EXECUTE REGISTRATION"}
              </button>
              
              <p className="text-center text-stone-500 font-medium">
                Established account detected?{" "}
                <button 
                  type="button"
                  onClick={() => navigateTo("/login")}
                  className="text-[#ff4d1c] hover:underline font-bold"
                >
                  Authorized Login
                </button>
              </p>
            </div>
            </form>
            </>
          )) : (
            <form className="flex flex-col gap-10 animate-fade-in" onSubmit={handleOTPVerify}>
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                   <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
                   <h3 className="text-white text-xl font-bold tracking-tight uppercase">Account Verification</h3>
                </div>
                <p className="text-stone-400">Please enter the 6-digit verification codes sent to your email and phone (WhatsApp) to activate your account.</p>
                <div className="space-y-6 mt-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Email Verification Code</label>
                    <input
                      type="text"
                      value={emailOTP}
                      placeholder="Enter 6-digit email OTP"
                      onChange={(e) => setEmailOTP(e.target.value)}
                      className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700 tracking-[0.5em] font-bold text-center"
                      maxLength={6}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Phone Verification Code</label>
                    <input
                      type="text"
                      value={phoneOTP}
                      placeholder="Enter 6-digit phone OTP"
                      onChange={(e) => setPhoneOTP(e.target.value)}
                      className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700 tracking-[0.5em] font-bold text-center"
                      maxLength={6}
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="pt-6">
                <button
                  className="w-full bg-[#ff4d1c] font-black hover:bg-[#e64619] transition-all duration-500 text-xl py-6 px-10 rounded-2xl text-white shadow-2xl shadow-[#ff4d1c]/30 hover:-translate-y-1 active:scale-95 flex items-center justify-center uppercase tracking-widest"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "VERIFYING..." : "CONFIRM & LOGIN"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
};

export default SignUp;
