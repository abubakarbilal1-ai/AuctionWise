import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsersDetail, toggleUserBan } from "@/store/slices/superAdminSlice";
import Spinner from "@/custom-components/Spinner";
import { Search } from "lucide-react";

const UserManagement = () => {
  const dispatch = useDispatch();
  const { allUsers, loading } = useSelector((state) => state.superAdmin);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  useEffect(() => {
    dispatch(getAllUsersDetail());
  }, [dispatch]);

  const filtered = (allUsers || []).filter((u) => {
    const matchSearch = u.userName?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "All" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const handleBanToggle = (userId) => {
    dispatch(toggleUserBan(userId));
  };

  return (
    <div className="space-y-6">
      {/* Search + Filter */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-black/20 border border-white/5 rounded-xl pl-10 pr-4 py-3 text-white text-sm focus:outline-none focus:border-[#ff4d1c]/30 transition-all placeholder:text-stone-600"
          />
        </div>
        {["All", "Bidder", "Auctioneer"].map((role) => (
          <button
            key={role}
            onClick={() => setRoleFilter(role)}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs border transition-all ${roleFilter === role ? "bg-[#ff4d1c] border-[#ff4d1c] text-white" : "bg-white/5 border-white/5 text-stone-400 hover:text-white"}`}
          >
            {role}
          </button>
        ))}
      </div>

      <p className="text-stone-600 text-xs font-medium">{filtered.length} user{filtered.length !== 1 ? "s" : ""} found</p>

      {loading ? (
        <Spinner />
      ) : filtered.length === 0 ? (
        <div className="py-16 text-center text-stone-600 font-medium">No users found.</div>
      ) : (
        <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
          {filtered.map((u) => (
            <div
              key={u._id}
              className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-2xl border transition-all ${u.isBanned ? "bg-red-500/5 border-red-500/20" : "bg-white/[0.02] border-white/5"}`}
            >
              {/* Avatar */}
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-stone-800 flex-shrink-0 border border-white/5">
                {u.profileImage?.url ? (
                  <img src={u.profileImage.url} alt={u.userName} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-500 font-black text-sm">
                    {u.userName?.[0]?.toUpperCase() || "?"}
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-white font-bold text-sm truncate">{u.userName}</p>
                  <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider border ${u.role === "Auctioneer" ? "bg-blue-500/10 border-blue-500/20 text-blue-400" : "bg-white/5 border-white/5 text-stone-500"}`}>
                    {u.role}
                  </span>
                  {u.isBanned && (
                    <span className="px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider border bg-red-500/10 border-red-500/20 text-red-400">Banned</span>
                  )}
                </div>
                <p className="text-stone-500 text-xs truncate">{u.email}</p>
              </div>

              {/* Stats */}
              <div className="flex gap-4 text-center flex-shrink-0">
                <div>
                  <p className="text-white font-black text-sm">{u.auctionsWon || 0}</p>
                  <p className="text-stone-600 text-[10px] uppercase tracking-wider">Won</p>
                </div>
                <div>
                  <p className="text-[#ff4d1c] font-black text-sm">Rs.{(u.unpaidCommission || 0).toLocaleString()}</p>
                  <p className="text-stone-600 text-[10px] uppercase tracking-wider">Unpaid</p>
                </div>
              </div>

              {/* Ban Toggle */}
              <button
                onClick={() => handleBanToggle(u._id)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl font-bold text-xs border transition-all ${u.isBanned ? "bg-green-500/10 border-green-500/20 text-green-400 hover:bg-green-500/20" : "bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20"}`}
              >
                {u.isBanned ? "Unban" : "Ban"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserManagement;
