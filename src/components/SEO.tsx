import React, { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title = "Koperasi Desa Merah Putih Desa Cipageran | Official Microsite",
  description = "Website resmi Koperasi Desa Merah Putih Desa Cipageran, Cimahi Utara, Kabupaten Bandung. Katalog beras organik, kopi, produk UMKM, potensi desa & promo.",
  keywords = "Koperasi Desa Merah Putih, Desa Cipageran, Cimahi Utara, Kabupaten Bandung, UMKM Cipageran, Beras Organik, Kopi Cipageran, Agrowisata, Koperasi Jawa Barat",
  image = "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200",
  url = "https://koperasi-cipageran.desa.id",
  type = "website"
}) => {
  const fullTitle = title.includes("Koperasi Desa Merah Putih") ? title : `${title} | Koperasi Desa Merah Putih Cipageran`;

  useEffect(() => {
    document.title = fullTitle;

    const updateMeta = (name: string, content: string, isProperty = false) => {
      let element = document.querySelector(isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        if (isProperty) {
          element.setAttribute('property', name);
        } else {
          element.setAttribute('name', name);
        }
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMeta('description', description);
    updateMeta('keywords', keywords);

    // OpenGraph
    updateMeta('og:title', fullTitle, true);
    updateMeta('og:description', description, true);
    updateMeta('og:image', image, true);
    updateMeta('og:url', url, true);
    updateMeta('og:type', type, true);

    // Twitter Card
    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', fullTitle);
    updateMeta('twitter:description', description);
    updateMeta('twitter:image', image);

    // Structured Data JSON-LD
    let scriptTag = document.getElementById('json-ld-org') as HTMLScriptElement;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'json-ld-org';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    const jsonLdData = {
      "@context": "https://schema.org",
      "@type": "Cooperative",
      "name": "Koperasi Desa Merah Putih Desa Cipageran",
      "alternateName": "Koperasi Cipageran",
      "url": url,
      "logo": image,
      "description": description,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Jl. Raya Cipageran No. 88, RT 03/RW 07",
        "addressLocality": "Desa Cipageran",
        "addressRegion": "Jawa Barat",
        "postalCode": "40381",
        "addressCountry": "ID"
      },
      "telephone": "+6281234567890",
      "email": "info@koperasi-cipageran.desa.id"
    };

    scriptTag.textContent = JSON.stringify(jsonLdData);

  }, [fullTitle, description, keywords, image, url, type]);

  return null;
};
