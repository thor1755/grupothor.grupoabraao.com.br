import { Phone, Mail, MapPin } from 'lucide-react';

import { useLocation } from 'react-router-dom';

const FooterTelhados = () => {
  const location = useLocation();
  const isPalhoca = location.pathname.includes('palhoca');
  const city = 'Palhoça';
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/5548991806902?text=${encodeURIComponent(`Olá! Quero orçamento de serviços de telhado em ${city}.`)}`, '_blank');
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5548991806902';
  };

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

          {/* Sitelinks Coluna 1 */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-white">Telhados por Bairro</h3>
            <ul className="space-y-1">
              <li>
                <a href="/empresa-de-telhados-em-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Telhados em Palhoça
                </a>
              </li>
              <li>
                <a href="/empresa-de-telhados-no-centro-de-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Centro
                </a>
              </li>
              <li>
                <a href="/empresa-de-telhados-na-ponte-do-imaruim-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Ponte do Imaruim
                </a>
              </li>
              <li>
                <a href="/empresa-de-telhados-na-guarda-do-embau-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Guarda do Embaú
                </a>
              </li>
              <li>
                <a href="/empresa-de-telhados-no-caminho-novo-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Caminho Novo
                </a>
              </li>
            </ul>
          </div>

          {/* Sitelinks Coluna 2 */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-white">&nbsp;</h3>
            <ul className="space-y-1">
              <li>
                <a href="/empresa-de-telhados-na-barra-do-imaruim-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Barra do Imaruim
                </a>
              </li>
              <li>
                <a href="/empresa-de-telhados-no-pachecos-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Pachecos
                </a>
              </li>
              <li>
                <a href="/empresa-de-telhados-na-enseada-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Enseada
                </a>
              </li>
              <li>
                <a href="/empresa-de-telhados-no-pagani-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Pagani
                </a>
              </li>
              <li>
                <a href="/empresa-de-telhados-na-pedra-branca-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Pedra Branca
                </a>
              </li>
            </ul>
          </div>

          {/* Sitelinks Coluna 3 */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-white">&nbsp;</h3>
            <ul className="space-y-1">
              <li>
                <a href="/empresa-de-telhados-na-praia-de-fora-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Praia de Fora
                </a>
              </li>
              <li>
                <a href="/empresa-de-telhados-no-pontal-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Pontal
                </a>
              </li>
              <li>
                <a href="/empresa-de-telhados-na-bela-vista-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Bela Vista
                </a>
              </li>
              <li>
                <a href="/empresa-de-telhados-na-pinheira-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Pinheira
                </a>
              </li>
            </ul>
          </div>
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
