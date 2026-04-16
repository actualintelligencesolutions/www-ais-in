import { useEffect } from 'react';

const useSeo = (seo = {}) => {
  useEffect(() => {
    if (seo.title) {
      document.title = seo.title;
    }

    const metaDescription = document.querySelector('meta[name="description"]');

    if (metaDescription && seo.description) {
      metaDescription.setAttribute('content', seo.description);
    }
  }, [seo.description, seo.title]);
};

export default useSeo;
