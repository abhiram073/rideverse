"use client";

import { FaInstagram, FaYoutube, FaFacebook } from "react-icons/fa";
import { SOCIAL_LINKS } from "@/data";

export default function SocialBar() {
  const IconMap: Record<string, React.ElementType> = {
    instagram: FaInstagram,
    youtube: FaYoutube,
    facebook: FaFacebook,
  };

  return (
    <div className="hidden xl:flex fixed right-8 top-1/2 -translate-y-1/2 flex-col items-center gap-8 z-40">
      {SOCIAL_LINKS.map((link, idx) => {
        const Icon = IconMap[link.icon];
        return (
          <a
            key={idx}
            href={link.href}
            className="text-white hover:text-[#F6B400] transition-colors duration-300 hover:scale-110 transform"
          >
            <Icon size={20} />
          </a>
        );
      })}
    </div>
  );
}
