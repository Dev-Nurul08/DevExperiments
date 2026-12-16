import { useCallback, useRef, useState } from "react";

export function useClipboard() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState<string>("");
  const timerRef = useRef<number | null>(null);

  const copy = useCallback(async (text: string, key: string, label?: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }

      setCopiedKey(key);
      setAnnouncement(`${label || "Text"} copied to clipboard.`);

      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setCopiedKey(null);
      }, 2200);
      return true;
    } catch {
      setAnnouncement("Copy unavailable in this browser context.");
      return false;
    }
  }, []);

  return { copiedKey, announcement, copy };
}
