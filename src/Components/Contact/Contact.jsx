import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { MdAlternateEmail } from "react-icons/md";
import app from "../../App.module.css";
import con from "./contact.module.css";
import { useState, useEffect, useRef } from "react";
import { IoLogoWhatsapp } from "react-icons/io5";

export default function Contact() {
  const [value, setValue] = useState("");
  const [click, setClick] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    window.open(
      "https://chat.whatsapp.com/Cb05P6OsxwR6AwAgBVBgWC?s=sh&p=a&ilr=0",
      "_blank"
    );
  }

  return (
    <div className="h-full flex items-center justify-center py-10 bg-gradient-to-b from-[#104c915f]" id="contact">
      <div className="w-full max-w-sm rounded-xl border border-white/10 bg-black backdrop-blur-xl p-6 shadow-2xl">
        <h1 className="text-2xl font-bold text-white text-center">
          Join Our Community
        </h1>

        <p className="mt-1 text-center text-sm text-gray-400">
          Fill in your details to receive the WhatsApp community invite.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              className="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-500 active:scale-[0.98]"
          >
            Join WhatsApp Community
          </button>
        </form>
      </div>
    </div>
  );
}
