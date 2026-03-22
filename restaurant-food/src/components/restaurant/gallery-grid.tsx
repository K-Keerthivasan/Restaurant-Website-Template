"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import { galleryImages } from "@/lib/mock-data";

export function GalleryGrid() {
  const [index, setIndex] = useState(-1);

  return (
    <>
      <div className="columns-1 gap-4 md:columns-2 xl:columns-3">
        {galleryImages.map((image, imageIndex) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setIndex(imageIndex)}
            className="group relative mb-4 block w-full overflow-hidden rounded-[1.75rem] border border-border/70"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={900}
              height={1100}
              className="h-auto w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgb(61_12_17_/_0.66)] to-transparent opacity-0 transition group-hover:opacity-100" />
            <div className="absolute right-4 bottom-4 rounded-full border border-ivory/40 bg-[rgb(253_246_236_/_0.16)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-ivory opacity-0 backdrop-blur group-hover:opacity-100">
              View
            </div>
          </button>
        ))}
      </div>
      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={galleryImages}
      />
    </>
  );
}

