import {
  clearAllSuperAdminSliceErrors,
  getAllPaymentProofs,
  getAllUsers,
  getMonthlyRevenue,
} from "@/store/slices/superAdminSlice";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AuctionItemDelete from "./sub-components/AuctionItemDelete";
import BiddersAuctioneersGraph from "./sub-components/BiddersAuctioneersGraph";
import PaymentGraph from "./sub-components/PaymentGraph";
import PaymentProofs from "./sub-components/PaymentProofs";
import UserManagement from "./sub-components/UserManagement";
import Spinner from "@/custom-components/Spinner";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.superAdmin);
  const { user, isAuthenticated } = useSelector((state) => state.user);
  const navigateTo = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (user.role !== "Super Admin" || !isAuthenticated) {
      navigateTo("/");
    }
  }, [isAuthenticated]);

  useEffect(() => {
    dispatch(getMonthlyRevenue());
    dispatch(getAllUsers());
    dispatch(getAllPaymentProofs());
    dispatch(clearAllSuperAdminSliceErrors());
  }, []);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "transactions", label: "Transactions" },
    { id: "users", label: "User Management" },
    { id: "auctions", label: "Auction Control" },
  ];

  return (
    <>
      {loading && <Spinner />}
      <div className="w-full ml-0 m-0 min-h-screen px-5 pt-28 lg:pl-[360px] flex flex-col bg-[#0a0a0c]">
        <div className="max-w-7xl mx-auto w-full space-y-8 pb-20 animate-fade-in">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-[#ff4d1c] text-5xl md:text-8xl font-black tracking-tighter uppercase italic">
              Command Center
            </h1>
            <p className="text-stone-500 font-bold uppercase tracking-[0.3em] text-xs ml-2">
              Platform Equilibrium & Financial Intelligence
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 flex-wrap border-b border-white/5 pb-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-bold text-sm tracking-wide border-b-2 transition-all ${
                  activeTab === tab.id
                    ? "border-[#ff4d1c] text-[#ff4d1c]"
                    : "border-transparent text-stone-500 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab: Overview */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
              <div className="bg-[#141417]/40 backdrop-blur-3xl p-8 rounded-[3rem] border border-white/5 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-tight">Revenue Trajectory</h3>
                </div>
                <div className="bg-black/20 p-6 rounded-3xl border border-white/5">
                  <PaymentGraph />
                </div>
              </div>
              <div className="bg-[#141417]/40 backdrop-blur-3xl p-8 rounded-[3rem] border border-white/5 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-tight">User Demographics</h3>
                </div>
                <div className="bg-black/20 p-6 rounded-3xl border border-white/5">
                  <BiddersAuctioneersGraph />
                </div>
              </div>
            </div>
          )}

          {/* Tab: Transactions */}
          {activeTab === "transactions" && (
            <div className="relative z-50 bg-[#141417]/60 backdrop-blur-3xl p-10 rounded-[4rem] border border-white/5 space-y-8">
              <div className="flex items-center gap-3">
                <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Transaction Oversight</h3>
              </div>
              <PaymentProofs />
            </div>
          )}

          {/* Tab: User Management */}
          {activeTab === "users" && (
            <div className="bg-[#141417]/60 backdrop-blur-3xl p-10 rounded-[4rem] border border-white/5 space-y-8">
              <div className="flex items-center gap-3">
                <div className="h-6 w-1 bg-blue-500 rounded-full"></div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">User Management</h3>
              </div>
              <UserManagement />
            </div>
          )}

          {/* Tab: Auction Control */}
          {activeTab === "auctions" && (
            <div className="relative z-10 bg-[#141417]/40 backdrop-blur-3xl p-10 rounded-[3.5rem] border border-white/5 space-y-8">
              <div className="flex items-center gap-3">
                <div className="h-6 w-1 bg-red-600 rounded-full"></div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Auction Sanitization</h3>
              </div>
              <AuctionItemDelete />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
