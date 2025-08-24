
const TiltText = (props) => {
  return (
     <div id="tiltDiv" ref={props.abc} className="mt-30 ">
          <h1 className="text-white text-[4.2vw] font-[fz1] leading-[4vw]">
            i am
            <span className="text-black/100"> React JS</span>™
          </h1>
          <h1 className="text-white  text-[7vw] font-[fz4] leading-[7vw] font-extrabold">
            DEVELOPER
          </h1>
          <h2 className="text-white text-[5vw] font-[fz1] leading-[4vw]">
            To Hire
          </h2>
        </div>
  )
}

export default TiltText