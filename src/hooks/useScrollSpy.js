import { useEffect, useState } from 'react';

/** Returns the id of the section currently in view (for the left rail highlight). */
export default function useScrollSpy(ids, offset = 160) {
  const [activeId, setActiveId] = useState(ids[0] || null);
  const key = ids.join(',');

  useEffect(() => {
    const list = key ? key.split(',') : [];
    if (!list.length) return;
    setActiveId(list[0]);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: `-${offset}px 0px -55% 0px`, threshold: 0 },
    );
    list.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [key, offset]);

  return activeId;
}
