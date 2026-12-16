import { useEffect, useState } from "react";

export function useScrollSpy(sectionIds: string[], defaultId: string) {
  const [activeId, setActiveId] = useState<string>(defaultId);

  useEffect(() => {
    const updateActive = () => {
      const marker = window.scrollY + 140;
      let current = defaultId;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [sectionIds, defaultId]);

  return activeId;
}
