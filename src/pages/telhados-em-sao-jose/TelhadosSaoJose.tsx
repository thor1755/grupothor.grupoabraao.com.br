import Header from '@/components/Header';
import FooterTelhados from '@/components/FooterTelhados';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import JSONLD from '@/components/JSONLD';
import { Phone, Home, Shield, Clock, CheckCircle, Star, Award, Users, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { trackWhatsAppClick } from '@/lib/gtm';

const TelhadosSaoJose = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5548991806902?text=Olá! Quero orçamento de serviços de telhado em São José.';
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'page_cta',
      service_type: 'telhado',
      location: 'sao-jose',
      page_path: '/empresa-de-telhados-em-sao-jose-sc',
      page_type: 'landing_page',
    });
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5548991806902';
  };

  const services = [
    {
      icon: <Home className="text-thor-orange" size={48} />,
      title: "Telhado Residencial",
      description: "Telhados residenciais com materiais de qualidade e acabamento perfeito para sua casa.",
      features: [
        "Telhas cerâmicas e metálicas",
        "Estrutura de madeira e aço",
        "Impermeabilização",
        "Calhas e rufos",
        "Acabamento profissional"
      ]
    },
    {
      icon: <Shield className="text-thor-blue" size={48} />,
      title: "Telhado Predial",
      description: "Telhados para edifícios comerciais e industriais com alta durabilidade e resistência.",
      features: [
        "Telhas metálicas industriais",
        "Estrutura de aço galvanizado",
        "Sistema de drenagem",
        "Isolamento térmico",
        "Manutenção preventiva"
      ]
    },
    {
      icon: <Award className="text-green-600" size={48} />,
      title: "Conserto de Telhado",
      description: "Reparos e manutenção de telhados existentes com garantia de qualidade.",
      features: [
        "Reparo de vazamentos",
        "Troca de telhas danificadas",
        "Manutenção de calhas",
        "Correção de estrutura",
        "Garantia do serviço"
      ]
    }
  ];

  const whyChooseUs = [
    {
      icon: <Users className="text-thor-blue" size={32} />,
      title: "Profissionais Certificados",
      description: "Equipe formada por profissionais certificados e com ampla experiência em telhados."
    },
    {
      icon: <Shield className="text-green-600" size={32} />,
      title: "Garantia Total",
      description: "Todos os nossos serviços possuem garantia de qualidade. Sua satisfação é nossa prioridade."
    },
    {
      icon: <Award className="text-thor-orange" size={32} />,
      title: "15 Anos de Experiência",
      description: "Tradição e confiança em serviços de telhados em São José."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Empresa de Telhados em São José - Grupo Thor"
        description="Empresa de telhados em São José. Telhados residenciais e prediais, conserto e manutenção. 15 anos de experiência com qualidade garantida."
        keywords="empresa telhados sao jose, telhado residencial sao jose, telhado predial sao jose, conserto telhado sao jose, telhados sc"
        canonicalUrl="/empresa-de-telhados-em-sao-jose-sc"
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
                <span className="text-thor-blue">Empresa de Telhados</span> em<br/>
                São José
              </h1>

              <p className="text-base md:text-lg text-gray-600 mb-4 md:mb-6 leading-relaxed">
                <strong>15 anos de experiência</strong> em telhados residenciais e prediais com qualidade garantida.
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
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={18} />
                  <span className="text-sm md:text-base text-gray-700">15 anos</span>
                </div>
              </div>
            </div>

            {/* Image - Ocultada no mobile, visível apenas em desktop */}
            <div className="hidden lg:block animate-slide-in">
              <div className="relative">
                <img 
                  src="/imagens/telhados/conserto de telhados-melhorado.webp" 
                  alt="Empresa de telhados do Grupo Thor trabalhando em São José"
                  className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
                  loading="lazy"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-thor-blue">15+</p>
                    <p className="text-sm text-gray-600">Anos</p>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 bg-thor-orange text-white p-4 rounded-xl shadow-lg">
                  <div className="text-center">
                    <p className="text-xl font-bold">300+</p>
                    <p className="text-xs">Telhados</p>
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
              Soluções completas em telhados para residências e empresas
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    {service.icon}
                  </div>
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
            ))}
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
                O <strong>Grupo Thor</strong> é uma empresa especializada em serviços de telhados em São José. 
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
                  <Award className="text-thor-orange" size={24} />
                  <span className="text-gray-700 font-semibold">Orçamento gratuito</span>
                </div>
              </div>

              <div className="bg-thor-orange/10 border border-thor-orange/20 rounded-lg p-4">
                <p className="text-thor-orange font-semibold text-lg">
                  📞 (48) 99180-6902 - Orçamento Gratuito
                </p>
                <p className="text-gray-600 text-sm">
                  Consulte-nos para serviços de telhados
                </p>
              </div>
            </div>

            {/* Image and Stats */}
            <div>
              <div className="relative mb-8">
                <img 
                  src="/imagens/telhados/Empresa de Telhados - Grupo Thor (5).jpg" 
                  alt="Equipe de profissionais de telhados do Grupo Thor trabalhando em São José"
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
                  <p className="text-2xl font-bold text-thor-blue">300+</p>
                  <p className="text-sm text-gray-600">Telhados Realizados</p>
                </div>
                <div className="bg-green-600/10 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-green-600">100%</p>
                  <p className="text-sm text-gray-600">Garantia</p>
                </div>
                <div className="bg-gray-600/10 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-gray-600">500+</p>
                  <p className="text-sm text-gray-600">Clientes</p>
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
              Veja alguns dos nossos projetos de telhados realizados
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/telhados/Empresa de Telhados - Grupo Thor (6).jpg" 
                  alt="Telhado residencial em São José"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Telhado Residencial</h3>
                <p className="text-gray-600 text-sm">Telhado residencial com telhas cerâmicas e acabamento moderno</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/telhados/Empresa de Telhados - Grupo Thor (7).jpg" 
                  alt="Telhado predial em São José"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Telhado Predial</h3>
                <p className="text-gray-600 text-sm">Telhado predial com estrutura metálica e alta durabilidade</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/telhados/Empresa de Telhados - Grupo Thor (8).jpg" 
                  alt="Conserto de telhado em São José"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Conserto de Telhado</h3>
                <p className="text-gray-600 text-sm">Reparo e manutenção de telhados com qualidade garantida</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-thor-orange to-thor-orange/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 font-poppins">🏠 PRECISA DE SERVIÇOS DE TELHADO?</h3>
          <p className="text-xl mb-8 opacity-90">
            Entre em contato conosco e receba um orçamento gratuito. Atendimento rápido e profissional em São José.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handlePhoneClick}
              className="bg-white text-thor-orange hover:bg-gray-100 px-8 py-4 text-lg font-bold"
            >
              <Phone className="mr-2" size={20} />
              LIGAR AGORA: (48) 99180-6902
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

      <FooterTelhados />
      <WhatsAppFloat />
    </div>
  );
};

export default TelhadosSaoJose;

