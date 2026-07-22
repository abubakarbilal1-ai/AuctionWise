import { login, forgotPassword, resetPassword } from "@/store/slices/userSlice";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { KeyRound, Mail, ArrowLeft, CheckCircle2, ShieldAlert } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Forgot Password State
  const [isForgotPasswordMode, setIsForgotPasswordMode] = useState(false);
  const [forgotStep, setForgotStep] = useState(1); // 1: Send OTP, 2: Verify & Reset
  const [resetEmail, setResetEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { loading, isAuthenticated } = useSelector((state) => state.user);

  const navigateTo = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();
    if (!resetEmail) return;
    setIsSubmitting(true);
    try {
      await dispatch(forgotPassword(resetEmail));
      setForgotStep(2);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!otp || !newPassword || !confirmPassword) return;
    setIsSubmitting(true);
    try {
      await dispatch(
        resetPassword({
          email: resetEmail,
          otp,
          newPassword,
          confirmPassword,
        })
      );
      // Auto pre-fill login fields with updated credentials
      setEmail(resetEmail);
      setPassword(newPassword);
      setIsForgotPasswordMode(false);
      setForgotStep(1);
      setOtp("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      navigateTo("/");
    }
  }, [dispatch, isAuthenticated, loading]);

  return (
    <>
      <section className="w-full ml-0 m-0 h-fit px-5 pt-24 lg:pl-[360px] flex flex-col min-h-screen py-10 items-center justify-center bg-[#0a0a0c]">
        <div className="bg-[#141417]/80 backdrop-blur-3xl mx-auto w-full max-w-[500px] p-8 sm:p-10 flex flex-col gap-7 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden transition-all duration-500">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#ff4d1c]/10 rounded-full blur-3xl"></div>

          {!isForgotPasswordMode ? (
            /* STANDARD LOGIN VIEW */
            <>
              <div className="text-center space-y-2">
                <h1 className="text-white text-4xl font-black tracking-tighter sm:text-5xl">
                  Welcome <span className="text-[#ff4d1c]">Back</span>
                </h1>
                <p className="text-stone-500 font-medium tracking-wide">
                  Sign in to your AuctionWise account
                </p>
              </div>

              <form onSubmit={handleLogin} className="flex flex-col gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    placeholder="eg. alex@gmail.com"
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 focus:bg-white/[0.05] transition-all duration-300 placeholder:text-stone-700"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center ml-1">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setResetEmail(email);
                        setIsForgotPasswordMode(true);
                        setForgotStep(1);
                      }}
                      className="text-xs text-[#ff4d1c] hover:underline font-bold transition-all"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <input
                    type="password"
                    value={password}
                    placeholder="Enter your password"
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 focus:bg-white/[0.05] transition-all duration-300 placeholder:text-stone-700"
                    required
                  />
                </div>

                <button
                  className="mt-2 w-full bg-[#ff4d1c] font-black hover:bg-[#e64619] transition-all duration-500 text-xl py-5 px-6 rounded-2xl text-white shadow-xl shadow-[#ff4d1c]/20 hover:-translate-y-1 active:scale-95 flex items-center justify-center"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "AUTHENTICATING..." : "SIGN IN"}
                </button>

                <div className="space-y-3 pt-2 text-center">
                  <p className="text-stone-500 font-medium">
                    Don't have an account?{" "}
                    <button
                      type="button"
                      onClick={() => navigateTo("/sign-up")}
                      className="text-[#ff4d1c] hover:underline font-bold"
                    >
                      Create Account
                    </button>
                  </p>

                  <div className="border-t border-white/5 pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        setResetEmail(email);
                        setIsForgotPasswordMode(true);
                        setForgotStep(1);
                      }}
                      className="text-xs text-stone-500 hover:text-[#ff4d1c] transition-colors font-medium"
                    >
                      Forgot your password? Reset here
                    </button>
                  </div>
                </div>
              </form>
            </>
          ) : (
            /* FORGOT / RESET PASSWORD VIEW */
            <>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setIsForgotPasswordMode(false)}
                  className="flex items-center gap-1.5 text-xs font-bold text-stone-400 hover:text-white transition-colors bg-white/5 px-3 py-1.5 rounded-xl border border-white/5"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Sign In
                </button>
                <span className="text-[10px] font-bold tracking-widest text-[#ff4d1c] bg-[#ff4d1c]/10 border border-[#ff4d1c]/20 px-2.5 py-1 rounded-full uppercase">
                  Step {forgotStep} of 2
                </span>
              </div>

              <div className="text-center space-y-2">
                <h1 className="text-white text-3xl font-black tracking-tighter sm:text-4xl">
                  Reset <span className="text-[#ff4d1c]">Password</span>
                </h1>
                <p className="text-stone-500 font-medium text-sm tracking-wide">
                  {forgotStep === 1
                    ? "Enter your email address to receive an OTP code"
                    : `Enter the OTP sent to ${resetEmail} and set your new password`}
                </p>
              </div>

              {forgotStep === 1 ? (
                /* STEP 1: REQUEST OTP */
                <form onSubmit={handleSendOTP} className="flex flex-col gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">
                      Registered Email Address
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        value={resetEmail}
                        placeholder="eg. alex@gmail.com"
                        onChange={(e) => setResetEmail(e.target.value)}
                        className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 pl-12 text-white focus:outline-none focus:border-[#ff4d1c]/50 focus:bg-white/[0.05] transition-all duration-300 placeholder:text-stone-700"
                        required
                      />
                      <Mail className="w-5 h-5 text-stone-500 absolute left-4 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 w-full bg-[#ff4d1c] font-black hover:bg-[#e64619] transition-all duration-500 text-lg py-4 px-6 rounded-2xl text-white shadow-xl shadow-[#ff4d1c]/20 hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? "SENDING OTP..." : "SEND OTP CODE"}
                  </button>
                </form>
              ) : (
                /* STEP 2: VERIFY OTP & NEW PASSWORD */
                <form onSubmit={handleResetPassword} className="flex flex-col gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">
                      Enter 6-Digit OTP
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={otp}
                        placeholder="Enter 6-digit OTP code"
                        onChange={(e) => setOtp(e.target.value)}
                        maxLength={6}
                        className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-3.5 pl-12 text-white font-mono tracking-widest focus:outline-none focus:border-[#ff4d1c]/50 focus:bg-white/[0.05] transition-all duration-300 placeholder:text-stone-700"
                        required
                      />
                      <KeyRound className="w-5 h-5 text-stone-500 absolute left-4 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">
                      New Password
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      placeholder="Enter new password (min. 8 chars)"
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-3.5 text-white focus:outline-none focus:border-[#ff4d1c]/50 focus:bg-white/[0.05] transition-all duration-300 placeholder:text-stone-700"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      placeholder="Re-enter new password"
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-3.5 text-white focus:outline-none focus:border-[#ff4d1c]/50 focus:bg-white/[0.05] transition-all duration-300 placeholder:text-stone-700"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-3 w-full bg-[#ff4d1c] font-black hover:bg-[#e64619] transition-all duration-500 text-lg py-4 px-6 rounded-2xl text-white shadow-xl shadow-[#ff4d1c]/20 hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? "RESETTING..." : "RESET & SAVE PASSWORD"}
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default Login;
