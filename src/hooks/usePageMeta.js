import { useEffect } from 'react';
import { SITE_NAME } from '../config';

/** Sets the document title and meta description for a page. */
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', 'description');
      document.head.appendChild(tag);
    }
    if (description) tag.setAttribute('content', description);
  }, [title, description]);
}
