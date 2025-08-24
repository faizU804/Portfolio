import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";



const P2Repeater = () => {

gsap.registerPlugin(ScrollTrigger)

useGSAP(function(){
  gsap.from(".rotateTextPAGE5" , {
    transform : "rotateX(80deg)",
    opacity:0,
    duration:2,
    stagger:1,
    scrollTrigger :{
        trigger: ".rotateTextPAGE5",
        marker:true,
        start: "top 50%",
        end: "top -380%",
        scrub: true,
    }
  })
})

  return (
    <div id="section22" className="bg-white text-center p-20 text-black">
      <div className=" rotateTextPAGE5">
        <h1 className=" text-[35vw] mt-60  text-black font-[fz3] uppercase leading-[35vw]">
          HELPING
        </h1>
      </div>
      <div className=" rotateTextPAGE5">
        <h1 className="text-[35vw]  text-black font-[fz3] uppercase leading-[35vw]">
          MY 
        </h1>
      </div>
      <div className="rotateTextPAGE5 ">
        <h1 className="text-[35vw]  text-black font-[fz3] uppercase leading-[35vw]">
         CLIENTS
        </h1>
      </div>
      <div className="rotateTextPAGE5 ">
        <h1 className="text-[35vw]  text-black font-[fz3] uppercase leading-[35vw]">
          TO ACHIEVE
        </h1>
      </div>
      <div className="rotateTextPAGE5 ">
        <h1 className="text-[35vw]  text-black font-[fz3] uppercase leading-[35vw]">
          THEIR
        </h1>
      </div>
      <div className=" rotateTextPAGE5">
        <h1 className="text-[35vw]  text-black font-[fz3] uppercase leading-[35vw]">
          DREAMS !
        </h1>
      </div>
     
    </div>
  );
}

export default P2Repeater