"use client";

import dynamic from "next/dynamic";

const SEOVideo = dynamic(() => import("./SEOVideo"), {
  ssr: false,
});

interface LazyLoadedVideoProps {
  src: string;
  poster?: string;
}

export default function LazyLoadedVideo({
  src,
  poster,
}: LazyLoadedVideoProps) {
  return (
    <div className="relative w-full h-full">
      {poster && (
        <img
          src={poster}
          alt="Amaltas Villa"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover/video:scale-105"
        />
      )}
      <SEOVideo
        src={src}
        poster={poster}
      />
    </div>
  );
}