import { createAuction } from "@/store/slices/auctionSlice";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CreateAuction = () => {
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [startingBid, setStartingBid] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const auctionCategories = [
    "Electronics",
    "Furniture",
    "Art & Antiques",
    "Jewelry & Watches",
    "Automobiles",
    "Real Estate",
    "Collectibles",
    "Fashion & Accessories",
    "Sports Memorabilia",
    "Books & Manuscripts",
  ];

  const imageHandler = (e) => {
    const files = Array.from(e.target.files);
    
    files.forEach((file) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        setImages((prev) => [...prev, file]);
        setImagePreviews((prev) => [...prev, reader.result]);
      };
    });
  };

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auction);

  const handleCreateAuction = (e) => {
    e.preventDefault();
    const formData = new FormData();
    images.forEach((img) => formData.append("images", img));
    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("condition", condition);
    formData.append("startingBid", startingBid);
    formData.append("startTime", startTime);
    formData.append("endTime", endTime);
    dispatch(createAuction(formData));
  };

  const { isAuthenticated, user } = useSelector((state) => state.user);
  const navigateTo = useNavigate();
  useEffect(() => {
    if (!isAuthenticated || user.role !== "Auctioneer") {
      navigateTo("/");
    }
  }, [isAuthenticated]);

  return (
    <article className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen bg-[#0a0a0c] pb-20">
      <div className="flex items-center gap-4 mb-10">
         <div className="h-[3px] w-12 bg-[#ff4d1c] rounded-full"></div>
         <h1 className="text-white text-3xl font-black tracking-tighter uppercase sm:text-5xl md:text-6xl">
            Asset <span className="text-[#ff4d1c]">Listing</span>
         </h1>
      </div>

      <div className="bg-[#141417]/80 backdrop-blur-3xl mx-auto w-full max-w-[1000px] p-8 sm:p-12 flex flex-col gap-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-64 h-64 bg-[#ff4d1c]/10 rounded-full blur-[100px]"></div>
        
        <form
          className="flex flex-col gap-10 w-full"
          onSubmit={handleCreateAuction}
        >
          <div className="space-y-8">
            <div className="flex items-center gap-3">
               <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
               <h3 className="text-white text-xl font-bold uppercase tracking-tight">Technical Specifications</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Asset Title</label>
                <input
                  type="text"
                  value={title}
                  placeholder="Listing Name"
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Category Domain</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-stone-900 border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all appearance-none cursor-pointer"
                  required
                >
                  <option value="" className="bg-[#141417]">Select Protocol</option>
                  {auctionCategories.map((element) => (
                    <option key={element} value={element} className="bg-[#141417]">
                      {element}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Asset physical state</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="w-full bg-stone-900 border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all appearance-none cursor-pointer"
                  required
                >
                  <option value="" className="bg-[#141417]">Condition State</option>
                  <option value="New" className="bg-[#141417]">Pristine / New</option>
                  <option value="Used" className="bg-[#141417]">Authenticated / Used</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Opening Valuation (Rs)</label>
                <input
                  type="number"
                  value={startingBid}
                  placeholder="Initial Bid Amount"
                  onChange={(e) => setStartingBid(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Comprehensive Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detail Asset Origin, Condition, and Provenance..."
                className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all placeholder:text-stone-700 resize-none"
                rows={6}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Window Activation</label>
                <input
                  type="datetime-local"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all [color-scheme:dark]"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Window Closure</label>
                <input
                  type="datetime-local"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#ff4d1c]/50 transition-all [color-scheme:dark]"
                  required
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                 <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
                 <h3 className="text-white text-xl font-bold uppercase tracking-tight">Visual Identity</h3>
              </div>
              
              <div className="flex items-center justify-center w-full">
                <label
                  htmlFor="dropzone-file"
                  className="flex flex-col items-center justify-center w-full h-80 border-2 border-white/5 border-dashed rounded-[2.5rem] cursor-pointer bg-white/[0.02] hover:bg-white/[0.04] hover:border-[#ff4d1c]/20 transition-all relative group overflow-hidden"
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center space-y-4 px-6 z-10">
                    {imagePreviews.length > 0 ? (
                      <div className="flex flex-wrap gap-4 justify-center">
                        {imagePreviews.map((preview, index) => (
                          <div key={index} className="relative group">
                             <img src={preview} alt={`preview ${index}`} className="w-24 h-24 object-cover rounded-2xl shadow-xl border-2 border-white/10 group-hover:scale-105 transition-transform duration-500"/>
                          </div>
                        ))}
                        <div className="flex items-center justify-center w-24 h-24 border-2 border-white/5 border-dashed rounded-2xl cursor-pointer bg-white/[0.02] hover:bg-white/[0.04] transition-all" onClick={() => document.getElementById("dropzone-file").click()}>
                           <span className="text-2xl text-stone-500">+</span>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="p-6 bg-[#ff4d1c]/5 rounded-full mb-2">
                           <svg
                              className="w-10 h-10 text-[#ff4d1c] opacity-60"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 20 16"
                            >
                              <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                              />
                            </svg>
                        </div>
                        <div className="space-y-1">
                           <p className="text-white font-bold tracking-tight">Inject Asset Media</p>
                           <p className="text-stone-500 text-xs font-medium uppercase tracking-[0.1em]">SVG, PNG, JPG or GIF • Max 10MB</p>
                        </div>
                      </>
                    )}
                  </div>
                  <input id="dropzone-file" type="file" multiple className="hidden" onChange={imageHandler} required={imagePreviews.length === 0}/>
                </label>
              </div>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-[#ff4d1c] font-black hover:bg-[#e64619] transition-all duration-500 text-xl py-6 px-10 rounded-[2rem] text-white shadow-2xl shadow-[#ff4d1c]/30 hover:-translate-y-1 active:scale-95 flex items-center justify-center uppercase tracking-[0.3em]"
          >
            {loading ? "INITIALIZING LISTING..." : "COMMIT ASSET TO GRID"}
          </button>
        </form>
      </div>
    </article>
  );
};

export default CreateAuction;
