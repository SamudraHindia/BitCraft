import { useState } from "react";
import { LuOrbit } from "react-icons/lu";
import { FiMenu, FiX } from "react-icons/fi";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full flex justify-center pt-6 fixed backdrop-blur-lg shadow-sm z-10">
      <div className="w-full px-6">
        <div className="flex items-center justify-between px-8 py-5">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <LuOrbit className="w-12 h-12" />
            <span className="text-xl font-semibold">BITCRAFT</span>
          </div>

          {/* HAMBURGER + MENU */}
          <div className="relative flex items-center">

            <button onClick={() => setOpen(!open)}>
              {open ? (
                <FiX className="w-8 h-8" />
              ) : (
                <FiMenu className="w-8 h-8" />
              )}
            </button>

            {/* LEFT MENU */}
            <div
              className={`absolute right-full mr-6 flex gap-6 transition-all duration-300
                ${open ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6 pointer-events-none"}`}
            >
              <MenuItem text="Home" />
              <MenuItem text="Projects" />
            </div>

            {/* RIGHT MENU */}
            <div
              className={`absolute left-full ml-6 flex gap-6 transition-all duration-300
                ${open ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6 pointer-events-none"}`}
            >
              <MenuItem text="About" />
              <MenuItem text="Contact" />
            </div>

          </div>

          {/* CTA */}
          <button className="text-xl px-5 py-2 rounded-full border hover:bg-black hover:text-white">
            LET'S TALK
          </button>

        </div>
      </div>
    </nav>
  );
}

function MenuItem({ text }) {
  return (
    <span className="text-lg font-medium cursor-pointer hover:opacity-70 whitespace-nowrap">
      {text}
    </span>
  );
}
