import { Helmet } from 'react-helmet-async';

interface JSONLDProps {
  serviceType?: string;
  serviceArea?: string;
  pageUrl?: string;
}

const JSONLD = ({ serviceType, serviceArea, pageUrl }: JSONLDProps) => {
  const baseUrl = pageUrl || "https://grupothor.grupoabraao.com.br/";
  const fullUrl = pageUrl || "https://grupothor.grupoabraao.com.br/";
  
  const baseSchema: any = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://grupothor.grupoabraao.com.br/#empresa-thor",
    "name": "Grupo Thor",
    "url": fullUrl,
    "image": "https://grupothor.grupoabraao.com.br/imagens/logo grupo thor.png",
    "logo": "https://grupothor.grupoabraao.com.br/imagens/favicon.png",
    "telephone": "+55-47-996692488",
    "email": "contato@grupothor.grupoabraao.com.br",
    "priceRange": "$$",
    "description": "Serviços de manutenção e reformas 24h em Palhoça: encanador, eletricista, pequenos reparos residenciais.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Rua Joao Pessoa n 222",
      "addressLocality": "Palhoça",
      "addressRegion": "SC",
      "postalCode": "88138-515",
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -27.74233,
      "longitude": -48.63716
    },
    "areaServed": {
      "@type": "City",
      "name": "Palhoça"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "sameAs": [
      "https://wa.me/5547996692488"
    ],
    "serviceType": serviceType || "Manutenção e Reformas",
    "makesOffer": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Encanador em Palhoça",
          "areaServed": "Palhoça"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Eletricista em Palhoça",
          "areaServed": "Palhoça"
        }
      }
    ]
  };

  // If this is a service-specific page, add service details
  if (serviceType && serviceArea) {
    // Add the specific service to makesOffer
    baseSchema.makesOffer.push({
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": serviceType + " em Palhoça",
        "areaServed": serviceArea
      }
    });
  }

  return (
    <Helmet>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(baseSchema) }} />
    </Helmet>
  );
};

export default JSONLD;
