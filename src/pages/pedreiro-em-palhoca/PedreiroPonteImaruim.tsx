import { Phone, MessageCircle, Clock, Users, Shield, CheckCircle, Wrench, Droplets, Zap, Hammer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import FooterPedreiro from '@/components/FooterPedreiro';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import JSONLD from '@/components/JSONLD';

const PedreiroPonteImaruim = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5548991806902?text=Olá¡! Quero orçamento de serviços de pedreiro na Ponte do Imaruim, Palhoça.', '_blank');
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5548991806902';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title="Pedreiro na Ponte do Imaruim - Palhoça | Grupo Thor"
        description="Pedreiro profissional na Ponte do Imaruim, Palhoça. Atendimento 24h para construá§á£o civil, reformas e acabamentos. orçamento gratuito!"
        keywords="pedreiro Ponte do Imaruim, pedreiro Palhoça, construá§á£o civil Ponte do Imaruim, reformas Palhoça"
      />
      <JSONLD />

      
      <Header />

      {/* Hero Section */}
      <section className="py-20 text-white" style={{backgroundColor: '#2962FF'}}>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in">
              <h1 className="text-4xl lg:text-5xl font-bold font-poppins mb-6">
                Pedreiro na <span className="text-thor-orange">Ponte do Imaruim</span>
              </h1>
              <p className="text-xl mb-8 leading-relaxed">
                serviços de pedreiro profissional na Ponte do Imaruim, Palhoça. 
                Atendimento 24 horas para construá§á£o civil, reformas e acabamentos.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button 
                  onClick={handlePhoneClick}
                  className="bg-thor-orange hover:bg-thor-orange/90 px-8 py-4 text-lg font-bold"
                >
                  <Phone className="mr-2" size={20} />
                  LIGAR AGORA: (48) 99180-6902
                </Button>
                <Button 
                  onClick={handleWhatsAppClick}
                  className="bg-green-600 hover:bg-green-700 px-8 py-4 text-lg font-bold"
                >
                  <MessageCircle className="mr-2" size={20} />
                  WHATSAPP ORá‡AMENTO
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <Clock className="mx-auto mb-2 text-thor-orange" size={24} />
                  <p className="text-sm font-semibold">24h</p>
                </div>
                <div className="text-center">
                  <Shield className="mx-auto mb-2 text-thor-orange" size={24} />
                  <p className="text-sm font-semibold">Garantia</p>
                </div>
                <div className="text-center">
                  <Users className="mx-auto mb-2 text-thor-orange" size={24} />
                  <p className="text-sm font-semibold">Certificados</p>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="animate-slide-in">
              <div className="relative">
                <img 
                  src="/imagens/pedreiro/41494.jpg" 
                  alt="Pedreiro do Grupo Thor trabalhando na Ponte do Imaruim, Palhoça"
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
              serviços de <span className="text-thor-blue">Pedreiro</span> na Ponte do Imaruim
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Atendemos todos os bairros da Ponte do Imaruim com serviços especializados de pedreiro
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/pedreiro/bd8ac181-cccb-480e-85de-a856b4038288.png" 
                  alt="Construá§á£o civil na Ponte do Imaruim"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Construá§á£o Civil</h3>
                <p className="text-gray-600 text-sm">Construá§áµes residenciais e comerciais na Ponte do Imaruim</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/pedreiro/GrupoThor6.jpg" 
                  alt="Reformas na Ponte do Imaruim"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Reformas</h3>
                <p className="text-gray-600 text-sm">Reformas completas de casas e apartamentos na Ponte do Imaruim</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/pedreiro/empresa-de-Reformas-Grupo Thor (13).jpg" 
                  alt="Acabamentos na Ponte do Imaruim"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Acabamentos</h3>
                <p className="text-gray-600 text-sm">Gesso, pintura e revestimentos na Ponte do Imaruim</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-6">
                Sobre o <span className="text-thor-orange">Grupo Thor</span> na Ponte do Imaruim
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                O <strong>Grupo Thor</strong> á© uma empresa especializada em serviços de pedreiro na Ponte do Imaruim, Palhoça. 
                Nossa equipe de profissionais trabalha com dedicaá§á£o e qualidade para entregar o melhor resultado.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-thor-orange" />
                  <span className="text-gray-700">15 anos de experiência na Ponte do Imaruim</span>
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
                  <span className="text-gray-700">Atendimento 24 horas na Ponte do Imaruim</span>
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
                src="/imagens/pedreiro/empresa-de-Reformas-Grupo Thor (5).jpg" 
                alt="Pedreiro Grupo Thor na Ponte do Imaruim"
                className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="py-20 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 font-poppins">ðŸš¨ EMERGáŠNCIA EM OBRA NA PONTE DO IMARUIM?</h3>
          <p className="text-xl mb-8 opacity-90">
            Problemas estruturais, vazamentos ou qualquer emergáªncia em obra na Ponte do Imaruim? 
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
              WHATSAPP EMERGáŠNCIA
            </Button>
          </div>
        </div>
      </section>

      <FooterPedreiro />
      <WhatsAppFloat />
    </div>
  );
};

export default PedreiroPonteImaruim;
