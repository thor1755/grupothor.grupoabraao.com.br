import Header from '@/components/Header';
import FooterPintor from '@/components/FooterPintor';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import JSONLD from '@/components/JSONLD';
import { Phone, Paintbrush, Shield, Clock, CheckCircle, Star, Award, Users, MessageCircle, Settings, Home, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { trackWhatsAppClick } from '@/lib/gtm';

const PintorSaoJose = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5548991806902?text=' + encodeURIComponent("Olá! Quero orçamento de pintor em São José.");
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'page_cta',
      service_type: 'pintor',
      location: 'sao-jose',
      page_path: '/pintor-em-sao-jose-sc',
      page_type: 'landing_page',
    });
  };

  const handleCallClick = () => {
    window.location.href = 'tel:+5548991806902';
  };

  const services = [
    {
      icon: <Paintbrush className="text-thor-orange" size={32} />,
      title: "Pintura Residencial",
      description: "Pintura completa de casas e apartamentos com qualidade profissional.",
      features: [
        "Pintura interna",
        "Pintura externa",
        "Preparação de superfície",
        "Acabamento profissional"
      ]
    },
    {
      icon: <Building className="text-thor-orange" size={32} />,
      title: "Pintura Comercial",
      description: "Pintura de estabelecimentos comerciais e prédios.",
      features: [
        "Pintura de fachadas",
        "Pintura interna comercial",
        "Sinalização",
        "Manutenção preventiva"
      ]
    },
    {
      icon: <Settings className="text-thor-orange" size={32} />,
      title: "Reformas e Renovações",
      description: "Reformas completas com pintura incluída.",
      features: [
        "Reformas residenciais",
        "Reformas comerciais",
        "Renovação de ambientes",
        "Consultoria em cores"
      ]
    },
    {
      icon: <Home className="text-thor-orange" size={32} />,
      title: "Manutenção de Pintura",
      description: "Manutenção e retoque de pinturas existentes.",
      features: [
        "Retoques pontuais",
        "Manutenção preventiva",
        "Renovação de áreas",
        "Limpeza e preparação"
      ]
    }
  ];

  const benefits = [
    {
      icon: <Shield className="text-thor-orange" size={24} />,
      title: "Garantia Total",
      description: "Garantia em todos os serviços prestados"
    },
    {
      icon: <Award className="text-thor-orange" size={24} />,
      title: "Profissionais Certificados",
      description: "Equipe qualificada e experiente"
    },
    {
      icon: <Users className="text-thor-orange" size={24} />,
      title: "15 Anos de Experiência",
      description: "Tradição e confiança em São José"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title="Pintor em São José - Grupo Thor"
        description="Serviços de pintor em São José. Pintura residencial e comercial com qualidade profissional. Garantia total em todos os serviços."
        keywords="pintor sao jose, pintor em sao jose, pintura sao jose, pintura residencial sao jose, pintura comercial sao jose"
        canonicalUrl="/pintor-em-sao-jose-sc"
      />
      <JSONLD serviceType="Pintor" serviceArea="São José" pageUrl="https://grupothor.grupoabraao.com.br/pintor-em-sao-jose-sc" />
      <Header />
      
      {/* Hero Section */}
      <section id="inicio" className="pt-4 md:pt-20 pb-12 md:pb-20 bg-gradient-to-br from-blue-50 to-white font-inter">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div className="animate-fade-in">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-poppins text-gray-900 mb-3 md:mb-4 leading-tight">
                <span className="text-thor-blue">Pintor</span> em<br/>
                São José
              </h1>

              <p className="text-base md:text-lg text-gray-600 mb-4 md:mb-6 leading-relaxed">
                <strong>15 anos de experiência</strong> em pintura residencial e comercial com qualidade garantida.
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
                  onClick={handleCallClick}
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
                  src="/imagens/pintor/empresa-de-pintor.jpg" 
                  alt="Pintor profissional do Grupo Thor trabalhando em São José"
                  className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
                  loading="lazy"
                />
                <div className="absolute -top-6 -right-6 bg-thor-orange text-white p-4 rounded-xl shadow-lg">
                  <div className="text-center">
                    <p className="text-xl font-bold">500+</p>
                    <p className="text-xs">Clientes</p>
                  </div>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-thor-blue">15+</p>
                    <p className="text-sm text-gray-600">Anos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Serviços de Pintura em São José
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos serviços completos de pintura em São José, 
              com profissionais qualificados e equipamentos modernos.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-left space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                        <CheckCircle className="text-thor-orange mr-2" size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Por que Escolher o Grupo Thor para Pintura?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Somos referência em serviços de pintura em São José, 
              com qualidade comprovada e atendimento diferenciado.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-thor-orange text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Star size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">15 Anos de Experiência</h3>
              <p className="text-gray-600">
                Tradição e confiança em serviços de pintura em São José
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-thor-orange text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Garantia Total</h3>
              <p className="text-gray-600">
                Garantia completa em todos os serviços de pintura
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-thor-orange text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Profissionais Certificados</h3>
              <p className="text-gray-600">
                Equipe qualificada e especializada em pintura
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-thor-orange text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Qualidade Garantida</h3>
              <p className="text-gray-600">
                Compromisso com excelência em cada projeto
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4" style={{ backgroundColor: '#2962FF' }}>
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Precisa de Pintor em São José?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Entre em contato agora mesmo e solicite seu orçamento gratuito!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handleCallClick}
              className="bg-thor-orange hover:bg-orange-600 text-white px-8 py-4 text-lg font-semibold"
            >
              <Phone className="mr-2" size={20} />
              (48) 99180-6902
            </Button>
            <Button 
              onClick={handleWhatsAppClick}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold"
            >
              <MessageCircle className="mr-2" size={20} />
              WhatsApp Orçamento
            </Button>
          </div>
        </div>
      </section>

      <FooterPintor />
      <WhatsAppFloat />
    </div>
  );
};

export default PintorSaoJose;

