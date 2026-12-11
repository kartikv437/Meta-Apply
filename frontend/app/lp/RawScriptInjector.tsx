"use client";

import { useEffect } from "react";

interface RawScriptInjectorProps {
  headScripts?: string;
  bodyStartScripts?: string;
  bodyEndScripts?: string;
}

function parseAndInject(rawHtml: string, target: HTMLElement, position?: "start"): HTMLElement[] {
  const injected: HTMLElement[] = [];
  const temp = document.createElement("div");
  temp.innerHTML = rawHtml;

  Array.from(temp.childNodes).forEach((node) => {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      const tag = el.tagName.toLowerCase();

      if (tag === "script") {
        const script = document.createElement("script");
        Array.from(el.attributes).forEach((attr) => {
          script.setAttribute(attr.name, attr.value);
        });
        script.innerHTML = el.innerHTML;

        if (position === "start") {
          target.insertBefore(script, target.firstChild);
        } else {
          target.appendChild(script);
        }
        injected.push(script);

      } else if (tag === "noscript") {
        const ns = document.createElement("noscript");
        ns.innerHTML = el.innerHTML;

        if (position === "start") {
          target.insertBefore(ns, target.firstChild);
        } else {
          target.appendChild(ns);
        }
        injected.push(ns);
      }
    }
  });

  return injected;
}

export default function RawScriptInjector({
  headScripts,
  bodyStartScripts,
  bodyEndScripts,
}: RawScriptInjectorProps) {
  useEffect(() => {
    const injected: HTMLElement[] = [];

    if (headScripts) {
      injected.push(...parseAndInject(headScripts, document.head));
    }
    if (bodyStartScripts) {
      injected.push(...parseAndInject(bodyStartScripts, document.body, "start"));
    }
    if (bodyEndScripts) {
      injected.push(...parseAndInject(bodyEndScripts, document.body));
    }

    return () => {
      injected.forEach((el) => el.parentNode?.removeChild(el));
    };
  }, []);

  return null;
}