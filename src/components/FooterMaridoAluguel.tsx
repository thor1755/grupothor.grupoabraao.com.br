import { Phone, Mail, MapPin } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const FooterMaridoAluguel = () => {
  const location = useLocation();
  const isPalhoca = location.pathname.includes('palhoca');
  const city = 'Palhoça';
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/5548991806902?text=${encodeURIComponent(`Olá! Quero orçamento de serviços de marido de aluguel em ${city}.`)}`, '_blank');
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-6">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold mb-4 font-poppins">Grupo Thor</h3>
            <p className="text-gray-300 mb-4 leading-relaxed text-sm">
              Empresa de marido de aluguel em {city} com 15 anos de experiência. 
              Serviços de reparos gerais, manutenção preventiva e instalações com qualidade garantida.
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
            <h3 className="text-sm font-semibold mb-3 text-white">Marido de Aluguel por Bairro</h3>
            <ul className="space-y-1">
              <li>
                <a href="/marido-de-aluguel-em-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Marido de Aluguel em Palhoça
                </a>
              </li>
              <li>
                <a href="/marido-de-aluguel-no-centro-de-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Centro
                </a>
              </li>
              <li>
                <a href="/marido-de-aluguel-na-ponte-do-imaruim-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Ponte do Imaruim
                </a>
              </li>
              <li>
                <a href="/marido-de-aluguel-na-guarda-do-embau-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Guarda do Embaú
                </a>
              </li>
              <li>
                <a href="/marido-de-aluguel-no-caminho-novo-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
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
                <a href="/marido-de-aluguel-na-barra-do-imaruim-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Barra do Imaruim
                </a>
              </li>
              <li>
                <a href="/marido-de-aluguel-no-pachecos-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Pachecos
                </a>
              </li>
              <li>
                <a href="/marido-de-aluguel-na-enseada-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Enseada
                </a>
              </li>
              <li>
                <a href="/marido-de-aluguel-no-pagani-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Pagani
                </a>
              </li>
              <li>
                <a href="/marido-de-aluguel-na-pedra-branca-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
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
                <a href="/marido-de-aluguel-na-praia-de-fora-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Praia de Fora
                </a>
              </li>
              <li>
                <a href="/marido-de-aluguel-no-pontal-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Pontal
                </a>
              </li>
              <li>
                <a href="/marido-de-aluguel-na-bela-vista-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Bela Vista
                </a>
              </li>
              <li>
                <a href="/marido-de-aluguel-na-pinheira-palhoca" className="text-white hover:text-thor-orange transition-colors text-sm">
                  Pinheira
                </a>
              </li>
            </ul>
          </div>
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
              <span className="text-sm">Palhoça - SC</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm mb-4">
            © 2024 Grupo Thor. Todos os direitos reservados. | Marido de Aluguel em Palhoça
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

export default FooterMaridoAluguel;
