"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  sizes?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClass = "aspect-[16/10]",
  sizes = "(max-width: 1024px) 100vw, 52vw",
  priority = false,
}: EditorialImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <figure className="w-full">
      <motion.div
        ref={containerRef}
        initial={{ clipPath: "inset(10% 0% 10% 0%)", opacity: 0.01 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        className={`relative w-full ${aspectClass} overflow-hidden rounded-sm bg-[#EAE4D7]`}
      >
        {!loaded && !failed && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#E4DDD0] animate-pulse"
          />
        )}

        {failed ? (
          <div className="flex h-full w-full items-center justify-center border border-[#1A1715]/10 bg-[#EAE4D7] p-6 text-center">
            <p className="font-serif text-base italic text-[#4E4740]">{alt}</p>
          </div>
        ) : (
          <motion.div style={{ y }} className="relative h-full w-full scale-[1.12]">
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes={sizes}
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              className={`object-cover transition-opacity duration-500 ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </motion.div>
        )}
      </motion.div>

      {caption && (
        <figcaption className="mt-3 text-xs tracking-wide text-[#685F56]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
