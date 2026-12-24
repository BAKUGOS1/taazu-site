"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/* The 3D bottle is about 1 MB plus three.js, so it loads only when someone asks for it. */
export default function Bottle3dFrame({ src, poster, cta }: { src: string; poster: string; cta: string }) {
  const [open, setOpen] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (open) frame.current?.focus();
  }, [open]);

  if (open) return <iframe ref={frame} src={src} title="Interactive 3D Taazu bottle" />;
  return (
    <button type="button" className="b3d-open" onClick={() => setOpen(true)}>
      {poster ? <Image src={poster} alt="" fill sizes="(max-width: 1180px) 100vw, 1140px" /> : null}
      <span className="btn btn-cream">{cta}</span>
    </button>
  );
}
