"use client";
import { useParams } from "next/navigation";
import React, { useEffect, useMemo } from "react";
import Header from "@/components/header";
import { useContext } from "react";
import { AppContext } from "@/contexts/app_context";

const Page = () => {
  const { darkMode, filtered } = useContext(AppContext);
  const { id } = useParams();

  const name = decodeURIComponent(id);

  const data = useMemo(() => {
    if (!filtered) return;
    filtered.filter((item) => item.name == name);
  }, [filtered, name]);

  console.log(data);

  return (
    <div
      className={`w-full h-fit flex flex-col min-h-dvh ${darkMode ? "text-white bg-[#202c37]" : "text-gray-950 bg-gray-50"}`}
    >
      <Header />

      {
        data && "rtyuiohc"
      }
    </div>
  );
};

export default Page;
