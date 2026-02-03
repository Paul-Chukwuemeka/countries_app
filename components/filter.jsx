import React, { useState } from "react";

function ChevDown() {
  return (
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
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
function ChevUp() {
  return (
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
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

const Filter = ({ darkMode, setFilter, filter }) => {
  const [active, setActive] = useState(false);

  const options = ["Africa", "America", "Asia", "Europe", "Oceania"];
  return (
    <div
      className={`relative shadow-lg ${darkMode ? "bg-[#2b3945] " : "bg-white"}  font-medium cursor-pointer  flex items-center  w-40 h-10 rounded-md `}
    >
      <p
        className="flex h-full items-center justify-between w-full px-3"
        onClick={() => setActive(!active)}
      >
        {filter ? filter : " Filter "}
        {active ? <ChevUp /> : <ChevDown />}
      </p>
      {active && (
        <div className="w-full h-fit top-11 rounded-lg shadow-lg absolute py-5 bg-white flex flex-col gap-3">
          {options.map((o, i) => (
            <button
              key={i}
              className="cursor-pointer p-2 hover:bg-gray-200"
              onClick={() => {
                setFilter(o);
                setActive(false);
              }}
            >
              {o}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Filter;
