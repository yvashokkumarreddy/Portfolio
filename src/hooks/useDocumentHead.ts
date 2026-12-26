import { useEffect } from 'react';
const SITE = 'https://buildwithashok.vercel.app';
export function useDocumentHead(title: string, description: string) {
  useEffect(() => {
    const canonicalUrl = `${SITE}${window.location.pathname === '/' ? '/' : window.location.pathname}`;
    document.title = title;
    const set = (selector: string, attribute: string, value: string) => {
      let element = document.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
      if (!element) { element = document.createElement(selector.startsWith('link') ? 'link' : 'meta') as HTMLMetaElement | HTMLLinkElement; document.head.appendChild(element); }
      element.setAttribute(attribute, value);
    };
    set('meta[name="description"]', 'content', description);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', description);
    set('meta[property="og:url"]', 'content', canonicalUrl);
    set('meta[name="twitter:title"]', 'content', title);
    set('meta[name="twitter:description"]', 'content', description);
    set('link[rel="canonical"]', 'href', canonicalUrl);
  }, [title, description]);
}
