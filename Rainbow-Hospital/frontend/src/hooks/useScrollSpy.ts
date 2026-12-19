import { useEffect, useState } from "react";

export function useScrollSpy(sectionIds: string[], defaultId: string) {
  const [activeId, setActiveId] = useState<string>(defaultId);

  useEffect(() => {
    function onScroll() {
      const scrollMarker = window.scrollY + 130;
      let current = defaultId;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveId(current);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sectionIds, defaultId]);

  return activeId;
}
