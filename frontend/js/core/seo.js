export function setPageSEO({ title, description, image, url, type = 'website', jsonLd }) {
  const absoluteUrl = url || window.location.href;
  document.title = title;
  const setMeta = (selector, attribute, value) => {
    if (!value) return;
    let element = document.head.querySelector(selector);
    if (!element) {
      element = document.createElement('meta');
      const [key, val] = selector.match(/\[(name|property)="([^"]+)"\]/).slice(1);
      element.setAttribute(key, val);
      document.head.append(element);
    }
    element.setAttribute(attribute, value);
  };
  if (description) {
    let desc = document.head.querySelector('meta[name="description"]');
    if (!desc) { desc = document.createElement('meta'); desc.name = 'description'; document.head.append(desc); }
    desc.content = description.slice(0, 160);
  }
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description?.slice(0, 200));
  setMeta('meta[property="og:type"]', 'content', type);
  setMeta('meta[property="og:url"]', 'content', absoluteUrl);
  setMeta('meta[property="og:image"]', 'content', image);
  setMeta('meta[name="twitter:card"]', 'content', image ? 'summary_large_image' : 'summary');
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description?.slice(0, 200));
  setMeta('meta[name="twitter:image"]', 'content', image);
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical); }
  canonical.href = absoluteUrl;
  document.head.querySelectorAll('script[data-pickdee-jsonld]').forEach((node) => node.remove());
  if (jsonLd) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.pickdeeJsonld = 'true';
    script.textContent = JSON.stringify(jsonLd).replace(/</g, '\\u003c');
    document.head.append(script);
  }
}
