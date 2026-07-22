import Spinner from "@/custom-components/Spinner";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateProfile, changePassword } from "@/store/slices/userSlice";
import { toast } from "react-toastify";

const UserProfile = () => {
  const { user, isAuthenticated, loading } = useSelector((state) => state.user);
  const navigateTo = useNavigate();
  const dispatch = useDispatch();

  const [isEditingIdentity, setIsEditingIdentity] = useState(false);
  const [isEditingPayment, setIsEditingPayment] = useState(false);

  // Identity State
  const [userName, setUserName] = useState(user.userName || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [address, setAddress] = useState(user.address || "");
  const [profileImage, setProfileImage] = useState(null);
  const [profileImagePreview, setProfileImagePreview] = useState(user.profileImage?.url || "");

  // Payment State
  const [bankName, setBankName] = useState(user.paymentMethods?.bankTransfer?.bankName || "");
  const [bankAccountNumber, setBankAccountNumber] = useState(user.paymentMethods?.bankTransfer?.bankAccountNumber || "");
  const [bankAccountName, setBankAccountName] = useState(user.paymentMethods?.bankTransfer?.bankAccountName || "");
  const [easypaisaAccountNumber, setEasypaisaAccountNumber] = useState(user.paymentMethods?.easypaisa?.easypaisaAccountNumber || "");
  const [paypalEmail, setPaypalEmail] = useState(user.paymentMethods?.paypal?.paypalEmail || "");

  // Password State
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigateTo("/");
    }
  }, [isAuthenticated]);

  const handleIdentityUpdate = () => {
    const formData = new FormData();
    formData.append("userName", userName);
    formData.append("phone", phone);
    formData.append("address", address);
    if (profileImage) formData.append("profileImage", profileImage);
    dispatch(updateProfile(formData));
    setIsEditingIdentity(false);
  };

  const handlePaymentUpdate = () => {
    const formData = new FormData();
    formData.append("bankName", bankName);
    formData.append("bankAccountNumber", bankAccountNumber);
    formData.append("bankAccountName", bankAccountName);
    formData.append("easypaisaAccountNumber", easypaisaAccountNumber);
    formData.append("paypalEmail", paypalEmail);
    // Include identity fields too to satisfy backend validation if necessary, 
    // though our new controller handles partial body. 
    // To be safe and simple, let's just send what we have.
    formData.append("userName", userName);
    formData.append("phone", phone);
    formData.append("address", address);
    
    dispatch(updateProfile(formData));
    setIsEditingPayment(false);
  };

  const imageHandler = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setProfileImagePreview(reader.result);
      setProfileImage(file);
    };
  };

  const handlePasswordUpdate = async () => {
    setIsChangingPassword(true);
    const success = await dispatch(changePassword({ currentPassword, newPassword, confirmNewPassword }));
    setIsChangingPassword(false);
    if (success) {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    }
  };

  return (
    <>
      <section className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen py-10 bg-[#0a0a0c]">
        {loading ? (
          <Spinner />
        ) : (
          <div className="max-w-6xl mx-auto w-full space-y-10 animate-fade-in pb-20">
            {/* Header Section */}
            <div className="bg-[#141417]/80 backdrop-blur-3xl p-10 rounded-[3rem] border border-white/5 shadow-2xl flex flex-col md:flex-row items-center gap-10 relative overflow-hidden">
               <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#ff4d1c]/10 rounded-full blur-[80px]"></div>
              <div className="relative group">
                <img
                  src={profileImagePreview || "/imageHolder.jpg"}
                  alt="Profile"
                  className="w-48 h-48 rounded-[2.5rem] object-cover shadow-2xl border-4 border-white/5 group-hover:scale-105 transition-transform duration-500"
                />
                {isEditingIdentity && (
                   <label className="absolute inset-0 bg-black/60 rounded-[2.5rem] flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white font-black text-xs uppercase tracking-widest">Change</span>
                      <input type="file" className="hidden" onChange={imageHandler} />
                   </label>
                )}
                {!isEditingIdentity && <div className="absolute -bottom-3 -right-3 bg-green-500 w-8 h-8 rounded-full border-4 border-[#141417] shadow-xl"></div>}
              </div>
              <div className="text-center md:text-left space-y-4 flex-1">
                <div className="space-y-1">
                   {isEditingIdentity ? (
                      <input 
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-3xl font-black text-white w-full focus:outline-none focus:border-[#ff4d1c]"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                      />
                   ) : (
                      <h2 className="text-5xl font-black text-white tracking-tighter">
                        {user.userName}
                      </h2>
                   )}
                   <p className="text-stone-500 font-bold uppercase tracking-[0.2em] text-xs">Access Level: {user.role}</p>
                </div>
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                   <div className="px-4 py-1.5 rounded-xl bg-[#ff4d1c]/10 text-[#ff4d1c] text-xs font-black uppercase tracking-wider border border-[#ff4d1c]/20">
                      Standard Protocol
                   </div>
                   <div className="px-4 py-1.5 rounded-xl bg-white/5 text-stone-400 text-xs font-black uppercase tracking-wider border border-white/10">
                      Active Since {user.createdAt?.substring(0, 4)}
                   </div>
                </div>
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Personal Details */}
              <div className="bg-[#141417]/60 backdrop-blur-xl p-10 rounded-[3rem] border border-white/5 space-y-8 relative">
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
                      <h3 className="text-xl font-bold text-white uppercase tracking-tight">Identity Vault</h3>
                   </div>
                   <button 
                      onClick={() => isEditingIdentity ? handleIdentityUpdate() : setIsEditingIdentity(true)}
                      className="px-6 py-2 rounded-xl bg-[#ff4d1c] text-white font-black text-xs uppercase tracking-widest hover:bg-[#e64619] transition-all shadow-lg shadow-[#ff4d1c]/20"
                   >
                    {isEditingIdentity ? "Save Vault" : "Unlock to Edit"}
                   </button>
                </div>
                
                <div className="grid grid-cols-1 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">Email (Immutable)</label>
                      <div className="w-full bg-white/[0.01] p-5 rounded-2xl border border-white/5 text-stone-500 font-medium tracking-wide">
                        {user.email}
                      </div>
                    </div>

                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">Phone Identifier</label>
                       {isEditingIdentity ? (
                          <input 
                            className="w-full bg-white/[0.05] p-5 rounded-2xl border border-[#ff4d1c]/30 text-white font-medium tracking-wide focus:outline-none"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                          />
                       ) : (
                          <div className="w-full bg-white/[0.02] p-5 rounded-2xl border border-white/5 text-stone-300 font-medium tracking-wide">
                            {user.phone}
                          </div>
                       )}
                    </div>

                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">Primary Residence</label>
                       {isEditingIdentity ? (
                          <input 
                            className="w-full bg-white/[0.05] p-5 rounded-2xl border border-[#ff4d1c]/30 text-white font-medium tracking-wide focus:outline-none"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                          />
                       ) : (
                          <div className="w-full bg-white/[0.02] p-5 rounded-2xl border border-white/5 text-stone-300 font-medium tracking-wide">
                            {user.address}
                          </div>
                       )}
                    </div>
                </div>
              </div>

              {/* Payment Details */}
              {user.role === "Auctioneer" && (
                <div className="bg-[#141417]/60 backdrop-blur-xl p-10 rounded-[3rem] border border-white/5 space-y-8 relative">
                  <div className="flex items-center justify-between">
                     <div className="flex items-center gap-3">
                        <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
                        <h3 className="text-xl font-bold text-white uppercase tracking-tight">Financial Matrix</h3>
                     </div>
                     <button 
                        onClick={() => isEditingPayment ? handlePaymentUpdate() : setIsEditingPayment(true)}
                        className="px-6 py-2 rounded-xl bg-white/5 text-white font-black text-xs uppercase tracking-widest hover:bg-white/10 border border-white/10 transition-all"
                     >
                      {isEditingPayment ? "Commit Changes" : "Modify Matrix"}
                     </button>
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                     {[
                        { label: "Bank Name", value: bankName, setter: setBankName },
                        { label: "IBAN / Account #", value: bankAccountNumber, setter: setBankAccountNumber },
                        { label: "Account Holder", value: bankAccountName, setter: setBankAccountName },
                        { label: "Easypaisa #", value: easypaisaAccountNumber, setter: setEasypaisaAccountNumber },
                        { label: "PayPal Email", value: paypalEmail, setter: setPaypalEmail },
                     ].map((field) => (
                        <div key={field.label} className="space-y-2">
                          <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">
                            {field.label}
                          </label>
                          {isEditingPayment ? (
                             <input 
                                className="w-full bg-white/[0.05] p-4 rounded-xl border border-white/10 text-white text-sm focus:outline-none focus:border-[#ff4d1c]"
                                value={field.value}
                                onChange={(e) => field.setter(e.target.value)}
                             />
                          ) : (
                             <div className="w-full bg-white/[0.02] p-4 rounded-xl border border-white/5 text-stone-400 text-sm truncate">
                                {field.value || "Not Configured"}
                             </div>
                          )}
                        </div>
                     ))}
                  </div>
                </div>
              )}

              {/* Change Password */}
              <div className="bg-[#141417]/60 backdrop-blur-xl p-10 rounded-[3rem] border border-white/5 space-y-8 relative">
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <div className="h-6 w-1 bg-pink-500 rounded-full"></div>
                      <h3 className="text-xl font-bold text-white uppercase tracking-tight">Security Center</h3>
                   </div>
                   <button 
                      onClick={handlePasswordUpdate}
                      disabled={isChangingPassword}
                      className="px-6 py-2 rounded-xl bg-pink-500 text-white font-black text-xs uppercase tracking-widest hover:bg-pink-600 transition-all shadow-lg shadow-pink-500/20 disabled:opacity-50"
                   >
                    {isChangingPassword ? "Updating..." : "Update Password"}
                   </button>
                </div>
                
                <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">Current Password</label>
                       <input 
                         type="password"
                         className="w-full bg-white/[0.05] p-4 rounded-xl border border-white/10 text-white text-sm focus:outline-none focus:border-pink-500/50"
                         value={currentPassword}
                         onChange={(e) => setCurrentPassword(e.target.value)}
                         placeholder="••••••••"
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">New Password</label>
                       <input 
                         type="password"
                         className="w-full bg-white/[0.05] p-4 rounded-xl border border-white/10 text-white text-sm focus:outline-none focus:border-pink-500/50"
                         value={newPassword}
                         onChange={(e) => setNewPassword(e.target.value)}
                         placeholder="••••••••"
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-stone-600 uppercase tracking-[0.2em] ml-1">Confirm New Password</label>
                       <input 
                         type="password"
                         className="w-full bg-white/[0.05] p-4 rounded-xl border border-white/10 text-white text-sm focus:outline-none focus:border-pink-500/50"
                         value={confirmNewPassword}
                         onChange={(e) => setConfirmNewPassword(e.target.value)}
                         placeholder="••••••••"
                       />
                    </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default UserProfile;
