import { Phone, Mail, MapPin } from 'lucide-react';

import { useLocation } from 'react-router-dom';
import { getCityInfoFromPath } from '@/lib/utils';

const FooterTelhados = () => {
  const location = useLocation();
  const cityInfo = getCityInfoFromPath(location.pathname);
  const city = cityInfo.name;

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/5548991806902?text=${encodeURIComponent(`Olá! Quero orçamento de serviços de telhado em ${city}.`)}`, '_blank');
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5548991806902';
  };

  const palhocaLinks = [
    { label: 'Telhados em Palhoça', href: '/empresa-de-telhados-em-palhoca' },
    { label: 'Centro', href: '/empresa-de-telhados-no-centro-de-palhoca' },
    { label: 'Ponte do Imaruim', href: '/empresa-de-telhados-na-ponte-do-imaruim-palhoca' },
    { label: 'Guarda do Embaú', href: '/empresa-de-telhados-na-guarda-do-embau-palhoca' },
    { label: 'Caminho Novo', href: '/empresa-de-telhados-no-caminho-novo-palhoca' },
    { label: 'Barra do Imaruim', href: '/empresa-de-telhados-na-barra-do-imaruim-palhoca' },
    { label: 'Pachecos', href: '/empresa-de-telhados-no-pachecos-palhoca' },
    { label: 'Enseada', href: '/empresa-de-telhados-na-enseada-palhoca' },
    { label: 'Pagani', href: '/empresa-de-telhados-no-pagani-palhoca' },
    { label: 'Pedra Branca', href: '/empresa-de-telhados-na-pedra-branca-palhoca' },
    { label: 'Praia de Fora', href: '/empresa-de-telhados-na-praia-de-fora-palhoca' },
    { label: 'Pontal', href: '/empresa-de-telhados-no-pontal-palhoca' },
    { label: 'Bela Vista', href: '/empresa-de-telhados-na-bela-vista-palhoca' },
    { label: 'Pinheira', href: '/empresa-de-telhados-na-pinheira-palhoca' },
  ];

  const saoJoseBaseUrl = '/empresa-de-telhados-em-sao-jose-sc';
  const saoJoseLinks = [
    { label: 'Telhados em São José', href: saoJoseBaseUrl },
    { label: 'Campinas', href: `${saoJoseBaseUrl}?bairro=campinas` },
    { label: 'Kobrasol', href: `${saoJoseBaseUrl}?bairro=kobrasol` },
    { label: 'Barreiros', href: `${saoJoseBaseUrl}?bairro=barreiros` },
    { label: 'Centro Histórico', href: `${saoJoseBaseUrl}?bairro=centro-historico` },
    { label: 'Praia Comprida', href: `${saoJoseBaseUrl}?bairro=praia-comprida` },
    { label: 'Serraria', href: `${saoJoseBaseUrl}?bairro=serraria` },
    { label: 'Forquilhas', href: `${saoJoseBaseUrl}?bairro=forquilhas` },
    { label: 'Forquilhinhas', href: `${saoJoseBaseUrl}?bairro=forquilhinhas` },
    { label: 'Areias', href: `${saoJoseBaseUrl}?bairro=areias` },
    { label: 'Roçado', href: `${saoJoseBaseUrl}?bairro=rocado` },
    { label: 'Ipiranga', href: `${saoJoseBaseUrl}?bairro=ipiranga` },
    { label: 'Picadas do Sul', href: `${saoJoseBaseUrl}?bairro=picadas-do-sul` },
    { label: 'Colônia Santana', href: `${saoJoseBaseUrl}?bairro=colonia-santana` },
  ];

  const neighborhoodLinks = cityInfo.slug === 'sao-jose' ? saoJoseLinks : palhocaLinks;
  const columnSize = Math.ceil(neighborhoodLinks.length / 3);
  const columns = [
    neighborhoodLinks.slice(0, columnSize),
    neighborhoodLinks.slice(columnSize, columnSize * 2),
    neighborhoodLinks.slice(columnSize * 2),
  ];

  return (
    <footer className="bg-gray-900 text-white py-12 font-inter">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-6">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold mb-4 font-poppins">Grupo Thor</h3>
            <p className="text-gray-300 mb-4 leading-relaxed text-sm">
              Empresa de telhados em {city} com 15 anos de experiência. 
              Telhados residenciais e comerciais com qualidade garantida.
            </p>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="text-thor-orange" size={16} />
              <span className="text-gray-300 text-sm">{city} - SC</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Phone className="text-thor-orange" size={16} />
              <span className="text-gray-300 text-sm">(48) 99180-6902</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="text-thor-orange" size={16} />
              <span className="text-gray-300 text-sm">contato@grupothor.com.br</span>
            </div>
          </div>

          {/* Sitelinks Dinâmicos */}
          {columns.map((column, columnIndex) => (
            <div key={columnIndex}>
              <h3 className="text-sm font-semibold mb-3 text-white">
                {columnIndex === 0 ? 'Telhados por Bairro' : '\u00A0'}
              </h3>
              <ul className="space-y-1">
                {column.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white hover:text-thor-orange transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 mb-4">
            © 2025 Grupo Thor. Todos os direitos reservados.
          </p>
          <p className="text-gray-400 text-sm">
            Conheça também{' '}
            <a 
              href="https://grupoabraao.com.br/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-thor-orange hover:text-orange-500 transition-colors"
            >
              Grupo Abraão - Empresa de manutenção em Balneário Camboriú
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterTelhados;
