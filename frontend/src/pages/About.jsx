import React from "react";

const About = () => {
  const values = [
    {
      id: 1,
      title: "Integrity",
      description:
        "We prioritize honesty and transparency in all our dealings, ensuring a fair and ethical auction experience for everyone.",
    },
    {
      id: 2,
      title: "Innovation",
      description:
        "We continually enhance our platform with cutting-edge technology and features to provide users with a seamless and efficient auction process.",
    },
    {
      id: 3,
      title: "Community",
      description:
        "We foster a vibrant community of buyers and sellers who share a passion for finding and offering exceptional items.",
    },
    {
      id: 4,
      title: "Customer Focus",
      description:
        "We are committed to providing exceptional customer support and resources to help users navigate the auction process with ease.",
    },
  ];

  return (
    <>
      <section className="w-full ml-0 m-0 h-fit px-5 pt-28 lg:pl-[360px] flex flex-col min-h-screen py-10 bg-[#0a0a0c] pb-20">
        <div className="max-w-6xl space-y-16">
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-4">
               <div className="h-[3px] w-12 bg-[#ff4d1c] rounded-full"></div>
               <h1 className="text-white text-4xl font-black tracking-tighter uppercase sm:text-6xl md:text-7xl">
                  Our <span className="text-[#ff4d1c]">Legacy</span>
               </h1>
            </div>
            <p className="text-2xl text-stone-400 font-medium leading-relaxed max-w-4xl">
              Welcome to <span className="text-white font-bold">AuctionWise</span>, the ultimate destination for high-stakes online auctions. 
              Founded in 2024, we’ve built an elite platform where transparency meets thrill, offering a secure environment for 
              discerning collectors and ambitious sellers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#141417] p-10 rounded-[3rem] border border-white/5 space-y-6 shadow-2xl">
              <h3 className="text-[#ff4d1c] text-2xl font-black uppercase tracking-tight">
                Our Mission
              </h3>
              <p className="text-lg text-stone-400 leading-relaxed font-medium">
                We are on a mission to redefine the premium auction landscape. By blending cutting-edge 
                technology with uncompromising security, we empower our community to discover unique assets 
                and engage in a seamless bidding experience.
              </p>
            </div>

            <div className="bg-[#141417] p-10 rounded-[3rem] border border-white/5 space-y-6 shadow-2xl">
              <h3 className="text-[#ff4d1c] text-2xl font-black uppercase tracking-tight">
                Our Story
              </h3>
              <p className="text-lg text-stone-400 leading-relaxed font-medium">
                Founded by <span className="text-white font-bold">Bilal</span>, AuctionWise emerged from a vision to 
                connect people with luxury assets. Our team is dedicated to maintaining an unparalleled standard of 
                excellence, ensuring every transaction is as prestigious as the items on offer.
              </p>
            </div>
          </div>

          <div className="space-y-10">
            <div className="flex items-center gap-3">
               <div className="h-6 w-1 bg-[#ff4d1c] rounded-full"></div>
               <h3 className="text-white text-3xl font-black uppercase tracking-tight">Core Values</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((element) => (
                <div key={element.id} className="bg-white/[0.02] p-8 rounded-[2rem] border border-white/5 hover:bg-white/[0.04] transition-all group">
                   <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 bg-[#ff4d1c]/10 text-[#ff4d1c] rounded-xl flex items-center justify-center font-black">
                         0{element.id}
                      </div>
                      <h4 className="text-white text-xl font-bold group-hover:text-[#ff4d1c] transition-colors">{element.title}</h4>
                   </div>
                   <p className="text-stone-500 font-medium leading-relaxed">{element.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-10">
            <div className="bg-gradient-to-r from-[#ff4d1c] to-[#ff8c00] p-1 rounded-[2.5rem]">
               <div className="bg-[#0a0a0c] rounded-[2.3rem] p-10 sm:p-16 text-center space-y-6">
                  <h3 className="text-white text-3xl sm:text-5xl font-black tracking-tighter">Ready to join the elite?</h3>
                  <p className="text-stone-400 text-lg sm:text-xl font-medium max-w-2xl mx-auto">
                    Whether you're looking to acquire or liquidate, AuctionWise is your partner in excellence.
                  </p>
                  <div className="pt-6">
                    <p className="text-[#ff4d1c] text-lg font-black uppercase tracking-widest">
                       Thank you for choosing AuctionWise.
                    </p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
