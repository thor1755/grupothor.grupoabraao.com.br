import { Phone, Mail, MapPin } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { getCityInfoFromPath } from '@/lib/utils';

const FooterEletricista = () => {
  const location = useLocation();
  const cityInfo = getCityInfoFromPath(location.pathname);
  const city = cityInfo.name;

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/5548991806902?text=${encodeURIComponent(`Olá! Quero orçamento de serviços de eletricista em ${city}.`)}`, '_blank');
  };

  const palhocaLinks = [
    { label: 'Eletricista em Palhoça', href: '/eletricista-em-palhoca' },
    { label: 'Centro', href: '/eletricista-no-centro-de-palhoca' },
    { label: 'Ponte do Imaruim', href: '/eletricista-na-ponte-do-imaruim-palhoca' },
    { label: 'Guarda do Embaú', href: '/eletricista-na-guarda-do-embau-palhoca' },
    { label: 'Caminho Novo', href: '/eletricista-no-caminho-novo-palhoca' },
    { label: 'Barra do Imaruim', href: '/eletricista-na-barra-do-imaruim-palhoca' },
    { label: 'Pachecos', href: '/eletricista-no-pachecos-palhoca' },
    { label: 'Enseada', href: '/eletricista-na-enseada-palhoca' },
    { label: 'Pagani', href: '/eletricista-no-pagani-palhoca' },
    { label: 'Pedra Branca', href: '/eletricista-na-pedra-branca-palhoca' },
    { label: 'Praia de Fora', href: '/eletricista-na-praia-de-fora-palhoca' },
    { label: 'Pontal', href: '/eletricista-no-pontal-palhoca' },
    { label: 'Bela Vista', href: '/eletricista-na-bela-vista-palhoca' },
    { label: 'Pinheira', href: '/eletricista-na-pinheira-palhoca' },
  ];

  const saoJoseBaseUrl = '/eletricista-em-sao-jose-sc';
  const saoJoseLinks = [
    { label: 'Eletricista em São José', href: saoJoseBaseUrl },
    { label: 'Campinas', href: `${saoJoseBaseUrl}?bairro=campinas` },
    { label: 'Kobrasol', href: `${saoJoseBaseUrl}?bairro=kobrasol` },
    { label: 'Barreiros', href: `${saoJoseBaseUrl}?bairro=barreiros` },
    { label: 'Praia Comprida', href: `${saoJoseBaseUrl}?bairro=praia-comprida` },
    { label: 'Serraria', href: `${saoJoseBaseUrl}?bairro=serraria` },
    { label: 'Forquilhas', href: `${saoJoseBaseUrl}?bairro=forquilhas` },
    { label: 'Forquilhinhas', href: `${saoJoseBaseUrl}?bairro=forquilhinhas` },
    { label: 'Areias', href: `${saoJoseBaseUrl}?bairro=areias` },
    { label: 'Roçado', href: `${saoJoseBaseUrl}?bairro=rocado` },
    { label: 'Ipiranga', href: `${saoJoseBaseUrl}?bairro=ipiranga` },
    { label: 'Picadas do Sul', href: `${saoJoseBaseUrl}?bairro=picadas-do-sul` },
    { label: 'Colônia Santana', href: `${saoJoseBaseUrl}?bairro=colonia-santana` },
    { label: 'Centro Histórico', href: `${saoJoseBaseUrl}?bairro=centro-historico` },
  ];

  const neighborhoodLinks = cityInfo.slug === 'sao-jose' ? saoJoseLinks : palhocaLinks;
  const columnSize = Math.ceil(neighborhoodLinks.length / 3);
  const columns = [
    neighborhoodLinks.slice(0, columnSize),
    neighborhoodLinks.slice(columnSize, columnSize * 2),
    neighborhoodLinks.slice(columnSize * 2),
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4 text-thor-orange">Grupo Thor</h3>
            <p className="text-gray-300 mb-4 text-sm leading-relaxed">
              Eletricista profissional em {city} com 15 anos de experiência. 
              Serviços de instalação elétrica, manutenção e emergências 24h.
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={handleWhatsAppClick}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                WhatsApp
              </button>
            </div>
          </div>

          {/* Sitelinks Dinâmicos */}
          {columns.map((column, columnIndex) => (
            <div key={columnIndex}>
              <h3 className="text-sm font-semibold mb-3 text-white">
                {columnIndex === 0 ? 'Eletricista por Bairro' : '\u00A0'}
              </h3>
              <ul className="space-y-1">
                {column.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-white hover:text-thor-orange transition-colors text-sm">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="grid md:grid-cols-3 gap-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start">
              <Phone className="h-5 w-5 text-thor-orange mr-2" />
              <span className="text-sm">(48) 99180-6902</span>
            </div>
            <div className="flex items-center justify-center md:justify-start">
              <Mail className="h-5 w-5 text-thor-orange mr-2" />
              <span className="text-sm">contato@grupothor.com</span>
            </div>
            <div className="flex items-center justify-center md:justify-start">
              <MapPin className="h-5 w-5 text-thor-orange mr-2" />
              <span className="text-sm">{city} - SC</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm mb-4">
            © 2024 Grupo Thor. Todos os direitos reservados. | Eletricista em {city}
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

export default FooterEletricista;
