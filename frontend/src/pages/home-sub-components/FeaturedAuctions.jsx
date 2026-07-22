import Card from "@/custom-components/Card";
import React from "react";
import { useSelector } from "react-redux";

const FeaturedAuctions = () => {
  const { allAuctions, loading } = useSelector((state) => state.auction);
  return (
    <>
      <section className="my-16">
        <div className="flex items-center gap-4 mb-10">
          <div className="h-[3px] w-12 bg-[#ff4d1c] rounded-full"></div>
          <h3 className="text-white text-2xl font-extrabold tracking-tight uppercase">
            Featured Auctions
          </h3>
        </div>
        <div className="flex flex-wrap gap-8">
          {allAuctions.slice(0, 8).map((element) => {
            return (
              <Card
                title={element.title}
                imgSrc={element.images && element.images.length > 0 ? element.images[0].url : element.image?.url}
                startTime={element.startTime}
                endTime={element.endTime}
                startingBid={element.startingBid}
                id={element._id}
                key={element._id}
              />
            );
          })}
        </div>
      </section>
    </>
  );
};

export default FeaturedAuctions;
