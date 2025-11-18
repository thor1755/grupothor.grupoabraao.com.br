import Header from '@/components/Header';
import FooterHome from '@/components/FooterHome';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import JSONLD from '@/components/JSONLD';
import { Phone, Home as HomeIcon, Shield, Clock, CheckCircle, Star, Award, Users, Wrench, Zap, Paintbrush, Hammer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { trackWhatsAppClick } from '@/lib/gtm';

const Home = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5548991806902?text=Olá! Quero orçamento de serviços de manutenção na Grande Florianópolis.';
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'page_cta',
      service_type: 'manutencao',
      location: 'grande-florianopolis',
      page_path: '/',
      page_type: 'home_page',
    });
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5548991806902';
  };

  const services = [
    {
      icon: <Wrench className="text-thor-orange" size={48} />,
      title: "Encanador",
      description: "Serviços de encanamento residencial e comercial com qualidade garantida.",
      features: [
        "Desentupimento de pias e ralos",
        "Reparo de vazamentos",
        "Instalação de torneiras",
        "Manutenção de válvulas",
        "Atendimento 24h"
      ]
    },
    {
      icon: <Zap className="text-thor-blue" size={48} />,
      title: "Eletricista",
      description: "Serviços elétricos seguros e profissionais para sua residência ou empresa.",
      features: [
        "Instalações elétricas",
        "Reparo de curto-circuito",
        "Troca de disjuntores",
        "Instalação de ventiladores",
        "Emergências 24h"
      ]
    },
    {
      icon: <Hammer className="text-green-600" size={48} />,
      title: "Pedreiro",
      description: "Construção, reformas e reparos com materiais de qualidade.",
      features: [
        "Construção de muros",
        "Reformas residenciais",
        "Reparo de azulejos",
        "Construção de calçadas",
        "Acabamentos profissionais"
      ]
    },
    {
      icon: <Paintbrush className="text-purple-600" size={48} />,
      title: "Pintor",
      description: "Pintura residencial e predial com acabamento perfeito.",
      features: [
        "Pintura de paredes",
        "Pintura predial",
        "Preparação de superfícies",
        "Texturas e acabamentos",
        "Orçamento gratuito"
      ]
    },
    {
      icon: <HomeIcon className="text-thor-orange" size={48} />,
      title: "Telhados",
      description: "Instalação, conserto e manutenção de telhados residenciais e prediais.",
      features: [
        "Telhados residenciais",
        "Telhados prediais",
        "Conserto de vazamentos",
        "Troca de telhas",
        "Garantia total"
      ]
    },
    {
      icon: <Shield className="text-thor-blue" size={48} />,
      title: "Marido de Aluguel",
      description: "Serviços gerais de manutenção e pequenos reparos.",
      features: [
        "Montagem de móveis",
        "Instalação de prateleiras",
        "Reparos diversos",
        "Manutenção preventiva",
        "Soluções rápidas"
      ]
    }
  ];

  const whyChooseUs = [
    {
      icon: <Users className="text-thor-blue" size={32} />,
      title: "Profissionais Certificados",
      description: "Equipe formada por profissionais certificados e com ampla experiência em manutenção."
    },
    {
      icon: <Clock className="text-thor-orange" size={32} />,
      title: "Atendimento 24h",
      description: "Disponibilidade total para emergências. Nosso time está sempre pronto para ajudar."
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
        title="Empresa de Manutenção na Grande Florianópolis - Grupo Thor"
        description="Empresa de manutenção na Grande Florianópolis. Encanador, eletricista, pedreiro, pintor, telhados e marido de aluguel. 15 anos de experiência com qualidade garantida."
        keywords="empresa manutenção grande florianopolis, encanador grande florianopolis, eletricista grande florianopolis, pedreiro grande florianopolis, pintor grande florianopolis, telhados grande florianopolis, marido aluguel grande florianopolis"
        canonicalUrl="/"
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
                <span className="text-thor-blue">Empresa de Manutenção</span> na<br/>
                Grande Florianópolis
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                <strong>Grupo Thor</strong> - Empresa de manutenção na Grande Florianópolis com 
                <span className="text-thor-orange font-semibold"> atendimento 24 horas</span>. 
                Encanador, eletricista, pedreiro, pintor, telhados e marido de aluguel com qualidade garantida.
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
                  <span className="text-gray-700">Garantia nos serviços</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600" size={20} />
                  <span className="text-gray-700">Profissionais qualificados</span>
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
                  src="/imagens/pedreiro/Empresa-de-Reformas-Grupo Thor (5).jpg" 
                  alt="Empresa de manutenção do Grupo Thor trabalhando na Grande Florianópolis"
                  className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-thor-orange">24h</p>
                    <p className="text-sm text-gray-600">Atendimento</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Nossos <span className="text-thor-orange">Serviços</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Soluções completas em manutenção para residências e empresas
              </p>
            </div>
            
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              // Definir imagem específica para cada serviço
              const getServiceImage = (title: string) => {
                switch (title) {
                  case "Encanador":
                    return "/imagens/encanador/2e9ce706-b149-4ea6-bceb-972d0b92508e.png";
                  case "Eletricista":
                    return "/imagens/eletricista/eletricista - GrupoThor3.jpg";
                  case "Pedreiro":
                    return "/imagens/pedreiro/Empresa-de-Reformas-Grupo Thor (6).jpg";
                  case "Pintor":
                    return "/imagens/pintor/empresa-de-pintor.jpg";
                  case "Telhados":
                    return "/imagens/telhados/Empresa de Telhados - Grupo Thor (5).jpg";
                  case "Marido de Aluguel":
                    return "/imagens/marido de aluguel/grupo thor - empresa de marido de aluguel (1).jpg";
                  default:
                    return "/imagens/pedreiro/Empresa-de-Reformas-Grupo Thor (5).jpg";
                }
              };

              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                  <div className="relative">
                    <img 
                      src={getServiceImage(service.title)}
                      alt={`${service.title} - Grupo Thor`}
                      className="w-full h-[200px] object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                      {service.icon}
            </div>
          </div>
                  <CardHeader className="text-center">
                    <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
                    <p className="text-gray-600">{service.description}</p>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2">
                          <CheckCircle className="text-green-600" size={16} />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      onClick={handleWhatsAppClick}
                      className="w-full bg-thor-orange hover:bg-thor-orange/90 text-white"
                    >
                      Solicitar Orçamento
                    </Button>
                </CardContent>
              </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-6">
                Sobre o <span className="text-thor-orange">Grupo Thor</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                O <strong>Grupo Thor</strong> é uma empresa especializada em serviços de manutenção na Grande Florianópolis. 
                Nossa equipe de profissionais trabalha com dedicação e qualidade para entregar o melhor resultado.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600" size={24} />
                  <span className="text-gray-700 font-semibold">15 anos de experiência</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="text-thor-blue" size={24} />
                  <span className="text-gray-700 font-semibold">Garantia de qualidade</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="text-thor-orange" size={24} />
                  <span className="text-gray-700 font-semibold">Atendimento 24 horas</span>
                  </div>
              </div>

              <div className="bg-thor-orange/10 border border-thor-orange/20 rounded-lg p-4">
                <p className="text-thor-orange font-semibold text-lg">
                  📞 (47) 99669-2488 - Orçamento Gratuito
                </p>
                <p className="text-gray-600 text-sm">
                  Consulte-nos para serviços de manutenção
                </p>
              </div>
            </div>

            {/* Image and Stats */}
            <div>
              <div className="relative mb-8">
                <img 
                  src="/imagens/pedreiro/Empresa-de-Reformas-Grupo Thor (13).jpg" 
                  alt="Equipe de profissionais de manutenção do Grupo Thor trabalhando na Grande Florianópolis"
                  className="w-full h-[350px] object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute inset-0 bg-thor-orange bg-opacity-20 rounded-2xl"></div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-thor-orange/10 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-thor-orange">15+</p>
                  <p className="text-sm text-gray-600">Anos de Experiência</p>
                </div>
                <div className="bg-thor-blue/10 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-thor-blue">500+</p>
                  <p className="text-sm text-gray-600">Serviços Realizados</p>
                </div>
                <div className="bg-green-600/10 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-green-600">100%</p>
                  <p className="text-sm text-gray-600">Garantia</p>
              </div>
                <div className="bg-gray-600/10 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-gray-600">24h</p>
                  <p className="text-sm text-gray-600">Atendimento</p>
                </div>
              </div>
            </div>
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
              Veja alguns dos nossos projetos de manutenção realizados
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/eletricista/Eletricista em Balneario Camboriu - Manutenção Rapida (2).jpg" 
                  alt="Serviços de eletricista"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Serviços Elétricos</h3>
                <p className="text-gray-600 text-sm">Instalações e reparos elétricos com segurança e qualidade profissional</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/pintor/empresa-de-pintor3.jpg" 
                  alt="Serviços de pintura"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Pintura Residencial</h3>
                <p className="text-gray-600 text-sm">Pintura residencial e predial com acabamento perfeito e qualidade garantida</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/telhados/Empresa de Telhados - Grupo Thor (6).jpg" 
                  alt="Serviços de telhados"
                  className="w-full h-[250px] object-cover"
                />
            </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Telhados e Coberturas</h3>
                <p className="text-gray-600 text-sm">Instalação, conserto e manutenção de telhados com materiais de qualidade</p>
              </CardContent>
            </Card>
            </div>
          </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-thor-orange to-thor-orange/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 font-poppins">🏠 PRECISA DE SERVIÇOS DE MANUTENÇÃO?</h3>
          <p className="text-xl mb-8 opacity-90">
            Entre em contato conosco e receba um orçamento gratuito. Atendimento rápido e profissional na Grande Florianópolis.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handlePhoneClick}
              className="bg-white text-thor-orange hover:bg-gray-100 px-8 py-4 text-lg font-bold"
            >
              <Phone className="mr-2" size={20} />
              LIGAR AGORA: (47) 99669-2488
            </Button>
            <Button 
              onClick={handleWhatsAppClick}
              className="bg-green-600 hover:bg-green-700 px-8 py-4 text-lg font-bold"
            >
              <Phone className="mr-2" size={20} />
              WHATSAPP ORÇAMENTO
            </Button>
          </div>
        </div>
      </section>

      <FooterHome />
      <WhatsAppFloat />
    </div>
  );
};

export default Home;
