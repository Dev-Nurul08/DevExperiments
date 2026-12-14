import { useEffect, useState } from "react";

export function useScrollSpy(sectionIds: string[], defaultId: string) {
  const [activeId, setActiveId] = useState<string>(defaultId);

  useEffect(() => {
    function updateActiveSection() {
      const scrollTop = window.scrollY;
      let current = defaultId;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && scrollTop >= element.offsetTop - 165) {
          current = id;
        }
      }

      setActiveId(current);
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [sectionIds, defaultId]);

  return activeId;
}
