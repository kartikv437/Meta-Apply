"use client";

import * as React from "react";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { useServerInsertedHTML } from "next/navigation";

export default function ThemeRegistry({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cache] = React.useState(() => {
    const cache = createCache({ key: "mui", prepend: true });
    cache.compat = true;
    return cache;
  });

  // Track which cache keys we've already written into the HTML,
  const emittedKeysRef = React.useRef<Set<string>>(new Set());

  useServerInsertedHTML(() => {
    // Same as original: read everything currently in the cache,
    const allKeys = Object.keys(cache.inserted);

    const newKeys = allKeys.filter((key) => !emittedKeysRef.current.has(key));

    if (newKeys.length === 0) return null;

    newKeys.forEach((key) => emittedKeysRef.current.add(key));

    const styles = newKeys.map((key) => cache.inserted[key]).join("");

    return (
      <style
        data-emotion={`mui`}
        dangerouslySetInnerHTML={{ __html: styles }}
      />
    );
  });

  return <CacheProvider value={cache}>{children}</CacheProvider>;
}