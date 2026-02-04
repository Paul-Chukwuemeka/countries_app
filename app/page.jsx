"use client";
import { useContext } from "react";
import { AppContext } from "@/contexts/app_context";
import Header from "@/components/header";
import Image from "next/image";
import Filter from "@/components/filter";
import Link from "next/link";

const Card = ({ item, darkMode }) => {
  console.log(item);
  return (
    <Link
      className={`${darkMode ? "bg-[#2b3945]" : "bg-white"} shadow-md w-70 min-h-80`}
      href={`/${item.name}`}
    >
      <Image
        src={item.flags.svg}
        width={200}
        height={200}
        alt={item.name}
        className="w-70 h-45 outline-2 outline-inherit"
      />
      <div className="p-3 text-sm">
        <h1 className="text-lg font-medium my-1">{item.name}</h1>
        <p>Population: {(item.population).toLocaleString()}</p>
        <p>Region: {item.region}</p>
        <p>Capital: {item.capital}</p>
      </div>
    </Link>
  );
};

export default function Home() {
  const { darkMode, filtered, setFilter, filter, setSearch, searched, search } =
    useContext(AppContext);
  return (
    <div
      className={`w-full h-fit flex flex-col min-h-dvh ${darkMode ? "text-white bg-[#202c37]" : "text-gray-950 bg-gray-50"}`}
    >
      <Header />
      <main className="p-8 flex flex-col flex-1 gap-8">
        <div className="flex justify-between items-center">
          <input
            type="text"
            placeholder="Search...."
            className={` ${darkMode ? "bg-[#2b3945] " : " bg-white"} shadow-lg font-medium p-3 outline-none  w-80 h-10 rounded-md `}
            onInput={(e) => setSearch(e.target.value)}
          />
          <Filter
            darkMode={darkMode}
            setFilter={setFilter}
            filter={filter}
          ></Filter>
        </div>
        <div className="flex flex-wrap gap-3 items-start  justify-center w-full flex-1">
          {filtered &&
            !searched &&
            filtered.map((f, i) => {
              return <Card key={i} item={f} darkMode={darkMode} />;
            })}
          {searched &&
            searched.map((f, i) => {
              return <Card key={i} darkMode={darkMode} item={f} />;
            })}

          {search && searched.length == 0 && (
            <p className="font-semibold text-2xl">No countries by this name</p>
          )}
        </div>
      </main>
    </div>
  );
}
