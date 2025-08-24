import React from 'react'

const Page6 = () => {
  return (
    <div id="main1" className="h-screen bg-white bg-cover p-4">
        <div id="bgimg1" className="bg-black w-full h-full rounded-4xl">
             <h3 className="text-start ml-20  text-[5vw] font-extrabold text-white font-[fz4]">[MINIMAL]</h3>
             <div className="flex justify-between mt-10 p-5 text-white">
                  <div className="flex flex-col  text-center items-center ">
                       <div className="text-center mt-6 ">
                        <h5 className="font-bold font-[fz1]  p-2">DESIGN FOR KNOW | BUILD FORFUTURE</h5>
                        </div>
                      <div className="text-center p-2 text-sm">
                        <p>The digital world moves fast - your brand should move even faster.
                          <br /> True innovation isn’t about keeping up; it’s about setting the pace.
                        <br /> Design that feels effortless yet wields powerful influence</p>
                      <button className="border-white inline-block text-center mt-4 px-[65px] py-[5px] rounded-xl border-2 text-white bg-black font-mono">THE WORQ</button>
                        </div>
                  </div>
                  <div className="">
                      <img src="/src/assets/A2.avif" alt="" />
                  </div>
             </div>
        </div>
    </div>
  );
}

export default Page6