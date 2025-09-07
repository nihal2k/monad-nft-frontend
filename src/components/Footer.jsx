import React from "react";
import { FaTwitter, FaGithub, FaDiscord } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full py-6 mt-12 text-center">
      <p className="mb-3 text-sm text-gray-400">
        Built For Monad by{" 0x_Nihal "}
        <span className="text-cyan-400 drop-shadow-[0_0_6px_#00E5FF]">
          
        </span>
      </p>

      <div className="flex justify-center gap-6">
        {/* Twitter */}
        <a
          href="https://x.com/0x_Nihal"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-pink-400 transition text-2xl drop-shadow-[0_0_8px_#00E5FF]"
        >
          <FaTwitter />
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/nihal2k"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-pink-400 transition text-2xl drop-shadow-[0_0_8px_#00E5FF]"
        >
          <FaGithub />
        </a>

        {/* Discord */}
        <a
          href="https://discord.com/users/755803870810079292"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-pink-400 transition text-2xl drop-shadow-[0_0_8px_#00E5FF]"
        >
          <FaDiscord />
        </a>
      </div>
    </footer>
  );
}