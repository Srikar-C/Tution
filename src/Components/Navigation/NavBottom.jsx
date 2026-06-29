import p1 from "../../assets/myphotos/profile1.png";
import app from "../../App.module.css";
import nav from "./Nav.module.css";
import resume from "../../assets/Resume.pdf";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import Photo from "./Photo";

export default function NavBottom() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="z-[90] mt-[15vh] md:mt-[20vh] h-[65vh] md:h-[60vh] w-[100%] md:w-[90%] mx-auto flex flex-col px-10 gap-10">
      <h1
        className={`${app.lato} text-4xl font-semibold text-center underline text-black`}
      >
        What we are
      </h1>
      <div className="flex flex-col-reverse md:flex-row justify-around gap-10">
        <div
          className={`${app.lato} w-[100%] z-[85] md:w-[50%] break-words text-justify self-center text-[14px] md:text-2xl`}
          data-aos="fade-right"
        >
          With over 20 years of teaching excellence, we have been committed to shaping young minds through quality education, personalized guidance, and strong academic foundations. Our students have consistently achieved outstanding results and grown into confident, successful individuals. Many of our former students continue to express their gratitude and respect for the knowledge, discipline, and values they gained under our mentorship. Join us to learn, grow, and build a brighter future.
        </div>
        <div
          className="z-[85] flex flex-col gap-4 md:gap-10 items-center justify-evenly"
          data-aos="fade-left"
        >
          <div className={` `}>
            <Photo className={` rounded-full w-[200px] md:w-[300px] h-[200px] md:h-[300px] opacity-80 border-4 border-white p-3`} />
            {/* <img
              src=""
              alt="image"
              className={` rounded-full w-[200px] md:w-[300px] h-[200px] md:h-[300px] opacity-80 border-4 border-white p-3`}
            /> */}
          </div>
        </div>
      </div>
    </div>
  );
}
