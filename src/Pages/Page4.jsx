import React from 'react'

const Page4 = () => {
  return (
    <div className="h-screen relative p-4 bg-white">
      <div className="bg-black h-full overflow-hidden w-full rounded-[50px]">
        <video
          className="object-cover z-10 h-full w-full "
          preload="auto"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/src/assets/3Dmoon.mp4" type="video/mp4" />
        </video>
        <h1 className="font-[fz3] absolute pl-5 bottom-20 text-white text-[25vw] uppercase">
          Tech
        </h1>
        {/* <h3>
          INTUITIVE APPROACH | FUTURE-FOCUSED STRATEGY | UNCOMPROMISING
          DISCIPLINE
        </h3>
        <p className="text-white font-mono text-sm absolute bottom-0 z-10">
          Anyone can create. Some have the talent to design. But who can capture
          and translate
        </p>
        <p>your vision into a lasting legacy?</p>
        <p>
          True design is more than aesthetics; web design is a complete
          extension of your brand - a seamless blend of visual identity, your
          story and messaging, your goals and strategy working together to
          create a powerful digital experience. It’s not a separate piece -
        </p>
        <p>it’s your brand in action.</p> */}
      </div>
    </div>
  );
}

export default Page4