
import app from "../../App.module.css";
import Typewriter from "typewriter-effect";
import about from "./about.module.css";
import AOS from "aos";
import "aos/dist/aos.css";

export default function About() {
  return (
    <div
      className="bg-gradient-to-b from-[#104c91] to-[#104c915f] relative w-[100%] mx-auto flex flex-col pt-20 p-3 py-5 gap-10"
      id="about"
    >
      <h1
        className={`${app.lato} text-4xl font-semibold text-center underline text-white`}
      >
        What we do
      </h1>
      <div className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between w-[85%] mx-auto">
        <div
          className={`text-lg w-[100%] p-2 py-4 md:py-6 md:p-4 font-medium items-center flex flex-col justify-around rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg ${about.shadow} `}
        >
          <div className="flex flex-col gap-5 md:gap-10 ml-2 md:ml-5">
            <p className="text-[15px] md:text-lg text-left text-white">
              At our tuition center, we believe that true learning comes from understanding, not memorizing. Instead of simply helping students complete their homework, we focus on building strong conceptual knowledge so they can solve problems independently. We encourage every student to ask questions, clear their doubts without hesitation, and develop the confidence, critical thinking, and problem-solving skills needed to succeed both academically and in life.
            </p>
            <div
              className={` ${app.roboto} flex gap-2 items-center text-center justify-center`}
            >
              <span className="text-[12px] md:text-[20px] text-black bg-white w-fit h-fit px-2 py-0 md:py-1 md:px-1 ">
                <Typewriter
                  options={{
                    loop: true,
                    strings: ["Dream Big. Study Smart", "Learn • Grow • Succeed", "Where Every Student Matters"],
                    autoStart: true,
                  }}
                />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div >
  );
}
