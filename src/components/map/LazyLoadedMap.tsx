"use client";
// components/LazyLoadedMap.jsx
import dynamic from "next/dynamic";

const LazyLoadedMap = dynamic(() => import("./EmbeddedMap"), {
  ssr: false, // This ensures the component is only rendered on the client side
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#EADCC0]/60 font-dm-sans text-sm text-[#374238]">
      Loading map...
    </div>
  ),
});

export default LazyLoadedMap;
