import Header from '@/components/Header';
import FooterServico from '@/components/FooterServico';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import { Phone, Wrench, Shield, Clock, CheckCircle, Star, Award, Users, MessageCircle, Hammer, Settings, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const ServicoBairro = () => {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá! Quero orçamento de [SERVIÇO] no [BAIRRO], Palhoça.");
    window.open(`https://wa.me/5547996692488?text=${message}`, '_blank');
  };

  const handleCallClick = () => {
    window.location.href = 'tel:+5547996692488';
  };

  // SERVICOS ESPECÍFICOS DO NEGÓCIO - PERSONALIZAR CONFORME NECESSÁRIO
  const services = [
    {
      icon: <Wrench className="text-thor-orange" size={32} />,
      title: "Serviço Principal",
      description: "Descrição específica do serviço principal.",
      features: [
        "Feature específica 1",
        "Feature específica 2", 
        "Feature específica 3",
        "Feature específica 4"
      ]
    },
    {
      icon: <Hammer className="text-thor-orange" size={32} />,
      title: "Serviço Secundário",
      description: "Descrição específica do serviço secundário.",
      features: [
        "Feature específica 1",
        "Feature específica 2",
        "Feature específica 3",
        "Feature específica 4"
      ]
    },
    {
      icon: <Settings className="text-thor-orange" size={32} />,
      title: "Serviço Terciário",
      description: "Descrição específica do serviço terciário.",
      features: [
        "Feature específica 1",
        "Feature específica 2",
        "Feature específica 3",
        "Feature específica 4"
      ]
    },
    {
      icon: <Home className="text-thor-orange" size={32} />,
      title: "Serviço Quaternário",
      description: "Descrição específica do serviço quaternário.",
      features: [
        "Feature específica 1",
        "Feature específica 2",
        "Feature específica 3",
        "Feature específica 4"
      ]
    }
  ];

  // BENEFÍCIOS PADRONIZADOS - MANTER CONSISTENTE
  const benefits = [
    {
      icon: <Clock className="text-thor-orange" size={24} />,
      title: "Atendimento 24h",
      description: "Disponibilidade total para emergências"
    },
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
      description: "Tradição e confiança em Palhoça"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SEO ESPECÍFICO - PERSONALIZAR PARA CADA BAIRRO */}
      <SEO 
        title="[SERVIÇO] no [BAIRRO], Palhoça - Grupo Thor"
        description="Serviços de [SERVIÇO] no [BAIRRO], Palhoça. [DESCRIÇÃO ESPECÍFICA]. Atendimento 24h com garantia total."
        keywords="[SERVIÇO] [BAIRRO] Palhoça, [SERVIÇO] [BAIRRO], [SERVIÇO] [BAIRRO] Palhoça"
      />
      
      <Header />
      
      {/* HERO SECTION COM FUNDO AZUL PADRONIZADO */}
      <section className="relative py-20 px-4" style={{ backgroundColor: '#2962FF' }}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h1 className="text-5xl font-bold mb-6">
              <span className="text-thor-orange">[SERVIÇO]</span><br />
              <span className="text-gray-200">no [BAIRRO]</span>
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Serviços completos de [SERVIÇO] no [BAIRRO], Palhoça. 
              [DESCRIÇÃO ESPECÍFICA] com 15 anos de experiência.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                onClick={handleCallClick}
                className="bg-thor-orange hover:bg-orange-600 text-white px-8 py-4 text-lg font-semibold"
              >
                <Phone className="mr-2" size={20} />
                LIGAR AGORA
              </Button>
              <Button 
                onClick={handleWhatsAppClick}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold"
              >
                <MessageCircle className="mr-2" size={20} />
                WhatsApp Orçamento
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center text-gray-200">
                  {benefit.icon}
                  <div className="ml-3">
                    <h3 className="font-semibold">{benefit.title}</h3>
                    <p className="text-sm text-gray-300">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            {/* IMAGEM ESPECÍFICA - PERSONALIZAR CAMINHO */}
            <img 
              src="/imagens/[PASTA_IMAGENS]/imagem-principal.jpg" 
              alt="[SERVIÇO] no [BAIRRO], Palhoça - Grupo Thor"
              className="rounded-lg shadow-2xl w-full h-auto"
            />
            <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 p-3 rounded-lg">
              <p className="text-thor-orange font-bold text-sm">24h Atendimento</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Serviços de [SERVIÇO] no [BAIRRO]
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos serviços completos de [SERVIÇO] no [BAIRRO], 
              Palhoça, com profissionais qualificados e equipamentos modernos.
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

      {/* WHY CHOOSE US SECTION */}
      <section className="py-20 px-4 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Por que Escolher o Grupo Thor no [BAIRRO]?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Somos referência em serviços de [SERVIÇO] no [BAIRRO], 
              Palhoça, com qualidade comprovada e atendimento diferenciado.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-thor-orange text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Star size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">15 Anos de Experiência</h3>
              <p className="text-gray-600">
                Tradição e confiança em serviços de [SERVIÇO] no [BAIRRO]
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-thor-orange text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Garantia Total</h3>
              <p className="text-gray-600">
                Garantia completa em todos os serviços prestados no [BAIRRO]
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-thor-orange text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Atendimento 24h</h3>
              <p className="text-gray-600">
                Disponibilidade total para emergências no [BAIRRO]
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-thor-orange text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Profissionais Certificados</h3>
              <p className="text-gray-600">
                Equipe qualificada e especializada em [SERVIÇO]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-4" style={{ backgroundColor: '#2962FF' }}>
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Precisa de [SERVIÇO] no [BAIRRO]?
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
              (47) 99669-2488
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

      <FooterServico />
      <WhatsAppFloat />
    </div>
  );
};

export default ServicoBairro;
