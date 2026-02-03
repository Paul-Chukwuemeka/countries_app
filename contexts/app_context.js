"use client";
import { createContext, useEffect, useMemo, useState } from "react";

export const AppContext = createContext({});

const Provider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [countries, setCountries] = useState(null);
  const [filter, setFilter] = useState(null);
  const [search, setSearch] = useState(null);

  useEffect(() => {
    async function getCountries(params) {
      const res = await fetch("/data.json");
      const data = await res.json();
      setCountries(data);
    }
    getCountries();
  }, []);

  const filtered = useMemo(() => {
    if (!countries) return null;
    if (!filter) return countries;

    return countries.filter(
      (c) => c.region.toLowerCase() == filter.toLowerCase(),
    );
  }, [countries, filter]);

  const searched = useMemo(() => {
    if (!filtered) return null;
    if (!search) return null;
    return filtered.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, filtered]);

  return (
    <AppContext.Provider
      value={{
        darkMode,
        setDarkMode,
        search,
        filtered,
        searched,
        setSearch,
        filter,
        setFilter,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default Provider;
