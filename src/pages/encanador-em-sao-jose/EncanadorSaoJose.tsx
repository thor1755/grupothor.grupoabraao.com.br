import Header from '@/components/Header';
import { trackWhatsAppClick } from '@/lib/gtm';
import FooterEncanador from '@/components/FooterEncanador';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import JSONLD from '@/components/JSONLD';
import { Phone, Wrench, Shield, Clock, CheckCircle, Star, Award, Users, Droplets, Home, Settings, MapPin, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const EncanadorSaoJose = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5548991806902?text=Olá! Quero orçamento de serviços de encanador em São José.';
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'page_cta',
      service_type: 'encanador',
      location: 'sao-jose',
      page_path: '/encanador-em-sao-jose-sc',
      page_type: 'landing_page',
    });
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5548991806902';
  };

  const services = [
    {
      icon: <Home className="text-thor-orange" size={48} />,
      title: "Encanador Residencial",
      description: "Serviços de encanador para residências com materiais de qualidade e acabamento perfeito.",
      features: [
        "Instalação de torneiras e registros",
        "Reparo de vazamentos",
        "Desentupimento de pias e ralos",
        "Instalação de chuveiros",
        "Manutenção de válvulas"
      ]
    },
    {
      icon: <Shield className="text-thor-blue" size={48} />,
      title: "Encanador Predial",
      description: "Serviços de encanador para edifícios comerciais e industriais com alta durabilidade.",
      features: [
        "Sistemas hidráulicos complexos",
        "Bombas e pressurizadores",
        "Sistemas de drenagem",
        "Instalações comerciais",
        "Manutenção preventiva"
      ]
    },
    {
      icon: <Award className="text-green-600" size={48} />,
      title: "Desentupimento",
      description: "Serviços de desentupimento com equipamentos modernos e técnicas eficazes.",
      features: [
        "Desentupimento de esgotos",
        "Limpeza de caixas d'água",
        "Desobstrução de ralos",
        "Hidrojateamento",
        "Garantia do serviço"
      ]
    }
  ];

  const whyChooseUs = [
    {
      icon: <Users className="text-thor-blue" size={32} />,
      title: "Profissionais Certificados",
      description: "Equipe formada por encanadores certificados e com ampla experiência em hidráulica."
    },
    {
      icon: <Clock className="text-thor-orange" size={32} />,
      title: "Atendimento 24h",
      description: "Disponibilidade total para emergências hidráulicas. Nosso time está sempre pronto."
    },
    {
      icon: <Shield className="text-green-600" size={32} />,
      title: "Garantia Total",
      description: "Todos os nossos serviços possuem garantia de qualidade. Sua satisfação é nossa prioridade."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Encanador em São José - Grupo Thor"
        description="Encanador em São José. Serviços de encanador residencial e predial, desentupimento e manutenção hidráulica. 15 anos de experiência com qualidade garantida."
        keywords="encanador sao jose, encanador residencial sao jose, encanador predial sao jose, desentupimento sao jose, encanador sc"
        canonicalUrl="/encanador-em-sao-jose-sc"
      />
      <JSONLD />

      
      <Header />

      {/* Hero Section */}
      <section id="inicio" className="pt-4 md:pt-20 pb-12 md:pb-20 bg-gradient-to-br from-blue-50 to-white font-inter">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div className="animate-fade-in">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-poppins text-gray-900 mb-3 md:mb-4 leading-tight">
                <span className="text-thor-blue">Encanador</span> em<br/>
                São José
              </h1>

              <p className="text-base md:text-lg text-gray-600 mb-4 md:mb-6 leading-relaxed">
                <strong>Atendimento rápido 24h</strong> para vazamentos, entupimentos e instalações hidráulicas.
              </p>

              {/* CTA Buttons - Movidos para cima para aparecer na primeira dobra */}
              <div className="flex flex-col sm:flex-row gap-3 mb-4 md:mb-6">
                <Button 
                  onClick={handleWhatsAppClick}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-4 md:px-8 md:py-6 text-base md:text-lg font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
                >
                  <MessageCircle className="mr-2" size={20} />
                  Chamar no WhatsApp agora
                </Button>
                <Button 
                  onClick={handlePhoneClick}
                  variant="outline"
                  className="border-2 border-thor-blue text-thor-blue hover:bg-thor-blue hover:text-white px-6 py-4 md:px-8 md:py-6 text-base md:text-lg font-bold rounded-full transition-all duration-300 w-full sm:w-auto"
                >
                  <Phone className="mr-2" size={20} />
                  (48) 99180-6902
                </Button>
              </div>

              {/* Features - Reduzidas e mais compactas */}
              <div className="grid grid-cols-2 gap-2 md:gap-3 mb-4 md:mb-6">
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={18} />
                  <span className="text-sm md:text-base text-gray-700">Atendimento 24h</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={18} />
                  <span className="text-sm md:text-base text-gray-700">Orçamento gratuito</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={18} />
                  <span className="text-sm md:text-base text-gray-700">Garantia</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={18} />
                  <span className="text-sm md:text-base text-gray-700">Profissionais</span>
                </div>
              </div>

              {/* Emergency banner - Mais compacto */}
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2">
                <Clock className="text-red-600 flex-shrink-0" size={20} />
                <div>
                  <p className="text-red-800 font-semibold text-sm md:text-base">Emergência? Atendemos 24h todos os dias</p>
                </div>
              </div>
            </div>

            {/* Image - Ocultada no mobile, visível apenas em desktop */}
            <div className="hidden lg:block animate-slide-in">
              <div className="relative">
                <img 
                  src="/imagens/encanador/2e9ce706-b149-4ea6-bceb-972d0b92508e.png" 
                  alt="Encanador profissional do Grupo Thor trabalhando em São José"
                  className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
                  loading="lazy"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-thor-blue">24h</p>
                    <p className="text-sm text-gray-600">Atendimento</p>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 bg-thor-orange text-white p-4 rounded-xl shadow-lg">
                  <div className="text-center">
                    <p className="text-xl font-bold">500+</p>
                    <p className="text-xs">Clientes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Services */}
      <section id="servicos" className="py-20 bg-gray-50 font-inter">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Serviços de <span className="text-thor-blue">Encanamento</span> em São José
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos serviços completos de encanamento com encanadores profissionais 
              qualificados e equipamentos modernos para atender toda São José.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-md overflow-hidden">
              <div className="relative h-48 mb-4">
                <img 
                  src="/imagens/encanador/2e9ce706-b149-4ea6-bceb-972d0b92508e.png" 
                  alt="Desentupimentos em São José"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
              </div>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4 mb-4">
                  <Droplets className="text-thor-blue" size={40} />
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    Desentupimentos em São José
                  </CardTitle>
                </div>
                <CardDescription className="text-gray-600 text-base leading-relaxed">
                  Desentupimento de pias, ralos, vasos sanitários, caixas de gordura e esgoto. Utilizamos equipamentos modernos para resolver qualquer entupimento.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Desentupimento de pias
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Ralos e vasos sanitários
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Caixas de gordura
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Redes de esgoto
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-md overflow-hidden">
              <div className="relative h-48 mb-4">
                <img 
                  src="/imagens/encanador/37dbd6fd-60fe-46bf-8fba-c731672b2094.png" 
                  alt="Consertos de Vazamentos em São José"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
              </div>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4 mb-4">
                  <Wrench className="text-thor-orange" size={40} />
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    Consertos de Vazamentos em São José
                  </CardTitle>
                </div>
                <CardDescription className="text-gray-600 text-base leading-relaxed">
                  Detecção e reparo de vazamentos em tubulações, torneiras, chuveiros e registros. Serviço rápido para evitar desperdícios.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Vazamentos em tubulações
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Torneiras e chuveiros
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Registros e válvulas
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Detecção de vazamentos ocultos
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-md overflow-hidden">
              <div className="relative h-48 mb-4">
                <img 
                  src="/imagens/encanador/4f53e09e-b181-4ab3-b37e-b178bb36d6a7.png" 
                  alt="Instalação Hidráulica em São José"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
              </div>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4 mb-4">
                  <Settings className="text-thor-blue" size={40} />
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    Instalação Hidráulica em São José
                  </CardTitle>
                </div>
                <CardDescription className="text-gray-600 text-base leading-relaxed">
                  Instalação completa de sistemas hidráulicos, tubulações, conexões e acessórios para residências e empresas.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Instalação de tubulações
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Conexões hidráulicas
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Sistemas de água quente
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Redes prediais
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-md overflow-hidden">
              <div className="relative h-48 mb-4">
                <img 
                  src="/imagens/encanador/c69c3910-1e08-4056-aa7b-6b946e0ae14f.png" 
                  alt="Manutenção Predial em São José"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
              </div>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4 mb-4">
                  <Home className="text-thor-orange" size={40} />
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    Manutenção Predial
                  </CardTitle>
                </div>
                <CardDescription className="text-gray-600 text-base leading-relaxed">
                  Manutenção preventiva e corretiva em sistemas hidráulicos de condomínios, casas e estabelecimentos comerciais.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Manutenção preventiva
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Inspeção de sistemas
                  </li>
                  <li className="flex items_center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Limpeza de caixas d'água
                  </li>
                  <li className="flex items_center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Reformas hidráulicas em geral
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Differentials */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-center mb-8 font-poppins">
              Por que escolher os <span className="text-thor-blue">Encanadores Profissionais</span> do Grupo Thor?
            </h3>
            
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <Clock className="text-thor-orange mx-auto mb-4" size={48} />
                <h4 className="font-semibold text-lg mb-2">Atendimento 24 Horas</h4>
                <p className="text-gray-600">
                  Emergências não esperam! Atendemos 24h por dia, 7 dias por semana, 
                  inclusive feriados e finais de semana.
                </p>
              </div>
              
              <div className="text-center">
                <Shield className="text-thor-blue mx-auto mb-4" size={48} />
                <h4 className="font-semibold text-lg mb-2">Garantia nos Serviços</h4>
                <p className="text-gray-600">
                  Todos os nossos serviços possuem garantia. Trabalhamos com 
                  materiais de qualidade e mão de obra especializada.
                </p>
              </div>
              
              <div className="text-center">
                <Wrench className="text-thor-orange mx-auto mb-4" size={48} />
                <h4 className="font-semibold text-lg mb-2">Equipamentos Modernos</h4>
                <p className="text-gray-600">
                  Utilizamos equipamentos de última geração para detectar e 
                  solucionar problemas hidráulicos com precisão e agilidade.
                </p>
              </div>
            </div>

            <div className="text-center">
              <Button 
                onClick={handleWhatsAppClick}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Solicitar Orçamento Gratuito
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="sobre" className="py-20 bg-white font-inter">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-6">
                Sobre o <span className="text-thor-blue">Grupo Thor</span>
              </h2>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                O <strong>Grupo Thor</strong> é uma empresa especializada em serviços de encanamento 
                em <strong>São José</strong>, oferecendo soluções completas para 
                residências, comércios e condomínios.
              </p>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Com anos de experiência no mercado, nossa equipe de <strong>encanadores profissionais</strong> 
                está preparada para atender desde pequenos reparos até grandes projetos de instalação 
                hidráulica, sempre com agilidade, qualidade e preços justos.
              </p>

              {/* Qualities */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                  <span className="text-gray-700">Encanadores profissionais certificados</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                  <span className="text-gray-700">Atendimento rápido e eficiente</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                  <span className="text-gray-700">Orçamento gratuito e sem compromisso</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                  <span className="text-gray-700">Materiais de primeira qualidade</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                  <span className="text-gray-700">Garantia em todos os serviços</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                  <span className="text-gray-700">Preços justos e transparentes</span>
                </div>
              </div>

              {/* Location */}
              <div className="bg-blue-50 rounded-lg p-4 flex items-center gap-3">
                <MapPin className="text-thor-blue" size={24} />
                <div>
                  <p className="font-semibold text-gray-900">Atendemos toda São José</p>
                  <p className="text-gray-600 text-sm">
                    Cobertura completa da cidade e região, com deslocamento rápido
                  </p>
                </div>
              </div>
            </div>

            {/* Image and Stats */}
            <div>
              <div className="relative mb-8">
                <img 
                  src="/imagens/encanador/c69c3910-1e08-4056-aa7b-6b946e0ae14f.png" 
                  alt="Equipe de encanadores profissionais do Grupo Thor trabalhando em São José"
                  className="w-full h-[350px] object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute inset-0 bg-thor-blue bg-opacity-20 rounded-2xl"></div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
                  <div className="flex justify-center mb-3">
                    <Users className="text-thor-blue" size={32} />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">500+</p>
                  <p className="text-sm text-gray-600">Clientes Atendidos</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
                  <div className="flex justify-center mb-3">
                    <Clock className="text-thor-orange" size={32} />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">24h</p>
                  <p className="text-sm text-gray-600">Atendimento Diário</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
                  <div className="flex justify-center mb-3">
                    <Award className="text-thor-blue" size={32} />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">15</p>
                  <p className="text-sm text-gray-600">Anos de Experiência</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
                  <div className="flex justify-center mb-3">
                    <Star className="text-thor-orange" size={32} />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">4.9</p>
                  <p className="text-sm text-gray-600">Avaliação Média</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mission */}
          <div className="mt-16 bg-gradient-to-r from-thor-blue to-blue-600 text-white rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4 font-poppins">Nossa Missão</h3>
            <p className="text-lg leading-relaxed max-w-3xl mx-auto">
              Oferecer serviços de encanamento de excelência em São José, 
              com atendimento humanizado, soluções eficazes e preços acessíveis, 
              garantindo a satisfação total de nossos clientes.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Nossos <span className="text-thor-orange">Trabalhos</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Veja alguns dos nossos projetos de hidráulica realizados
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/encanador/2e9ce706-b149-4ea6-bceb-972d0b92508e.png" 
                  alt="Instalação hidráulica residencial"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Instalação Hidráulica</h3>
                <p className="text-gray-600 text-sm">Instalação completa de sistema hidráulico residencial</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/encanador/37dbd6fd-60fe-46bf-8fba-c731672b2094.png" 
                  alt="Reparo de vazamento"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Reparo de Vazamento</h3>
                <p className="text-gray-600 text-sm">Reparo e manutenção de vazamentos com qualidade</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/encanador/4f53e09e-b181-4ab3-b37e-b178bb36d6a7.png" 
                  alt="Desentupimento"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Desentupimento</h3>
                <p className="text-gray-600 text-sm">Desentupimento profissional com equipamentos modernos</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contato" className="py-20 bg-gray-50 font-inter">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Entre em <span className="text-thor-blue">Contato</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Precisa de um encanador em São José? Entre em contato conosco! 
              Atendimento 24 horas para emergências.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="space-y-6 mb-8">
                <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-3 text-lg">
                      <Phone className="text-thor-blue" size={24} />
                      Telefone e WhatsApp
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-gray-900 mb-2">(48) 99180-6902</p>
                    <p className="text-gray-600 mb-4">
                      Ligue ou chame no WhatsApp para atendimento rápido
                    </p>
                    <div className="flex gap-3">
                      <Button 
                        onClick={handlePhoneClick}
                        variant="outline"
                        className="border-thor-blue text-thor-blue hover:bg-thor-blue hover:text-white"
                      >
                        <Phone size={16} className="mr-2" />
                        Ligar
                      </Button>
                      <Button 
                        onClick={handleWhatsAppClick}
                        className="bg-green-600 hover:bg-green-700 text-white"
                      >
                        <MessageCircle size={16} className="mr-2" />
                        WhatsApp
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-md">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-3 text-lg">
                      <MapPin className="text-thor-orange" size={24} />
                      Área de Atendimento
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xl font-semibold text-gray-900 mb-2">
                      São José - SC
                    </p>
                    <p className="text-gray-600">
                      Atendemos toda a cidade de São José e região, 
                      com deslocamento rápido para emergências.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-md">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-3 text-lg">
                      <Clock className="text-thor-blue" size={24} />
                      Horário de Atendimento
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Segunda a Sexta:</span>
                        <span className="font-semibold">24 horas</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Sábados e Domingos:</span>
                        <span className="font-semibold">24 horas</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Feriados:</span>
                        <span className="font-semibold">24 horas</span>
                      </div>
                    </div>
                    <div className="mt-4 p-3 bg-red-50 rounded-lg">
                      <p className="text-red-800 font-semibold text-sm">
                        🚨 Atendimento de emergência 24h todos os dias!
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* CTA Section */}
            <div>
              <div className="bg-gradient-to-br from-thor-blue to-blue-600 text-white rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold mb-4 font-poppins">
                  Precisa de Atendimento Urgente?
                </h3>
                <p className="text-lg mb-6 opacity-90">
                  Nossos encanadores profissionais estão prontos para atender você 
                  em qualquer horário. Orçamento gratuito e sem compromisso!
                </p>
                <div className="space-y-4">
                  <Button 
                    onClick={handleWhatsAppClick}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-4 text-lg font-semibold"
                  >
                    <MessageCircle className="mr-2" size={20} />
                    Chamar no WhatsApp Agora
                  </Button>
                  <Button 
                    onClick={handlePhoneClick}
                    className="w-full bg-white/10 border-2 border-white text-white hover:bg-white hover:text-thor-blue py-4 text-lg font-semibold backdrop-blur-sm"
                  >
                    <Phone className="mr-2" size={20} />
                    Ligar: (48) 99180-6902
                  </Button>
                </div>
              </div>

              {/* Service Areas */}
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="text-xl font-poppins">
                    Principais Bairros Atendidos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                    <div>• Campinas</div>
                    <div>• Kobrasol</div>
                    <div>• Barreiros</div>
                    <div>• Praia Comprida</div>
                    <div>• Serraria</div>
                    <div>• Forquilhas</div>
                    <div>• Areias</div>
                    <div>• Roçado</div>
                  </div>
                  <p className="text-xs text-gray-500 mt-4">
                    E outros bairros de São José
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Emergency Banner */}
          <div className="mt-16 bg-red-600 text-white rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">🚨 EMERGÊNCIA 24 HORAS</h3>
            <p className="text-lg mb-6">
              Vazamentos, entupimentos graves ou qualquer problema hidráulico urgente? 
              <br className="hidden sm:block" />
              Ligamos e atendemos imediatamente!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handlePhoneClick}
                className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 text-lg font-bold"
              >
                <Phone className="mr-2" size={20} />
                LIGUE AGORA: (48) 99180-6902
              </Button>
              <Button 
                onClick={handleWhatsAppClick}
                className="bg-green-600 hover:bg-green-700 px-8 py-4 text-lg font-bold"
              >
                <MessageCircle className="mr-2" size={20} />
                WHATSAPP EMERGÊNCIA
              </Button>
            </div>
          </div>
        </div>
      </section>

      <FooterEncanador />
      <WhatsAppFloat />
    </div>
  );
};

export default EncanadorSaoJose;

