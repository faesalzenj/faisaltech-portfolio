import { useEffect, useRef } from "react";

export const RevealOnScroll = ({ children }) => {
  const ref = useRef(null);

  useEffect(() => {
    // let lastY = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // const currentY = entry.boundingClientRect.y;

        if (ref.current) {
          // if (lastY === null) {
          //   lastY = currentY;
          //   return;
          // }
          if (entry.isIntersecting) {
            ref.current.classList.add("visible");
            // observer.unobserve(ref.current);
          }
          if (!entry.isIntersecting) {
            ref.current.classList.remove("visible");
          }
        }
        // lastY = currentY;
      },
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" },
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="reveal">
      {children}
    </div>
  );
};
