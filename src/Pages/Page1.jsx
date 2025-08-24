import React, { useRef, useState } from "react";
// import TiltText from "../components/TiltText";
import Page1Bottom from "../components/Page1Bottom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import TiltText from "../components/TiltText";




const Page1 = () => {


  const tiltRef = useRef(null);
 const [valx, setValx] = useState(0)
 const [valy, setValy] = useState(0)


  const mouseMoving = (e) => {

    setValx((e.clientX - tiltRef.current.getBoundingClientRect().x - tiltRef.current.getBoundingClientRect().width/2)/70)
    setValy(-(e.clientY - tiltRef.current.getBoundingClientRect().y - tiltRef.current.getBoundingClientRect().height/2)/20)
    // tiltRef.current.style.transform = `rotateX(${valy}deg) rotateY(${valx}deg)`
    // console.log("e", tiltRef.current.getBoundingClientRect());
    // console.log("helo", e.clientX);
  };

  useGSAP(function(){
    gsap.to(tiltRef.current ,{
      transform: `rotateX(${valy}deg) rotateY(${valx}deg)`,
      duration:0.9,
      ease:"power4.out"

    })
  },[valx,valy])


  return (
    <div 
        id="page1"
        onMouseMove={(e) => {
        mouseMoving(e)
      }}
      className="bg-white relative h-screen px-2 py-2"
    >
      <div
        id="page1-in"
        className="h-full w-full relative rounded-[50px] shadow-xl shadow-gray-700 bg-cover p-15 bg-[url(https://static.wixstatic.com/media/f1c650_678c0ceab5194893872c60fa3be4bcdc~mv2.jpg/v1/fill/w_1859,h_911,fp_0.69_0.64,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ANZO.jpg)]"
      >
        <img
          className="h-12"
          src="https://static.wixstatic.com/media/f1c650_e7181873180d410ba6848efd4e8cc5ef~mv2.png/v1/fill/w_79,h_63,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/LOGO%20WHITE_edited.png"
          alt="Exclusive brand collateral set: business cards, letterheads, and packaging design."
        />
        {/*  */}
        <TiltText abc={tiltRef} />
        <Page1Bottom />
      </div>
    </div>
  );
};

export default Page1;
