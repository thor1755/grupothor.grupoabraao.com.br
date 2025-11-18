import { Phone, Mail, MapPin } from 'lucide-react';

const FooterHome = () => {
  const city = 'Grande Florianópolis';
  
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/5548991806902?text=${encodeURIComponent(`Olá! Quero orçamento de serviços de manutenção na ${city}.`)}`, '_blank');
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5548991806902';
  };

  return (
    <footer className="bg-gray-900 text-white py-12 font-inter">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-[2fr_3fr] gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 font-poppins">Grupo Thor</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Empresa de manutenção na {city}. Encanador, eletricista, pedreiro, pintor, 
              telhados e marido de aluguel com qualidade, segurança e garantia. Atendimento 24 horas.
            </p>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="text-thor-orange" size={16} />
              <span className="text-gray-300">{city} - SC</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Phone className="text-thor-orange" size={16} />
              <span className="text-gray-300">(48) 99180-6902</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="text-thor-orange" size={16} />
              <span className="text-gray-300">contato@grupothor.com.br</span>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white text-center lg:text-left">Nossos Serviços</h3>
            <div className="grid sm:grid-cols-2 gap-6 text-center lg:text-left">
              <div>
                <h4 className="text-sm uppercase tracking-wide text-gray-400 mb-3">Palhoça</h4>
                <ul className="space-y-2">
                  <li>
                    <a href="/empresa-de-telhados-em-palhoca" className="text-white hover:text-thor-orange transition-colors">
                      Telhados em Palhoça
                    </a>
                  </li>
                  <li>
                    <a href="/encanador-em-palhoca" className="text-white hover:text-thor-orange transition-colors">
                      Encanador em Palhoça
                    </a>
                  </li>
                  <li>
                    <a href="/eletricista-em-palhoca" className="text-white hover:text-thor-orange transition-colors">
                      Eletricista em Palhoça
                    </a>
                  </li>
                  <li>
                    <a href="/pedreiro-em-palhoca" className="text-white hover:text-thor-orange transition-colors">
                      Pedreiro em Palhoça
                    </a>
                  </li>
                  <li>
                    <a href="/marido-de-aluguel-em-palhoca" className="text-white hover:text-thor-orange transition-colors">
                      Marido de Aluguel em Palhoça
                    </a>
                  </li>
                  <li>
                    <a href="/pintor-em-palhoca" className="text-white hover:text-thor-orange transition-colors">
                      Pintor em Palhoça
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm uppercase tracking-wide text-gray-400 mb-3">São José</h4>
                <ul className="space-y-2">
                  <li>
                    <a href="/empresa-de-telhados-em-sao-jose-sc" className="text-white hover:text-thor-orange transition-colors">
                      Telhados em São José
                    </a>
                  </li>
                  <li>
                    <a href="/encanador-em-sao-jose-sc" className="text-white hover:text-thor-orange transition-colors">
                      Encanador em São José
                    </a>
                  </li>
                  <li>
                    <a href="/eletricista-em-sao-jose-sc" className="text-white hover:text-thor-orange transition-colors">
                      Eletricista em São José
                    </a>
                  </li>
                  <li>
                    <a href="/pedreiro-em-sao-jose-sc" className="text-white hover:text-thor-orange transition-colors">
                      Pedreiro em São José
                    </a>
                  </li>
                  <li>
                    <a href="/marido-de-aluguel-em-sao-jose-sc" className="text-white hover:text-thor-orange transition-colors">
                      Marido de Aluguel em São José
                    </a>
                  </li>
                  <li>
                    <a href="/pintor-em-sao-jose-sc" className="text-white hover:text-thor-orange transition-colors">
                      Pintor em São José
                    </a>
                  </li>
                </ul>
              </div>
            </div>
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

export default FooterHome;
