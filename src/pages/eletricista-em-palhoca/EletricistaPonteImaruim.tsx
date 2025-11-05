import { Phone, MessageCircle, Clock, Users, Shield, CheckCircle, Wrench, Droplets, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import FooterEletricista from '@/components/FooterEletricista';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import JSONLD from '@/components/JSONLD';

const EletricistaPonteImaruim = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5548991806902?text=Olá¡! Quero orçamento de serviços de eletricista na Ponte do Imaruim, Palhoça.', '_blank');
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5548991806902';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title="Eletricista na Ponte do Imaruim - Palhoça | Grupo Thor"
        description="Eletricista profissional na Ponte do Imaruim, Palhoça. Atendimento 24h para emergáªncias elá©tricas, Instalações e manutençáo. orçamento gratuito!"
        keywords="eletricista Ponte do Imaruim, eletricista Palhoça, instalaçáo elá©trica Ponte do Imaruim, emergáªncia elá©trica Palhoça"
      />
      <JSONLD />

      
      <Header />

      {/* Hero Section */}
      <section className="py-20 text-white" style={{backgroundColor: '#2962FF'}}>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in">
              <h1 className="text-4xl lg:text-5xl font-bold font-poppins mb-6">
                Eletricista na <span className="text-thor-orange">Ponte do Imaruim</span>
              </h1>
              <p className="text-xl mb-8 leading-relaxed">
                serviços de eletricista profissional na Ponte do Imaruim, Palhoça. 
                Atendimento 24 horas para emergáªncias elá©tricas, Instalações e manutençáo.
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
                  src="/imagens/eletricista/Eletricista em Balneario Camboriu - manutençáo Rapida (4).JPG" 
                  alt="Eletricista do Grupo Thor trabalhando na Ponte do Imaruim, Palhoça"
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
              serviços de <span className="text-thor-blue">Eletricista</span> na Ponte do Imaruim
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Atendemos todos os bairros da Ponte do Imaruim com serviços especializados de eletricista
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/eletricista/Eletricista em Balneario Camboriu - manutençáo Rapida (6).JPG" 
                  alt="instalaçáo elá©trica na Ponte do Imaruim"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">instalaçáo Elá©trica</h3>
                <p className="text-gray-600 text-sm">Instalações elá©tricas completas na Ponte do Imaruim</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/eletricista/Eletricista em Balneario Camboriu - manutençáo Rapida (7).jpg" 
                  alt="manutençáo elá©trica na Ponte do Imaruim"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">manutençáo Elá©trica</h3>
                <p className="text-gray-600 text-sm">manutençáo preventiva e corretiva na Ponte do Imaruim</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/eletricista/Eletricista em Balneario Camboriu - manutençáo Rapida (8).jpg" 
                  alt="Emergáªncias elá©tricas na Ponte do Imaruim"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Emergáªncias Elá©tricas</h3>
                <p className="text-gray-600 text-sm">Atendimento 24h para emergáªncias na Ponte do Imaruim</p>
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
                O <strong>Grupo Thor</strong> á© uma empresa especializada em serviços de eletricista na Ponte do Imaruim, Palhoça. 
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
                src="/imagens/eletricista/Eletricista em Balneario Camboriu - manutençáo Rapida (9).jpg" 
                alt="Eletricista Grupo Thor na Ponte do Imaruim"
                className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="py-20 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 font-poppins">ðŸš¨ EMERGáŠNCIA ELá‰TRICA NA PONTE DO IMARUIM?</h3>
          <p className="text-xl mb-8 opacity-90">
            Curto-circuito, falta de energia ou qualquer problema elá©trico urgente na Ponte do Imaruim? 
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

      <FooterEletricista />
      <WhatsAppFloat />
    </div>
  );
};

export default EletricistaPonteImaruim;
