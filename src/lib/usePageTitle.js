import { useEffect } from "react";

export const SITE_TITLE = "GPT-Bot — Your Floating AI Assistant";

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — GPT-Bot` : SITE_TITLE;
  }, [title]);
}
