import Header from '@/components/Header';
import { trackWhatsAppClick } from '@/lib/gtm';
import FooterEncanador from '@/components/FooterEncanador';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import JSONLD from '@/components/JSONLD';
import { Phone, Wrench, Shield, Clock, CheckCircle, Star, Award, Users, Droplets, Zap, Home, Settings, MapPin, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const Encanador = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5548991806902?text=Olá¡! Quero orçamento de serviá§os de encanador em Palhoça.';
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'page_cta',
      service_type: 'encanador',
      location: 'palhoca',
      page_path: '/encanador-em-palhoca',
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
        "Instalaá§á£o de torneiras e registros",
        "Reparo de vazamentos",
        "Desentupimento de pias e ralos",
        "Instalaá§á£o de chuveiros",
        "Manutenção de vá¡lvulas"
      ]
    },
    {
      icon: <Shield className="text-thor-blue" size={48} />,
      title: "Encanador Predial",
      description: "Serviços de encanador para edifá­cios comerciais e industriais com alta durabilidade.",
      features: [
        "Sistemas hidrá¡ulicos complexos",
        "Bombas e pressurizadores",
        "Sistemas de drenagem",
        "Instalaá§áµes comerciais",
        "Manutenção preventiva"
      ]
    },
    {
      icon: <Award className="text-green-600" size={48} />,
      title: "Desentupimento",
      description: "Serviços de desentupimento com equipamentos modernos e tá©cnicas eficazes.",
      features: [
        "Desentupimento de esgotos",
        "Limpeza de caixas d'á¡gua",
        "Desobstruá§á£o de ralos",
        "Hidrojateamento",
        "Garantia do serviá§o"
      ]
    }
  ];

  const whyChooseUs = [
    {
      icon: <Users className="text-thor-blue" size={32} />,
      title: "Profissionais Certificados",
      description: "Equipe formada por encanadores certificados e com ampla experiência em hidrá¡ulica."
    },
    {
      icon: <Clock className="text-thor-orange" size={32} />,
      title: "Atendimento 24h",
      description: "Disponibilidade total para emergências hidrá¡ulicas. Nosso time está¡ sempre pronto."
    },
    {
      icon: <Shield className="text-green-600" size={32} />,
      title: "Garantia Total",
      description: "Todos os nossos serviá§os possuem garantia de qualidade. Sua satisfação á© nossa prioridade."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Encanador em Palhoça - Grupo Thor"
        description="Encanador em Palhoça. Serviços de encanador residencial e predial, desentupimento e manutená§á£o hidrá¡ulica. 15 anos de experiência com qualidade garantida."
        keywords="encanador sao jose, encanador residencial sao jose, encanador predial sao jose, desentupimento sao jose, encanador sc"
        canonicalUrl="/encanador-em-palhoca"
      />
      <JSONLD />

      
      <Header />

      {/* Hero Section */}
      <section id="inicio" className="pt-20 md:pt-32 pb-20 bg-gradient-to-br from-blue-50 to-white font-inter">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-gray-900 mb-6 leading-tight">
                <span className="text-thor-blue">Encanador</span> em<br/>
                Palhoça
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                <strong>Grupo Thor</strong> - Serviços de encanamento profissional com
                <span className="text-thor-orange font-semibold"> atendimento 24 horas</span>.
                Desentupimentos, consertos de vazamentos e instalações hidrá¡ulicas.
              </p>

              {/* Features */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600" size={20} />
                  <span className="text-gray-700">Atendimento 24h</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600" size={20} />
                  <span className="text-gray-700">Orçamento gratuito</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600" size={20} />
                  <span className="text-gray-700">Garantia nos serviá§os</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600" size={20} />
                  <span className="text-gray-700">Encanadores qualificados</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleWhatsAppClick}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <Phone className="mr-2" size={20} />
                  Chamar no WhatsApp
                </Button>
                <Button
                  onClick={handlePhoneClick}
                  variant="outline"
                  className="border-2 border-thor-blue text-thor-blue hover:bg-thor-blue hover:text-white px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300"
                >
                  <Phone className="mr-2" size={20} />
                      (48) 99180-6902
                </Button>
              </div>

              {/* Emergency banner */}
              <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                <Clock className="text-red-600" size={24} />
                <div>
                  <p className="text-red-800 font-semibold">Emergência?</p>
                  <p className="text-red-600 text-sm">Atendemos 24 horas, inclusive finais de semana</p>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="animate-slide-in">
              <div className="relative">
                <img
                  src="/imagens/encanador/2e9ce706-b149-4ea6-bceb-972d0b92508e.png"
                  alt="Encanador profissional do Grupo Thor trabalhando em Palhoça"
                  className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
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
              Serviços de <span className="text-thor-blue">Encanamento</span> em Palhoça
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos serviá§os completos de encanamento com encanadores profissionais
              qualificados e equipamentos modernos para atender toda Palhoça.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-md overflow-hidden">
              <div className="relative h-48 mb-4">
                <img 
                  src="/imagens/encanador/2e9ce706-b149-4ea6-bceb-972d0b92508e.png"
                  alt="Desentupimentos em Palhoça"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
              </div>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4 mb-4">
                  <Droplets className="text-thor-blue" size={40} />
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    Desentupimentos em Palhoça
                  </CardTitle>
                </div>
                <CardDescription className="text-gray-600 text-base leading-relaxed">
                  Desentupimento de pias, ralos, vasos sanitá¡rios, caixas de gordura e esgoto. Utilizamos equipamentos modernos para resolver qualquer entupimento.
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
                    Ralos e vasos sanitá¡rios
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
                  alt="Consertos de Vazamentos em Palhoça"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
              </div>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4 mb-4">
                  <Wrench className="text-thor-orange" size={40} />
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    Consertos de Vazamentos em Palhoça
                  </CardTitle>
                </div>
                <CardDescription className="text-gray-600 text-base leading-relaxed">
                  Detecá§á£o e reparo de vazamentos em tubulaá§áµes, torneiras, chuveiros e registros. Serviá§o rá¡pido para evitar desperdá­cios.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Vazamentos em tubulaá§áµes
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Torneiras e chuveiros
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Registros e vá¡lvulas
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Detecá§á£o de vazamentos ocultos
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-md overflow-hidden">
              <div className="relative h-48 mb-4">
                <img 
                  src="/imagens/encanador/4f53e09e-b181-4ab3-b37e-b178bb36d6a7.png"
                  alt="Instalaá§á£o Hidrá¡ulica em Palhoça"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
              </div>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4 mb-4">
                  <Settings className="text-thor-blue" size={40} />
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    Instalaá§á£o Hidrá¡ulica em Palhoça
                  </CardTitle>
                </div>
                <CardDescription className="text-gray-600 text-base leading-relaxed">
                  Instalaá§á£o completa de sistemas hidrá¡ulicos, tubulaá§áµes, conexáµes e acessá³rios para residências e empresas.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Instalaá§á£o de tubulaá§áµes
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Conexáµes hidrá¡ulicas
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Sistemas de á¡gua quente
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
                  alt="Manutenção Predial"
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
                  Manutenção preventiva e corretiva em sistemas hidrá¡ulicos de condomá­nios, casas e estabelecimentos comerciais.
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
                    Inspeá§á£o de sistemas
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Limpeza de caixas d'á¡gua
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                    Reformas hidrá¡ulicas em geral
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
                  Emergências ná£o esperam! Atendemos 24h por dia, 7 dias por semana,
                  inclusive feriados e finais de semana.
                </p>
              </div>

              <div className="text-center">
                <Shield className="text-thor-blue mx-auto mb-4" size={48} />
                <h4 className="font-semibold text-lg mb-2">Garantia nos Serviços</h4>
                <p className="text-gray-600">
                  Todos os nossos serviá§os possuem garantia. Trabalhamos com 
                  materiais de qualidade e má£o de obra especializada.
                </p>
              </div>

              <div className="text-center">
                <Wrench className="text-thor-orange mx-auto mb-4" size={48} />
                <h4 className="font-semibold text-lg mb-2">Equipamentos Modernos</h4>
                <p className="text-gray-600">
                  Utilizamos equipamentos de áºltima geraá§á£o para detectar e 
                  solucionar problemas hidrá¡ulicos com precisá£o e agilidade.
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
                O <strong>Grupo Thor</strong> á© uma empresa especializada em serviá§os de encanamento
                em <strong>Palhoça</strong>, oferecendo soluá§áµes completas para
                residências, comá©rcios e condomá­nios.
              </p>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Com anos de experiência no mercado, nossa equipe de <strong>encanadores profissionais</strong>
                está¡ preparada para atender desde pequenos reparos atá© grandes projetos de instalação
                hidrá¡ulica, sempre com agilidade, qualidade e preá§os justos.
              </p>

              {/* Qualities */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                  <span className="text-gray-700">Encanadores profissionais certificados</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                  <span className="text-gray-700">Atendimento rá¡pido e eficiente</span>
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
                  <span className="text-gray-700">Garantia em todos os serviá§os</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                  <span className="text-gray-700">Preá§os justos e transparentes</span>
                </div>
              </div>

              {/* Location */}
              <div className="bg-blue-50 rounded-lg p-4 flex items-center gap-3">
                <MapPin className="text-thor-blue" size={24} />
                <div>
                  <p className="font-semibold text-gray-900">Atendemos toda Palhoça</p>
                  <p className="text-gray-600 text-sm">
                    Cobertura completa da cidade e regiá£o, com deslocamento rá¡pido
                  </p>
                </div>
              </div>
            </div>

            {/* Image and Stats */}
            <div>
              <div className="relative mb-8">
                <img 
                  src="/imagens/encanador/c69c3910-1e08-4056-aa7b-6b946e0ae14f.png"
                  alt="Equipe de encanadores profissionais do Grupo Thor trabalhando em Palhoça"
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
                  <p className="text-sm text-gray-600">Atendimento Diá¡rio</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
                  <div className="flex justify-center mb-3">
                    <Award className="text-thor-blue" size={32} />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">15</p>
                  <p className="text-sm text-gray-600">Anos de Experiáªncia</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
                  <div className="flex justify-center mb-3">
                    <Star className="text-thor-orange" size={32} />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">4.9</p>
                  <p className="text-sm text-gray-600">Avaliaá§á£o Má©dia</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mission */}
          <div className="mt-16 bg-gradient-to-r from-thor-blue to-blue-600 text-white rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4 font-poppins">Nossa Missá£o</h3>
            <p className="text-lg leading-relaxed max-w-3xl mx-auto">
              Oferecer serviá§os de encanamento de exceláªncia em Palhoça,
              com atendimento humanizado, soluá§áµes eficazes e preá§os acessá­veis,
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
              Veja alguns dos nossos projetos de hidrá¡ulica realizados
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/encanador/2e9ce706-b149-4ea6-bceb-972d0b92508e.png"
                  alt="Instalaá§á£o hidrá¡ulica residencial"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Instalaá§á£o Hidrá¡ulica</h3>
                <p className="text-gray-600 text-sm">Instalaá§á£o completa de sistema hidrá¡ulico residencial</p>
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
                <p className="text-gray-600 text-sm">Reparo e manutená§á£o de vazamentos com qualidade</p>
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
              Precisa de um encanador em Palhoça? Entre em contato conosco!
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
                      Ligue ou chame no WhatsApp para atendimento rá¡pido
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
                      área de Atendimento
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xl font-semibold text-gray-900 mb-2">
                      Palhoça - SC
                    </p>
                    <p className="text-gray-600">
                      Atendemos toda a cidade de Palhoça e regiá£o,
                      com deslocamento rá¡pido para emergências.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-md">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-3 text-lg">
                      <Clock className="text-thor-blue" size={24} />
                      Horá¡rio de Atendimento
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Segunda a Sexta:</span>
                        <span className="font-semibold">24 horas</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Sá¡bados e Domingos:</span>
                        <span className="font-semibold">24 horas</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Feriados:</span>
                        <span className="font-semibold">24 horas</span>
                      </div>
                    </div>
                    <div className="mt-4 p-3 bg-red-50 rounded-lg">
                      <p className="text-red-800 font-semibold text-sm">
                        ðŸš¨ Atendimento de emergência 24h todos os dias!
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
                  Nossos encanadores profissionais está£o prontos para atender vocáª
                  em qualquer horá¡rio. Orçamento gratuito e sem compromisso!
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
                    <div>â€¢ Centro</div>
                    <div>â€¢ Kobrasol</div>
                    <div>â€¢ Forquilhinhas</div>
                    <div>â€¢ Barreiros</div>
                    <div>â€¢ Roá§ado</div>
                    <div>â€¢ Campinas</div>
                    <div>â€¢ Praia Comprida</div>
                    <div>â€¢ Picadas do Sul</div>
                  </div>
                  <p className="text-xs text-gray-500 mt-4">
                    E outros bairros de Palhoça
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Emergency Banner */}
          <div className="mt-16 bg-red-600 text-white rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">ðŸš¨ EMERGÊNCIA 24 HORAS</h3>
            <p className="text-lg mb-6">
              Vazamentos, entupimentos graves ou qualquer problema hidrá¡ulico urgente?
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

export default Encanador;

