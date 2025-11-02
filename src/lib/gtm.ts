// Utilitário para disparar eventos no Google Tag Manager

declare global {
  interface Window {
    dataLayer: any[];
  }
}

export const generateWhatsAppEventName = (serviceType: string, location: string): string => {
  const normalizedService = serviceType.toLowerCase().replace(/[^a-z0-9]/g, '_');
  const normalizedLocation = location
    .toLowerCase()
    .replace(/ /g, '_')
    .replace(/[àáâãäå]/g, 'a')
    .replace(/[èéêë]/g, 'e')
    .replace(/[ìíîï]/g, 'i')
    .replace(/[òóôõö]/g, 'o')
    .replace(/[ùúûü]/g, 'u')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9_]/g, '');

  return `whatsapp_click_${normalizedService}_${normalizedLocation}`;
};

export const detectServiceAndLocation = (
  pathname: string
): { service: string; location: string } => {
  const path = pathname.toLowerCase();
  let service = 'manutencao';
  let location = 'palhoca';

  if (path.includes('eletricista')) {
    service = 'eletricista';
  } else if (path.includes('pedreiro')) {
    service = 'pedreiro';
  } else if (path.includes('telhado') || path.includes('telhados')) {
    service = 'telhado';
  } else if (path.includes('marido-de-aluguel') || path.includes('maridoaluguel')) {
    service = 'marido_aluguel';
  } else if (path.includes('pintor') || path.includes('pintura')) {
    service = 'pintor';
  } else if (path.includes('encanador')) {
    service = 'encanador';
  }

  // Como o site é focado em Palhoça, mantemos a cidade padrão "palhoca"
  // Caso no futuro haja múltiplas cidades, adicionar detecção aqui

  return { service, location };
};

export const pushToDataLayer = (eventName: string, eventData?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    try {
      window.dataLayer.push({
        event: eventName,
        ...eventData,
      });
      // eslint-disable-next-line no-console
      console.log('Evento GTM disparado:', eventName, eventData);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.warn('Erro ao disparar evento no GTM:', error);
    }
  } else {
    // eslint-disable-next-line no-console
    console.warn('dataLayer não disponível');
  }
};

export const trackWhatsAppClick = (
  whatsappUrl: string,
  additionalData?: Record<string, any>,
  customEventName?: string
) => {
  let eventName: string;

  if (customEventName) {
    eventName = customEventName;
  } else if (additionalData?.service_type && additionalData?.location) {
    eventName = generateWhatsAppEventName(additionalData.service_type, additionalData.location);
  } else if (typeof window !== 'undefined' && window.location) {
    const { service, location } = detectServiceAndLocation(window.location.pathname);
    eventName = generateWhatsAppEventName(service, location);
  } else {
    eventName = 'whatsapp_click';
  }

  pushToDataLayer(eventName, {
    event_category: 'Conversão',
    event_label: 'Clique WhatsApp',
    conversion_type: 'whatsapp',
    whatsapp_url: whatsappUrl,
    ...additionalData,
  });

  setTimeout(() => {
    try {
      if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        window.location.href = whatsappUrl;
      } else {
        window.open(whatsappUrl, '_blank');
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.warn('Erro ao abrir WhatsApp:', error);
      window.location.href = whatsappUrl;
    }
  }, 100);
};


