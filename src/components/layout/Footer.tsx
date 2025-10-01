import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#232526] to-[#414345] text-[#b2f0ff] py-4 text-center text-sm mt-8 border-t border-[#222]">
      <span>
	© {new Date().getFullYear()} Diska Esfandiary. Created with <span className="text-[#00f0ff]">★</span>
      </span>
    </footer>
  );
};

export default Footer;
