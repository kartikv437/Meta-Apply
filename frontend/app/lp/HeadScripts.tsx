"use client";

import { useEffect } from "react";

interface ScriptConfig {
  src?: string;
  content?: string;
  async?: boolean;
  noscript?: string;
  noscriptTarget?: "head" | "bodyStart"; // ← add this
}

interface HeadScriptsProps {
  scripts: ScriptConfig[];
}

export default function HeadScripts({ scripts }: HeadScriptsProps) {
  useEffect(() => {
    const injected: HTMLElement[] = [];

    scripts.forEach(({ src, content, async: isAsync, noscript, noscriptTarget }) => {
      // inject script tag
      if (src || content) {
        const script = document.createElement("script");
        if (src) {
          script.src = src;
          script.async = isAsync ?? true;
        }
        if (content) {
          script.innerHTML = content;
        }
        document.head.appendChild(script);
        injected.push(script);
      }

      // inject noscript
      if (noscript) {
        const ns = document.createElement("noscript");
        ns.innerHTML = noscript;

        if (noscriptTarget === "bodyStart") {
          // insert as first child of body
          document.body.insertBefore(ns, document.body.firstChild);
        } else {
          // default → head
          document.head.appendChild(ns);
        }

        injected.push(ns);
      }
    });

    return () => {
      injected.forEach((el) => el.parentNode?.removeChild(el));
    };
  }, []);

  return null;
}