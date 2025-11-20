import Header from '@/components/Header';
import FooterPedreiro from '@/components/FooterPedreiro';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import JSONLD from '@/components/JSONLD';
import { Phone, Wrench, Shield, Clock, CheckCircle, Star, Award, Users, Home, Settings, MapPin, MessageCircle, Hammer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { trackWhatsAppClick } from '@/lib/gtm';

const PedreiroSaoJose = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5548991806902?text=Olá! Quero orçamento de serviços de pedreiro em São José.';
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'page_cta',
      service_type: 'pedreiro',
      location: 'sao-jose',
      page_path: '/pedreiro-em-sao-jose-sc',
      page_type: 'landing_page',
    });
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5548991806902';
  };

  const services = [
    {
      icon: <Hammer className="text-thor-orange" size={32} />,
      title: "Construção Civil",
      description: "Construções residenciais e comerciais completas com qualidade e segurança garantidas.",
      features: [
        "Fundações e estruturas",
        "Alvenaria e acabamentos",
        "Reformas completas",
        "Garantia do serviço"
      ]
    },
    {
      icon: <Home className="text-thor-blue" size={32} />,
      title: "Reformas Residenciais",
      description: "Reformas de casas e apartamentos com planejamento completo e execução profissional.",
      features: [
        "Reformas de banheiro",
        "Reformas de cozinha",
        "Pintura e acabamentos",
        "Garantia do serviço"
      ]
    },
    {
      icon: <Settings className="text-green-600" size={32} />,
      title: "Acabamentos",
      description: "Serviços de acabamento em gesso, pintura, azulejos e revestimentos diversos.",
      features: [
        "Gesso e sancas",
        "Pintura interna e externa",
        "Azulejos e porcelanatos",
        "Garantia do serviço"
      ]
    },
    {
      icon: <Wrench className="text-purple-600" size={32} />,
      title: "Pequenos Reparos",
      description: "Reparos em alvenaria, reboco, pintura e pequenas reformas com rapidez e qualidade.",
      features: [
        "Reparos de reboco",
        "Troca de azulejos",
        "Pintura de retoque",
        "Garantia do serviço"
      ]
    },
    {
      icon: <Shield className="text-red-600" size={32} />,
      title: "Estruturas",
      description: "Construção de estruturas, muros, calçadas e obras de alvenaria estrutural.",
      features: [
        "Muros e cercas",
        "Calçadas e passeios",
        "Estruturas de concreto",
        "Garantia do serviço"
      ]
    },
    {
      icon: <Award className="text-yellow-600" size={32} />,
      title: "Consultoria",
      description: "Consultoria técnica para projetos de construção e reforma com orçamento detalhado.",
      features: [
        "Projetos personalizados",
        "Orçamentos detalhados",
        "Acompanhamento técnico",
        "Garantia do serviço"
      ]
    }
  ];

  const whyChooseUs = [
    {
      icon: <Users className="text-thor-blue" size={32} />,
      title: "Profissionais Certificados",
      description: "Equipe formada por pedreiros certificados e com ampla experiência em construção civil."
    },
    {
      icon: <Shield className="text-green-600" size={32} />,
      title: "Garantia Total",
      description: "Todos os nossos serviços possuem garantia de qualidade. Sua satisfação é nossa prioridade."
    },
    {
      icon: <Award className="text-thor-orange" size={32} />,
      title: "15 Anos de Experiência",
      description: "Tradição e confiança em serviços de pedreiro em São José."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Pedreiro em São José - Grupo Thor"
        description="Pedreiro em São José. Serviços de construção civil, reformas residenciais e comerciais, acabamentos e reparos. 15 anos de experiência com qualidade garantida."
        keywords="pedreiro sao jose, pedreiro residencial sao jose, pedreiro comercial sao jose, construcao civil sao jose, reformas sao jose"
        canonicalUrl="/pedreiro-em-sao-jose-sc"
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
                <span className="text-thor-blue">Pedreiro</span> em<br/>
                São José
              </h1>

              <p className="text-base md:text-lg text-gray-600 mb-4 md:mb-6 leading-relaxed">
                <strong>15 anos de experiência</strong> em construções, reformas e acabamentos com qualidade garantida.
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
                  src="/imagens/pedreiro/Empresa-de-Reformas-Grupo Thor (13).jpg" 
                  alt="Pedreiro do Grupo Thor trabalhando em São José"
                  className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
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
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Nossos <span className="text-thor-blue">Serviços</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos serviços completos de pedreiro em São José com qualidade e segurança garantidas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4 text-center">
                    {service.description}
                  </CardDescription>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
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

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Por que escolher o <span className="text-thor-orange">Grupo Thor</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Somos referência em serviços de pedreiro em São José há mais de 15 anos
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto mb-6 w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-6">
                Sobre o <span className="text-thor-orange">Grupo Thor</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                O <strong>Grupo Thor</strong> é uma empresa especializada em serviços de pedreiro em São José. 
                Nossa equipe de profissionais trabalha com dedicação e qualidade para entregar o melhor resultado.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-thor-orange" />
                  <span className="text-gray-700">15 anos de experiência em São José</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-thor-orange" />
                  <span className="text-gray-700">Equipe especializada e qualificada</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-thor-orange" />
                  <span className="text-gray-700">Garantia total em todos os serviços</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-thor-orange" />
                  <span className="text-gray-700">Orçamento gratuito e sem compromisso</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={handlePhoneClick}
                  className="bg-thor-orange hover:bg-thor-orange/90 px-8 py-4 text-lg font-bold"
                >
                  <Phone className="mr-2" size={20} />
                  LIGAR AGORA
                </Button>
                <Button 
                  onClick={handleWhatsAppClick}
                  className="bg-green-600 hover:bg-green-700 px-8 py-4 text-lg font-bold"
                >
                  <MessageCircle className="mr-2" size={20} />
                  WHATSAPP
                </Button>
              </div>
            </div>

            <div className="relative">
              <img 
                src="/imagens/pedreiro/Empresa-de-Reformas-Grupo Thor (5).jpg" 
                alt="Pedreiro Grupo Thor em São José"
                className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              O que nossos <span className="text-thor-blue">clientes</span> dizem
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Depoimentos de clientes satisfeitos com nossos serviços de pedreiro em São José
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "Excelente trabalho! Reformaram minha casa com qualidade e pontualidade. Recomendo!"
                </p>
                <div className="font-semibold text-gray-900">Carlos Silva</div>
                <div className="text-sm text-gray-500">Campinas - São José</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "Profissionais muito competentes. Fizeram a construção da minha casa perfeitamente."
                </p>
                <div className="font-semibold text-gray-900">Maria Santos</div>
                <div className="text-sm text-gray-500">Kobrasol - São José</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "Equipe muito profissional! Resolveram o problema estrutural com qualidade e rapidez."
                </p>
                <div className="font-semibold text-gray-900">João Costa</div>
                <div className="text-sm text-gray-500">Barreiros - São José</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Entre em <span className="text-thor-orange">Contato</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Precisa de um pedreiro em São José? Entre em contato conosco agora mesmo!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mx-auto mb-6 w-16 h-16 bg-thor-orange rounded-full flex items-center justify-center">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Telefone</h3>
              <p className="text-gray-600">(48) 99180-6902</p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
                <MessageCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">WhatsApp</h3>
              <p className="text-gray-600">(48) 99180-6902</p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 w-16 h-16 bg-thor-blue rounded-full flex items-center justify-center">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Localização</h3>
              <p className="text-gray-600">São José - SC</p>
            </div>
          </div>
        </div>
      </section>

      <FooterPedreiro />
      <WhatsAppFloat />
    </div>
  );
};

export default PedreiroSaoJose;
