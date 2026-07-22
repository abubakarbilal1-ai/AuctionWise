import React, { useState } from "react";
import { RiAuctionFill } from "react-icons/ri";
import { MdLeaderboard, MdDashboard } from "react-icons/md";
import { SiGooglesearchconsole } from "react-icons/si";
import { BsFillInfoSquareFill } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdCloseCircleOutline, IoIosCreate } from "react-icons/io";
import { FaUserCircle, FaHeart, FaHistory } from "react-icons/fa";
import { FaFileInvoiceDollar } from "react-icons/fa6";
import { FaEye } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/slices/userSlice";
import { Link } from "react-router-dom";

const SideDrawer = () => {
  const [show, setShow] = useState(false);
  const { isAuthenticated, user } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    setShow(false);
  };

  const closeDrawer = () => setShow(false);

  return (
    <>
      <div
        onClick={() => setShow(!show)}
        className="fixed right-5 top-5 bg-[#ff4d1c] text-white text-3xl p-2 rounded-xl hover:bg-[#e64619] lg:hidden z-[100] shadow-lg shadow-[#ff4d1c]/20"
      >
        <GiHamburgerMenu />
      </div>
      <div
        className={`w-[100%] sm:w-[320px] bg-[#0a0a0c]/80 backdrop-blur-3xl h-full fixed top-0 ${
          show ? "left-0" : "left-[-100%]"
        } transition-all duration-500 p-6 flex flex-col justify-between lg:left-0 border-r border-white/5 z-[101] overflow-y-auto`}
      >
        <div className="relative">
          <Link to={"/"} onClick={closeDrawer} className="flex items-center gap-3 mb-12 group">
            <div className="bg-gradient-to-br from-[#ff4d1c] to-[#ff8c00] p-2.5 rounded-2xl rotate-6 group-hover:rotate-0 transition-all duration-500 shadow-lg shadow-[#ff4d1c]/20">
              <RiAuctionFill className="text-white text-2xl" />
            </div>
            <h4 className="text-3xl font-extrabold tracking-tighter text-white">
              Auction<span className="text-[#ff4d1c]">Wise</span>
            </h4>
          </Link>

          <ul className="flex flex-col gap-2">
            {[
              { to: "/auctions", icon: <RiAuctionFill />, label: "Auctions" },
              { to: "/leaderboard", icon: <MdLeaderboard />, label: "Leaderboard" },
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={closeDrawer}
                  className="flex text-[17px] font-semibold gap-4 items-center px-5 py-3.5 rounded-2xl text-stone-400 hover:text-white hover:bg-white/5 transition-all duration-300"
                >
                  <span className="text-xl opacity-70">{item.icon}</span> {item.label}
                </Link>
              </li>
            ))}

            {/* Bidder Specific Routes */}
            {isAuthenticated && user && user.role === "Bidder" && (
              <>
                <li className="mt-2 text-[11px] font-bold text-stone-500 uppercase tracking-[2px] ml-5 mb-2">My Auctions</li>
                <li>
                  <Link
                    to="/my-bids"
                    onClick={closeDrawer}
                    className="flex text-[17px] font-semibold gap-4 items-center px-5 py-3.5 rounded-2xl text-stone-400 hover:text-white hover:bg-white/5 transition-all duration-300"
                  >
                    <FaHistory className="text-xl opacity-70" /> Bid History
                  </Link>
                </li>
                <li>
                  <Link
                    to="/watchlist"
                    onClick={closeDrawer}
                    className="flex text-[17px] font-semibold gap-4 items-center px-5 py-3.5 rounded-2xl text-stone-400 hover:text-white hover:bg-white/5 transition-all duration-300"
                  >
                    <FaHeart className="text-xl opacity-70 text-pink-500/80" /> Watchlist
                  </Link>
                </li>
              </>
            )}

            {/* Auctioneer Specific Routes */}
            {isAuthenticated && user && user.role === "Auctioneer" && (
              <>
                <li className="mt-2 text-[11px] font-bold text-stone-500 uppercase tracking-[2px] ml-5 mb-2">Management</li>
                <li>
                  <Link
                    to={"/unpaid-commission"}
                    onClick={closeDrawer}
                    className="flex text-[17px] font-semibold gap-4 items-center px-5 py-3.5 rounded-2xl text-stone-400 hover:text-white hover:bg-white/5 transition-all duration-300"
                  >
                    <FaFileInvoiceDollar className="text-xl opacity-70" /> Unpaid Commission
                    {user.unpaidCommission > 0 && (
                      <span className="w-2.5 h-2.5 bg-[#ff4d1c] rounded-full animate-ping"></span>
                    )}
                  </Link>
                </li>
                <li>
                  <Link
                    to={"/submit-commission"}
                    onClick={closeDrawer}
                    className="flex text-[17px] font-semibold gap-4 items-center px-5 py-3.5 rounded-2xl text-stone-400 hover:text-white hover:bg-white/5 transition-all duration-300"
                  >
                    <FaFileInvoiceDollar className="text-xl opacity-70" /> Submit
                    Commission
                  </Link>
                </li>
                <li>
                  <Link
                    to={"/create-auction"}
                    onClick={closeDrawer}
                    className="flex text-[17px] font-semibold gap-4 items-center px-5 py-3.5 rounded-2xl text-stone-400 hover:text-white hover:bg-white/5 transition-all duration-300"
                  >
                    <IoIosCreate className="text-xl opacity-70" /> Create Auction
                  </Link>
                </li>
                <li>
                  <Link
                    to={"/view-my-auctions"}
                    onClick={closeDrawer}
                    className="flex text-[17px] font-semibold gap-4 items-center px-5 py-3.5 rounded-2xl text-stone-400 hover:text-white hover:bg-white/5 transition-all duration-300"
                  >
                    <FaEye className="text-xl opacity-70" /> My Auctions
                  </Link>
                </li>
              </>
            )}

            {/* Super Admin Specific Routes */}
            {isAuthenticated && user && user.role === "Super Admin" && (
              <li>
                <Link
                  to={"/dashboard"}
                  onClick={closeDrawer}
                  className="flex text-[17px] font-semibold gap-4 items-center px-5 py-3.5 rounded-2xl text-stone-400 hover:text-white hover:bg-white/5 transition-all duration-300"
                >
                  <MdDashboard className="text-xl opacity-70" /> Dashboard
                </Link>
              </li>
            )}
          </ul>

          <ul className="flex flex-col gap-1 mt-6">
            {isAuthenticated && (
              <li>
                <Link
                  to={"/me"}
                  onClick={closeDrawer}
                  className="flex text-[16px] font-medium gap-4 items-center px-5 py-3 rounded-2xl text-stone-500 hover:text-white transition-all duration-300"
                >
                  <FaUserCircle className="text-xl opacity-50" /> Profile
                </Link>
              </li>
            )}
            <li>
              <Link
                to={"/how-it-works-info"}
                onClick={closeDrawer}
                className="flex text-[16px] font-medium gap-4 items-center px-5 py-3 rounded-2xl text-stone-500 hover:text-white transition-all duration-300"
              >
                <SiGooglesearchconsole className="text-xl opacity-50" /> Resources
              </Link>
            </li>
            <li>
              <Link
                to={"/about"}
                onClick={closeDrawer}
                className="flex text-[16px] font-medium gap-4 items-center px-5 py-3 rounded-2xl text-stone-500 hover:text-white transition-all duration-300"
              >
                <BsFillInfoSquareFill className="text-xl opacity-50" /> Platform
              </Link>
            </li>
          </ul>

          <div className="mt-8 pt-8 border-t border-white/5">
            {!isAuthenticated ? (
              <div className="flex flex-col gap-3">
                <Link
                  to={"/sign-up"}
                  onClick={closeDrawer}
                  className="w-full bg-[#ff4d1c] font-bold hover:bg-[#e64619] text-lg py-4 px-6 rounded-2xl text-white text-center transition-all duration-300 shadow-xl shadow-[#ff4d1c]/20"
                >
                  Create Account
                </Link>
                <Link
                  to={"/login"}
                  onClick={closeDrawer}
                  className="w-full text-white bg-white/5 border border-white/10 hover:border-[#ff4d1c]/50 font-bold text-lg py-4 px-6 rounded-2xl text-center transition-all duration-300"
                >
                  Sign In
                </Link>
              </div>
            ) : (
              <div onClick={handleLogout}>
                <button className="w-full bg-stone-100 font-bold hover:bg-white text-stone-900 text-lg py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 active:scale-95">
                   Logout
                </button>
              </div>
            )}
          </div>
          <IoMdCloseCircleOutline
            onClick={() => setShow(!show)}
            className="absolute top-0 right-0 text-3xl text-stone-600 hover:text-white transition-colors lg:hidden cursor-pointer"
          />
        </div>
      </div>
    </>
  );
};

export default SideDrawer;
