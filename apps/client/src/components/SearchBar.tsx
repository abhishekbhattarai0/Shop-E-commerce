import { Search } from "lucide-react";
import React from "react";

const SearchBar = () => {
  return (
    <div className=" hidden  sm:flex items-center shadow-md ring-gray-200 gap-2 rounded-md ring  px-2 py-1">
      <Search className="   h-4 w-4 text-gray-500" />
      <input
        type="text"
        id="search"
        placeholder="Search..."
        className="text-sm outline-0"
        //   onChange={()}
      />
    </div>
  );
};

export default SearchBar;
