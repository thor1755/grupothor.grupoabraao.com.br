import { useState } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocation } from 'react-router-dom';
import { trackWhatsAppClick, detectServiceAndLocation } from '@/lib/gtm';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

    const getWhatsAppMessage = () => {
    const path = location.pathname;
    let city = 'Palhoça';

    // Detecta se é página de São José
    if (path.includes('sao-jose')) {
      city = 'São José';
    }

    if (path.includes('eletricista')) {
      if (path.includes('centro')) {
        return `Olá! Quero orçamento de eletricista no Centro de ${city}.`;
      } else if (path.includes('ponte-do-imaruim')) {
        return `Olá! Quero orçamento de eletricista na Ponte do Imaruim, ${city}.`;
      } else if (path.includes('guarda-do-embau')) {
        return `Olá! Quero orçamento de eletricista na Guarda do Embaú, ${city}.`;
      } else if (path.includes('caminho-novo')) {
        return `Olá! Quero orçamento de eletricista no Caminho Novo, ${city}.`;
      } else if (path.includes('barra-do-imaruim')) {
        return `Olá! Quero orçamento de eletricista na Barra do Imaruim, ${city}.`;
      } else if (path.includes('pachecos')) {
        return `Olá! Quero orçamento de eletricista no Pachecos, ${city}.`;
      } else if (path.includes('enseada')) {
        return `Olá! Quero orçamento de eletricista na Enseada, ${city}.`;
      } else if (path.includes('pagani')) {
        return `Olá! Quero orçamento de eletricista no Pagani, ${city}.`;
      } else if (path.includes('pedra-branca')) {
        return `Olá! Quero orçamento de eletricista na Pedra Branca, ${city}.`;
      } else if (path.includes('praia-de-fora')) {
        return `Olá! Quero orçamento de eletricista na Praia de Fora, ${city}.`;
      } else if (path.includes('pontal')) {
        return `Olá! Quero orçamento de eletricista no Pontal, ${city}.`;
      } else if (path.includes('bela-vista')) {
        return `Olá! Quero orçamento de eletricista na Bela Vista, ${city}.`;
      } else if (path.includes('pinheira')) {
        return `Olá! Quero orçamento de eletricista na Pinheira, ${city}.`;
      } else {
        return `Olá! Quero orçamento de eletricista em ${city}.`;
      }
    } else if (path.includes('pedreiro')) {
      if (path.includes('centro')) {
        return `Olá! Quero orçamento de pedreiro no Centro de ${city}.`;
      } else if (path.includes('ponte-do-imaruim')) {
        return `Olá! Quero orçamento de pedreiro na Ponte do Imaruim, ${city}.`;
      } else if (path.includes('guarda-do-embau')) {
        return `Olá! Quero orçamento de pedreiro na Guarda do Embaú, ${city}.`;
      } else if (path.includes('caminho-novo')) {
        return `Olá! Quero orçamento de pedreiro no Caminho Novo, ${city}.`;
      } else if (path.includes('barra-do-imaruim')) {
        return `Olá! Quero orçamento de pedreiro na Barra do Imaruim, ${city}.`;
      } else if (path.includes('pachecos')) {
        return `Olá! Quero orçamento de pedreiro no Pachecos, ${city}.`;
      } else if (path.includes('enseada')) {
        return `Olá! Quero orçamento de pedreiro na Enseada, ${city}.`;
      } else if (path.includes('pagani')) {
        return `Olá! Quero orçamento de pedreiro no Pagani, ${city}.`;
      } else if (path.includes('pedra-branca')) {
        return `Olá! Quero orçamento de pedreiro na Pedra Branca, ${city}.`;
      } else if (path.includes('praia-de-fora')) {
        return `Olá! Quero orçamento de pedreiro na Praia de Fora, ${city}.`;
      } else if (path.includes('pontal')) {
        return `Olá! Quero orçamento de pedreiro no Pontal, ${city}.`;
      } else if (path.includes('bela-vista')) {
        return `Olá! Quero orçamento de pedreiro na Bela Vista, ${city}.`;
      } else if (path.includes('pinheira')) {
        return `Olá! Quero orçamento de pedreiro na Pinheira, ${city}.`;
      } else {
        return `Olá! Quero orçamento de pedreiro em ${city}.`;
      }
    } else if (path.includes('pintor')) {
      if (path.includes('centro')) {
        return `Olá! Quero orçamento de pintor no Centro de ${city}.`;
      } else if (path.includes('ponte-do-imaruim')) {
        return `Olá! Quero orçamento de pintor na Ponte do Imaruim, ${city}.`;
      } else if (path.includes('guarda-do-embau')) {
        return `Olá! Quero orçamento de pintor na Guarda do Embaú, ${city}.`;
      } else if (path.includes('caminho-novo')) {
        return `Olá! Quero orçamento de pintor no Caminho Novo, ${city}.`;
      } else if (path.includes('barra-do-imaruim')) {
        return `Olá! Quero orçamento de pintor na Barra do Imaruim, ${city}.`;
      } else if (path.includes('pachecos')) {
        return `Olá! Quero orçamento de pintor no Pachecos, ${city}.`;
      } else if (path.includes('enseada')) {
        return `Olá! Quero orçamento de pintor na Enseada, ${city}.`;
      } else if (path.includes('pagani')) {
        return `Olá! Quero orçamento de pintor no Pagani, ${city}.`;
      } else if (path.includes('pedra-branca')) {
        return `Olá! Quero orçamento de pintor na Pedra Branca, ${city}.`;
      } else if (path.includes('praia-de-fora')) {
        return `Olá! Quero orçamento de pintor na Praia de Fora, ${city}.`;
      } else if (path.includes('pontal')) {
        return `Olá! Quero orçamento de pintor no Pontal, ${city}.`;
      } else if (path.includes('bela-vista')) {
        return `Olá! Quero orçamento de pintor na Bela Vista, ${city}.`;
      } else if (path.includes('pinheira')) {
        return `Olá! Quero orçamento de pintor na Pinheira, ${city}.`;
      } else {
        return `Olá! Quero orçamento de pintor em ${city}.`;
      }
    } else if (path.includes('marido-de-aluguel')) {
      if (path.includes('centro')) {
        return `Olá! Quero orçamento de marido de aluguel no Centro de ${city}.`;
      } else if (path.includes('ponte-do-imaruim')) {
        return `Olá! Quero orçamento de marido de aluguel na Ponte do Imaruim, ${city}.`;
      } else if (path.includes('guarda-do-embau')) {
        return `Olá! Quero orçamento de marido de aluguel na Guarda do Embaú, ${city}.`;
      } else if (path.includes('caminho-novo')) {
        return `Olá! Quero orçamento de marido de aluguel no Caminho Novo, ${city}.`;
      } else if (path.includes('barra-do-imaruim')) {
        return `Olá! Quero orçamento de marido de aluguel na Barra do Imaruim, ${city}.`;
      } else if (path.includes('pachecos')) {
        return `Olá! Quero orçamento de marido de aluguel no Pachecos, ${city}.`;
      } else if (path.includes('enseada')) {
        return `Olá! Quero orçamento de marido de aluguel na Enseada, ${city}.`;
      } else if (path.includes('pagani')) {
        return `Olá! Quero orçamento de marido de aluguel no Pagani, ${city}.`;
      } else if (path.includes('pedra-branca')) {
        return `Olá! Quero orçamento de marido de aluguel na Pedra Branca, ${city}.`;
      } else if (path.includes('praia-de-fora')) {
        return `Olá! Quero orçamento de marido de aluguel na Praia de Fora, ${city}.`;
      } else if (path.includes('pontal')) {
        return `Olá! Quero orçamento de marido de aluguel no Pontal, ${city}.`;
      } else if (path.includes('bela-vista')) {
        return `Olá! Quero orçamento de marido de aluguel na Bela Vista, ${city}.`;
      } else if (path.includes('pinheira')) {
        return `Olá! Quero orçamento de marido de aluguel na Pinheira, ${city}.`;
      } else {
        return `Olá! Quero orçamento de marido de aluguel em ${city}.`;
      }
        } else if (path.includes('encanador')) {
      if (path.includes('sao-jose')) {
        return `Olá! Quero orçamento de serviços de encanador em São José.`;
      } else if (path.includes('centro')) {
        return `Olá! Quero orçamento de encanador no Centro de ${city}.`;       
      } else if (path.includes('ponte-do-imaruim')) {
        return `Olá! Quero orçamento de encanador na Ponte do Imaruim, ${city}.`;
      } else if (path.includes('guarda-do-embau')) {
        return `Olá! Quero orçamento de encanador na Guarda do Embaú, ${city}.`;
      } else if (path.includes('caminho-novo')) {
        return `Olá! Quero orçamento de encanador no Caminho Novo, ${city}.`;
      } else if (path.includes('barra-do-imaruim')) {
        return `Olá! Quero orçamento de encanador na Barra do Imaruim, ${city}.`;
      } else if (path.includes('pachecos')) {
        return `Olá! Quero orçamento de encanador no Pachecos, ${city}.`;
      } else if (path.includes('enseada')) {
        return `Olá! Quero orçamento de encanador na Enseada, ${city}.`;
      } else if (path.includes('pagani')) {
        return `Olá! Quero orçamento de encanador no Pagani, ${city}.`;
      } else if (path.includes('pedra-branca')) {
        return `Olá! Quero orçamento de encanador na Pedra Branca, ${city}.`;
      } else if (path.includes('praia-de-fora')) {
        return `Olá! Quero orçamento de encanador na Praia de Fora, ${city}.`;
      } else if (path.includes('pontal')) {
        return `Olá! Quero orçamento de encanador no Pontal, ${city}.`;
      } else if (path.includes('bela-vista')) {
        return `Olá! Quero orçamento de encanador na Bela Vista, ${city}.`;
      } else if (path.includes('pinheira')) {
        return `Olá! Quero orçamento de encanador na Pinheira, ${city}.`;
      } else {
        return `Olá! Quero orçamento de encanador em ${city}.`;
      }
    } else if (path.includes('telhados')) {
      return `Olá! Quero orçamento de serviços de telhado em ${city}.`;
    } else if (path === '/' || path.includes('home')) {
      return `Olá! Quero orçamento de serviços de manutenção em ${city}.`;
    } else {
      return `Olá! Quero orçamento de serviços de manutenção em ${city}.`;
    }
  };

  const handleWhatsAppClick = () => {
    const message = getWhatsAppMessage();
    const whatsappUrl = `https://wa.me/5548991806902?text=${encodeURIComponent(message)}`;
    const { service, location: detectedLocation } = detectServiceAndLocation(location.pathname);
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'header_button',
      page_path: location.pathname,
      service_type: service,
      location: detectedLocation,
    });
  };

  return (
    <header className="fixed top-0 left-0 right-0 w-full bg-white shadow-lg z-[99999] font-inter">
      {/* Top bar com informações de contato - oculta em mobile para economizar espaço */}
      <div className="bg-thor-blue text-white py-2 px-4 hidden lg:block">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>Palhoça - SC</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={16} />
            <span>(48) 99180-6902</span>
          </div>
        </div>
      </div>

      {/* Main navigation - melhorado para mobile */}
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <img 
            src="/imagens/logo grupo thor.png" 
            alt="Grupo Thor - Empresa de Manutenção em Palhoça"
            className="h-10 sm:h-12 w-auto"
          />
          <span className="text-xs sm:text-sm text-thor-gray ml-2 sm:ml-3 hidden xs:inline">
            Manutenção em Palhoça
          </span>
        </div>

        {/* Desktop menu */}
        <div className="hidden lg:flex items-center gap-8">
          <a 
            href="/"
            className="text-gray-700 hover:text-thor-blue transition-colors"
          >
            Home
          </a>
          <button 
            onClick={() => scrollToSection('inicio')}
            className="text-gray-700 hover:text-thor-blue transition-colors"
          >
            Início
          </button>
          <button 
            onClick={() => scrollToSection('servicos')}
            className="text-gray-700 hover:text-thor-blue transition-colors"
          >
            Serviços
          </button>
          <button 
            onClick={() => scrollToSection('sobre')}
            className="text-gray-700 hover:text-thor-blue transition-colors"
          >
            Sobre
          </button>
          <button 
            onClick={() => scrollToSection('contato')}
            className="text-gray-700 hover:text-thor-blue transition-colors"
          >
            Contato
          </button>
          <Button 
            onClick={handleWhatsAppClick}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-medium"
          >
            WhatsApp
          </Button>
        </div>

        {/* Mobile menu - sempre visível em telas menores */}
        <div className="flex lg:hidden items-center gap-2">
          {/* Botão WhatsApp sempre visível em mobile */}
          <Button 
            onClick={handleWhatsAppClick}
            size="sm"
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-full text-xs font-medium"
          >
            WhatsApp
          </Button>
          
          {/* Menu hamburger */}
          <button
            className="p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu - melhorado e com z-index alto */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg fixed top-full left-0 right-0 w-full z-[99998]">
          <div className="container mx-auto px-4 py-4 space-y-3">
            <a 
              href="/"
              className="block w-full text-left text-gray-700 hover:text-thor-blue transition-colors py-3 px-2 hover:bg-gray-50 rounded-md"
            >
              Home
            </a>
            <button 
              onClick={() => scrollToSection('inicio')}
              className="block w-full text-left text-gray-700 hover:text-thor-blue transition-colors py-3 px-2 hover:bg-gray-50 rounded-md"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('servicos')}
              className="block w-full text-left text-gray-700 hover:text-thor-blue transition-colors py-3 px-2 hover:bg-gray-50 rounded-md"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection('sobre')}
              className="block w-full text-left text-gray-700 hover:text-thor-blue transition-colors py-3 px-2 hover:bg-gray-50 rounded-md"
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('contato')}
              className="block w-full text-left text-gray-700 hover:text-thor-blue transition-colors py-3 px-2 hover:bg-gray-50 rounded-md"
            >
              Contato
            </button>
            
            {/* Informações de contato no menu mobile */}
            <div className="border-t pt-3 mt-3 space-y-2">
              <div className="flex items-center gap-2 text-gray-600 px-2">
                <MapPin size={16} />
                <span className="text-sm">Palhoça - SC</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 px-2">
                <Phone size={16} />
                <span className="text-sm">(48) 99180-6902</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;