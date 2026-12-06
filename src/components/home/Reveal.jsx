import { useEffect, useRef, useState } from "react";

function canAnimateReveal() {
  if (typeof window === "undefined") {
    return false;
  }

  if (!("IntersectionObserver" in window)) {
    return false;
  }

  try {
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return true;
  }
}

export default function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => !canAnimateReveal());

  useEffect(() => {
    if (isVisible) {
      return undefined;
    }

    const node = ref.current;
    if (!node) {
      return undefined;
    }

    let observer;
    let fallbackTimer;

    try {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
              setIsVisible(true);
              observer.disconnect();
              break;
            }
          }
        },
        {
          threshold: 0.01,
          rootMargin: "0px 0px -24px 0px",
        }
      );

      observer.observe(node);

      // Safety fallback in case an observer callback is suppressed by the host
      fallbackTimer = window.setTimeout(() => {
        const rect = node.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 1.15) {
          setIsVisible(true);
          observer?.disconnect();
        }
      }, 900);
    } catch {
      fallbackTimer = window.setTimeout(() => {
        setIsVisible(true);
      }, 0);
    }

    return () => {
      observer?.disconnect();
      if (fallbackTimer) {
        window.clearTimeout(fallbackTimer);
      }
    };
  }, [isVisible]);

  return (
    <div
      ref={ref}
      className={`paw-reveal ${isVisible ? "paw-reveal--visible" : ""} ${className}`.trim()}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
