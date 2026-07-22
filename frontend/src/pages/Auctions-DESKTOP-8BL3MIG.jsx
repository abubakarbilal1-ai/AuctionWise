import Card from "@/custom-components/Card";
import Spinner from "@/custom-components/Spinner";
import React from "react";
import { useSelector } from "react-redux";

const Auctions = () => {
  const { allAuctions, loading } = useSelector((state) => state.auction);
  const liveAuctions = allAuctions.filter((auction) => new Date(auction.endTime) > new Date());
  const expiredAuctions = allAuctions.filter((auction) => new Date(auction.endTime) <= new Date());
  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <article className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen bg-[#0a0a0c]">
          <section className="mb-20">
            <div className="flex items-center gap-4 mb-8">
               <div className="h-[3px] w-12 bg-[#ff4d1c] rounded-full"></div>
               <h1 className="text-white text-3xl font-black tracking-tighter uppercase sm:text-5xl md:text-6xl">
                  Asset <span className="text-[#ff4d1c]">Gallery</span>
               </h1>
            </div>
            <div className="flex flex-wrap gap-8 justify-start">
              {liveAuctions.map((element) => (
                <Card
                  title={element.title}
                  startTime={element.startTime}
                  endTime={element.endTime}
                  imgSrc={element.images && element.images.length > 0 ? element.images[0].url : element.image?.url}
                  startingBid={element.startingBid}
                  id={element._id}
                  key={element._id}
                />
              ))}
            </div>
            
            {expiredAuctions.length > 0 && (
              <div className="mt-20">
                <div className="flex items-center gap-4 mb-8">
                   <div className="h-[3px] w-12 bg-stone-600 rounded-full"></div>
                   <h2 className="text-stone-400 text-2xl font-black tracking-tighter uppercase sm:text-4xl md:text-5xl">
                      Expired <span className="text-stone-600">Auctions</span>
                   </h2>
                </div>
                <div className="flex flex-wrap gap-8 justify-start opacity-70 grayscale-[30%]">
                  {expiredAuctions.map((element) => (
                    <Card
                      title={element.title}
                      startTime={element.startTime}
                      endTime={element.endTime}
                      imgSrc={element.images && element.images.length > 0 ? element.images[0].url : element.image?.url}
                      startingBid={element.startingBid}
                      id={element._id}
                      key={element._id}
                    />
                  ))}
                </div>
              </div>
            )}

            {allAuctions.length === 0 && (
                <div className="w-full py-32 text-center bg-white/[0.02] rounded-[3rem] border border-dashed border-white/10">
                    <p className="text-stone-500 text-xl font-medium">The gallery is currently empty.</p>
                </div>
            )}
          </section>
        </article>
      )}
    </>
  );
};

export default Auctions;
