import React from "react";
import {
  FaUser,
  FaGavel,
  FaEnvelope,
  FaDollarSign,
  FaFileInvoice,
  FaRedo,
} from "react-icons/fa";

const HowItWorks = () => {
  const steps = [
    {
      icon: <FaUser />,
      title: "User Registration",
      description:
        "Users must register or log in to perform operations such as posting auctions, bidding on items, accessing the dashboard, and sending payment proof.",
    },
    {
      icon: <FaGavel />,
      title: "Role Selection",
      description:
        'Users can register as either a "Bidder" or "Auctioneer." Bidders can bid on items, while Auctioneers can post items.',
    },
    {
      icon: <FaEnvelope />,
      title: "Winning Bid Notification",
      description:
        "After winning an item, the highest bidder will receive an email with the Auctioneer's payment method information, including bank transfer, Easypaisa, and PayPal.",
    },
    {
      icon: <FaDollarSign />,
      title: "Commission Payment",
      description:
        "If the Bidder pays, the Auctioneer must pay 5% of that payment to the platform. Failure to pay results in being unable to post new items, and a legal notice will be sent.",
    },
    {
      icon: <FaFileInvoice />,
      title: "Proof of Payment",
      description:
        "The platform receives payment proof as a screenshot and the total amount sent. Once approved by the Administrator, the unpaid commission of the Auctioneer will be adjusted accordingly.",
    },
    {
      icon: <FaRedo />,
      title: "Reposting Items",
      description:
        "If the Bidder does not pay, the Auctioneer can republish the item without any additional cost.",
    },
  ];

  return (
    <>
      <section className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen py-10 bg-[#0a0a0c] pb-20 items-center">
        <div className="max-w-6xl w-full">
           <div className="flex flex-col items-center text-center space-y-6 mb-20">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-stone-500 text-[10px] font-black uppercase tracking-[0.3em]">
                 Operational Protocol
              </div>
              <h1 className="text-white text-4xl font-black tracking-tighter uppercase sm:text-6xl md:text-7xl max-w-4xl">
                 Discover How <span className="text-[#ff4d1c]">AuctionWise</span> Operates
              </h1>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {steps.map((element, index) => (
               <div
                 key={index}
                 className="bg-[#141417] rounded-[3rem] p-10 flex flex-col gap-6 group hover:border-[#ff4d1c]/30 border border-white/5 transition-all duration-500 shadow-2xl relative overflow-hidden"
               >
                 <div className="absolute -top-10 -right-10 text-[10rem] font-black text-white/[0.02] pointer-events-none">
                    0{index + 1}
                 </div>
                 
                 <div className="bg-[#ff4d1c]/10 text-[#ff4d1c] p-5 text-2xl rounded-2xl w-fit group-hover:scale-110 transition-all duration-500 border border-[#ff4d1c]/20">
                   {element.icon}
                 </div>
                 
                 <div className="space-y-3">
                    <h3 className="text-white text-2xl font-black tracking-tight group-hover:text-[#ff4d1c] transition-colors">
                      {element.title}
                    </h3>
                    <p className="text-stone-400 text-lg font-medium leading-relaxed">
                      {element.description}
                    </p>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;
