"use client";

import { useState } from "react";

// Screens from a project: the first few, then "See more" opens the rest.
export default function Gallery({ images, name, initial = 2 }: { images: string[]; name: string; initial?: number }) {
  const [all, setAll] = useState(false);
  const shown = all ? images : images.slice(0, initial);
  const hidden = images.length - initial;

  return (
    <>
      <ul className="shots" id="shots">
        {shown.map((src, k) => (
          <li className="shot-frame" key={src}>
            <div className="site-bar" aria-hidden="true"><i /><i /><i /></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`${name}, screen ${k + 1}`} loading={k < initial ? "eager" : "lazy"} decoding="async" />
          </li>
        ))}
      </ul>
      {hidden > 0 && (
        <p style={{ marginTop: 28, textAlign: "center" }}>
          <button className="btn btn-line" aria-expanded={all} aria-controls="shots" onClick={() => setAll(!all)}>
            {all ? "Show less" : `See more (${hidden})`}
          </button>
        </p>
      )}
    </>
  );
}
