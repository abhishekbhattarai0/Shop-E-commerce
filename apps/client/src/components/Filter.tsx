"use client"

import { log } from "console";
import { usePathname, useRouter, useSearchParams } from "next/navigation"

const Filter = () => {
    const searchParams = useSearchParams();
    const path = usePathname();
    const router = useRouter();

    const handleFilter =(value:string)=>{
        const params = new URLSearchParams(searchParams.toString());
        params.set("sort",value);
        console.log(path);
        console.log(params.toString());
        router.push(`${path}?${params}`,{scroll:false})
    }

    
  return (
    <div className="flex gap-2 items-center justify-end text-sm my-6 text-gray-500 " >
      <span>Sort by:</span>
      <select name="sort" id="sort"
      className="ring-1 ring-gray-200 rounded-md p-1 shadow-xl "
      onChange={(e)=>handleFilter(e.target.value)}
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="asc">Price: Low to High</option>
        <option value="desc">Price: High to Low</option>
      </select>
    </div>
  )
}

export default Filter
