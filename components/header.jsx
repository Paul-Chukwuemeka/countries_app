import React from "react";
import { useContext } from "react";
import { AppContext } from "@/contexts/app_context";

const Sun = () => {
  return (
    <div>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </svg>
      Light Mode
    </div>
  );
};

const Moon = () => {
  return (
    <div>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
      </svg>
      <span>Dark Mode</span>
    </div>
  );
};

const Header = () => {
  const { setDarkMode, darkMode } = useContext(AppContext);
  return (
    <div className="flex w-full p-5 sticky top-0 bg-inherit justify-between shadow-lg">
      <h1 className="text-xl font-semibold">Where in the world?</h1>

      <button className="
      *:flex *:items-center *:gap-2 cursor-pointer border-none outline-none text-lg font-semibold
      " onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? <Sun /> : <Moon />}
      </button>
    </div>
  );
};

export default Header;
