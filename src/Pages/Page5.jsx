import React from "react";

const Page5 = () => {
  return (
    <div id="main" className="h-screen bg-white bg-cover p-4">
        <div id="bgimg" className="bg-black w-full h-full rounded-4xl">
             <h3 className="text-start text-[5vw] text-white font-[fz4] absolute pt-20 right-15">[MODERN]</h3>
             <div className="flex justify-between mt-80 p-5 text-white">
                  <div className="flex flex-col gap-2 rounded-full bg-gray-600">
                       <div className="text-center mt-6 ">
                        <h5 className="font-bold font-[fz1] p-2">DESIGN FOR KNOW | BUILD FORFUTURE</h5>
                        </div>
                      <div className="text-center p-2 text-sm">
                        <p>The digital world moves fast - your brand should move even faster.
                          <br /> True innovation isn’t about keeping up; it’s about setting the pace.
                        <br /> Design that feels effortless yet wields powerful influence</p>
                      <button className="border-white inline-block text-center mt-4 px-[65px] py-[5px] rounded-xl border-2 text-white bg-black font-mono">THE WORQ</button>
                        </div>
                  </div>
                  <div className="">
                      <img src="/src/assets/m2.avif" alt="" />
                  </div>
             </div>
        </div>
    </div>
  );
};

export default Page5;
