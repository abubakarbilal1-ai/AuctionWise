import CardTwo from "@/custom-components/CardTwo";
import Spinner from "@/custom-components/Spinner";
import { getMyAuctionItems } from "@/store/slices/auctionSlice";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const ViewMyAuctions = () => {
  const { myAuctions, loading } = useSelector((state) => state.auction);
  const { user, isAuthenticated } = useSelector((state) => state.user);

  const dispatch = useDispatch();
  const navigateTo = useNavigate();

  useEffect(() => {
    if (!isAuthenticated || user.role !== "Auctioneer") {
      navigateTo("/");
    }
    dispatch(getMyAuctionItems());
  }, [dispatch, isAuthenticated]);

  return (
    <>
      <div className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen bg-[#0a0a0c]">
        <div className="flex items-center gap-4 mb-10">
           <div className="h-[3px] w-12 bg-[#ff4d1c] rounded-full"></div>
           <h1 className="text-white text-3xl font-black tracking-tighter uppercase sm:text-5xl md:text-6xl">
              My <span className="text-[#ff4d1c]">Portfolio</span>
           </h1>
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <div className="pb-20">
            {myAuctions.length > 0 ? (
              <div className="flex flex-wrap gap-8 justify-start">
                {myAuctions.map((element) => (
                  <CardTwo
                    title={element.title}
                    startingBid={element.startingBid}
                    endTime={element.endTime}
                    startTime={element.startTime}
                    imgSrc={element.images && element.images.length > 0 ? element.images[0].url : element.image?.url}
                    id={element._id}
                    key={element._id}
                  />
                ))}
              </div>
            ) : (
              <div className="w-full py-32 text-center bg-white/[0.02] rounded-[3rem] border border-dashed border-white/10">
                 <p className="text-stone-500 text-xl font-medium">You have not initiated any listings yet.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default ViewMyAuctions;
