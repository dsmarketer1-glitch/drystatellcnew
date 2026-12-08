import { useEffect } from 'react';

// Lightweight client-side SEO helper for this SPA.
//
// Sets the document <title> and keeps the meta description (plus the Open
// Graph og:title / og:description social tags) in sync with the current page.
// No external dependency — just updates the existing tags in index.html, or
// creates them if they are missing, then restores the site defaults on unmount
// so a page that doesn't set SEO never inherits a stale title from another.

const DEFAULT_TITLE =
  'DryState LLC | 24/7 Water, Fire & Storm Damage Restoration in DFW';
const DEFAULT_DESCRIPTION =
  'DryState LLC provides 24/7 emergency water, fire, storm, and mold damage restoration for homeowners and businesses across the Dallas-Fort Worth Metroplex. 60-minute rapid response. IICRC certified. Call 214-785-1130.';

function setMeta(selector, attr, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function useSeo({ title, description } = {}) {
  useEffect(() => {
    if (title) document.title = title;

    setMeta('meta[name="description"]', 'name', 'description', description);
    // Keep social cards aligned with the page's real title/description.
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);

    return () => {
      document.title = DEFAULT_TITLE;
      setMeta('meta[name="description"]', 'name', 'description', DEFAULT_DESCRIPTION);
      setMeta('meta[property="og:title"]', 'property', 'og:title', DEFAULT_TITLE);
      setMeta('meta[property="og:description"]', 'property', 'og:description', DEFAULT_DESCRIPTION);
    };
  }, [title, description]);
}
