import Header from '@/components/Header';
import FooterMaridoAluguel from '@/components/FooterMaridoAluguel';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import JSONLD from '@/components/JSONLD';
import { Phone, Wrench, Shield, Clock, CheckCircle, Star, Award, Users, Droplets, Zap, Home, Settings, MapPin, MessageCircle, Hammer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const MaridoAluguelPonteImaruim = () => {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá¡! Quero orçamento de marido de aluguel na Ponte do Imaruim, Palhoça.");
    window.open(`https://wa.me/5548991806902?text=${message}`, '_blank');
  };

  const handleCallClick = () => {
    window.location.href = 'tel:+5548991806902';
  };

  const services = [
    {
      icon: <Wrench className="text-thor-orange" size={32} />,
      title: "Reparos Gerais",
      description: "Reparos diversos em casa, apartamento e escritá³rio com qualidade e rapidez garantidas.",
      features: [
        "Reparos em má³veis",
        "instalaçáo de prateleiras",
        "Montagem de má³veis",
        "Reparos em portas e janelas"
      ]
    },
    {
      icon: <Hammer className="text-thor-orange" size={32} />,
      title: "Construá§á£o e Reforma",
      description: "serviços de construá§á£o e reforma com profissionais qualificados.",
      features: [
        "Pequenas reformas",
        "Construá§á£o de muros",
        "Reparos em estruturas",
        "Instalações diversas"
      ]
    },
    {
      icon: <Settings className="text-thor-orange" size={32} />,
      title: "Instalações",
      description: "instalaçáo de equipamentos e sistemas com garantia total.",
      features: [
        "instalaçáo de equipamentos",
        "Montagem de sistemas",
        "Configuraá§á£o de aparelhos",
        "Instalações elá©tricas bá¡sicas"
      ]
    },
    {
      icon: <Home className="text-thor-orange" size={32} />,
      title: "manutençáo Residencial",
      description: "manutençáo completa para sua residência com profissionais especializados.",
      features: [
        "manutençáo preventiva",
        "Reparos emergenciais",
        "manutençáo de equipamentos",
        "serviços de limpeza pá³s-obra"
      ]
    }
  ];

  const benefits = [
    {
      icon: <Clock className="text-thor-orange" size={24} />,
      title: "Atendimento 24h",
      description: "Disponibilidade total para emergáªncias"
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
      title: "15 Anos de experiência",
      description: "Tradiá§á£o e confianá§a em Palhoça"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title="Marido de Aluguel na Ponte do Imaruim, Palhoça - Grupo Thor"
        description="serviços de marido de aluguel na Ponte do Imaruim, Palhoça. Reparos, Instalações, construá§á£o e manutençáo residencial. Atendimento 24h com garantia total."
        keywords="marido de aluguel Ponte do Imaruim Palhoça, reparos Ponte do Imaruim, Instalações Ponte do Imaruim, manutençáo residencial Ponte do Imaruim, construá§á£o Ponte do Imaruim"
      />
      <JSONLD />

      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4" style={{ backgroundColor: '#2962FF' }}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h1 className="text-5xl font-bold mb-6">
              <span className="text-thor-orange">Marido de Aluguel</span><br />
              <span className="text-gray-200">na Ponte do Imaruim</span>
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              serviços completos de marido de aluguel na Ponte do Imaruim, Palhoça. 
              Reparos, Instalações, construá§á£o e manutençáo residencial com 15 anos de experiência.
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
                WhatsApp orçamento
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
            <img 
              src="/imagens/marido de aluguel/grupo thor - empresa de marido de aluguel (1).jpg" 
              alt="Marido de Aluguel na Ponte do Imaruim, Palhoça - Grupo Thor"
              className="rounded-lg shadow-2xl w-full h-auto"
            />
            <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 p-3 rounded-lg">
              <p className="text-thor-orange font-bold text-sm">24h Atendimento</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              serviços de Marido de Aluguel na Ponte do Imaruim
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos serviços completos de marido de aluguel na Ponte do Imaruim, 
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

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Por que Escolher o Grupo Thor na Ponte do Imaruim?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Somos referáªncia em serviços de marido de aluguel na Ponte do Imaruim, 
              Palhoça, com qualidade comprovada e atendimento diferenciado.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-thor-orange text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Star size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">15 Anos de experiência</h3>
              <p className="text-gray-600">
                Tradiá§á£o e confianá§a em serviços de marido de aluguel na Ponte do Imaruim
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-thor-orange text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Garantia Total</h3>
              <p className="text-gray-600">
                Garantia completa em todos os serviços prestados na Ponte do Imaruim
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-thor-orange text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Atendimento 24h</h3>
              <p className="text-gray-600">
                Disponibilidade total para emergáªncias na Ponte do Imaruim
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-thor-orange text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Profissionais Certificados</h3>
              <p className="text-gray-600">
                Equipe qualificada e especializada em marido de aluguel
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4" style={{ backgroundColor: '#2962FF' }}>
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Precisa de Marido de Aluguel na Ponte do Imaruim?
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
              WhatsApp orçamento
            </Button>
          </div>
        </div>
      </section>

      <FooterMaridoAluguel />
      <WhatsAppFloat />
    </div>
  );
};

export default MaridoAluguelPonteImaruim;
