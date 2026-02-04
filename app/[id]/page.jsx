"use client";
import { useParams } from "next/navigation";
import React, { useEffect, useMemo } from "react";
import Header from "@/components/header";
import { useContext } from "react";
import { AppContext } from "@/contexts/app_context";
import Link from "next/link";
import Image from "next/image";

function Back() {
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
      <path d="M6 8L2 12L6 16" />
      <path d="M2 12H22" />
    </svg>
  );
}

const Page = () => {
  const { darkMode, filtered } = useContext(AppContext);
  const { id } = useParams();

  const name = decodeURIComponent(id);

  const data = useMemo(() => {
    if (!filtered) return;
    return filtered.find((item) => item.name == name);
  }, [filtered, name]);

  console.log(data);

  return (
    <div
      className={`w-full h-fit gap-5 flex flex-col items-center min-h-dvh ${darkMode ? "text-white bg-[#202c37]" : "text-gray-950 bg-gray-50"}`}
    >
      <Header />
      <div className="flex flex-col gap-5 p-5 w-full items-center">
        <Link
          href={"/"}
          className="flex w-25 self-start shadow-[0px_0px_2px] h-10 bg-inherit rounded-md items-center gap-2 justify-center"
        >
          <Back /> Back
        </Link>
        {data && (
          <div className="w-full gap-20 max-lg:gap-10 max-lg:flex-col  flex  items-center max-w-400 p-5 h-fit">
            <Image
              src={data.flags.svg}
              width={400}
              height={400}
              alt={data.name}
              className="h-full shadow-xl max-lg:w-full w-1/2"
            />
            <div className="flex w-full gap-5  flex-col">
              <h1 className="text-4xl font-bold">{data.name}</h1>
              <div className="flex text-lg justify-between [&_span]:font-bold gap-4 items-start ">
                <div className="flex flex-col gap-3">
                  {data.nativeName && (
                    <p>
                      <span>Native Name</span>: {data.nativeName}
                    </p>
                  )}
                  <p>
                    <span>Population</span>: {data.population.toLocaleString()}
                  </p>
                  <p>
                    <span>Region</span>: {data.region}
                  </p>
                  {data.subRegion && (
                    <p>
                      <span>Sub Region</span>: {data.subRegion}
                    </p>
                  )}
                  {data.capital && (
                    <p>
                      <span>Capital</span>: {data.capital}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-3">
                  <p>
                    <span>Top Level Domain</span>: {data.topLevelDomain[0]}
                  </p>
                  {data.currencies && (
                    <p>
                      <span>Currencies</span>: {data.currencies[0].name}
                    </p>
                  )}
                  <p>
                    <span>Languages</span>: {"   "}
                    {data.languages.map((l, i) => (
                      <span className="font-normal" key={i}>
                        {l.name}
                        {i < data.languages.length - 1 && ", "}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              {data.borders && (
                <p className="flex gap-2 items-center">
                  <span className="shrink-0 font-bold">Border Countries:</span>
                  <li className="list-none flex flex-wrap  gap-3 items-center ">
                    {data.borders.map((b, i) => {
                      const found = filtered.find(
                        (c) => c.alpha3Code == b,
                      ).name;
                      return (
                        <Link
                          href={`/${found}`}
                          className={` ${darkMode ? "bg-[#2b3945]" : "bg-white"}h-10 rounded-lg shrink-0 font-semibold p-2 flex items-center shadow-md`}
                          key={i}
                        >
                          {found}
                        </Link>
                      );
                    })}
                  </li>
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
