import { Phone, MessageCircle, Clock, Users, Shield, CheckCircle, Wrench, Droplets, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import FooterEncanador from '@/components/FooterEncanador';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import JSONLD from '@/components/JSONLD';

const EncanadorGuardaEmbau = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5548991806902?text=Olá! Quero orçamento de serviços de encanador na Guarda do Embaú, Palhoça.', '_blank');
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5548991806902';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title="Encanador na Guarda do Embaú - Palhoça | Grupo Thor"
        description="Encanador profissional na Guarda do Embaú, Palhoça. Atendimento 24h para emergências hidráulicas, desentupimentos e reparos. Orçamento gratuito!"
        keywords="encanador Guarda do Embaú, encanador Palhoça, desentupimento Guarda do Embaú, emergência hidráulica Palhoça"
      />
      <JSONLD />

      
      <Header />

      {/* Hero Section */}
      <section className="py-20 text-white" style={{backgroundColor: '#2962FF'}}>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in">
              <h1 className="text-4xl lg:text-5xl font-bold font-poppins mb-6">
                Encanador na <span className="text-thor-orange">Guarda do Embaú</span>
              </h1>
              <p className="text-xl mb-8 leading-relaxed">
                Serviços de encanador profissional na Guarda do Embaú, Palhoça. 
                Atendimento 24 horas para emergências hidráulicas, desentupimentos e reparos.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button 
                  onClick={handlePhoneClick}
                  className="bg-thor-orange hover:bg-thor-orange/90 px-8 py-4 text-lg font-bold"
                >
                  <Phone className="mr-2" size={20} />
                  LIGAR AGORA: (47) 99669-2488
                </Button>
                <Button 
                  onClick={handleWhatsAppClick}
                  className="bg-green-600 hover:bg-green-700 px-8 py-4 text-lg font-bold"
                >
                  <MessageCircle className="mr-2" size={20} />
                  WHATSAPP ORÇAMENTO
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
                  src="/imagens/encanador/2e9ce706-b149-4ea6-bceb-972d0b92508e.png" 
                  alt="Encanador do Grupo Thor trabalhando na Guarda do Embaú, Palhoça"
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
              Serviços de <span className="text-thor-blue">Encanador</span> na Guarda do Embaú
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Atendemos todos os bairros da Guarda do Embaú com serviços especializados de encanador
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/encanador/37dbd6fd-60fe-46bf-8fba-c731672b2094.png" 
                  alt="Desentupimento na Guarda do Embaú"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Desentupimento</h3>
                <p className="text-gray-600 text-sm">Desentupimento profissional na Guarda do Embaú com equipamentos modernos</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/encanador/4f53e09e-b181-4ab3-b37e-b178bb36d6a7.png" 
                  alt="Reparo de vazamento na Guarda do Embaú"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Reparo de Vazamento</h3>
                <p className="text-gray-600 text-sm">Reparo e manutenção de vazamentos na Guarda do Embaú com qualidade</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/imagens/encanador/c69c3910-1e08-4056-aa7b-6b946e0ae14f.png" 
                  alt="Instalação hidráulica na Guarda do Embaú"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Instalação Hidráulica</h3>
                <p className="text-gray-600 text-sm">Instalações hidráulicas completas na Guarda do Embaú</p>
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
                Sobre o <span className="text-thor-orange">Grupo Thor</span> na Guarda do Embaú
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                O <strong>Grupo Thor</strong> é uma empresa especializada em serviços de encanador na Guarda do Embaú, Palhoça. 
                Nossa equipe de profissionais trabalha com dedicação e qualidade para entregar o melhor resultado.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-thor-orange" />
                  <span className="text-gray-700">15 anos de experiência na Guarda do Embaú</span>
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
                  <span className="text-gray-700">Atendimento 24 horas na Guarda do Embaú</span>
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
                src="/imagens/encanador/2e9ce706-b149-4ea6-bceb-972d0b92508e.png" 
                alt="Encanador Grupo Thor na Guarda do Embaú"
                className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="py-20 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 font-poppins">🚨 EMERGÊNCIA HIDRÁULICA NA GUARDA DO EMBAÚ?</h3>
          <p className="text-xl mb-8 opacity-90">
            Vazamentos, entupimentos graves ou qualquer problema hidráulico urgente na Guarda do Embaú? 
            <br className="hidden sm:block" />
            Ligamos e atendemos imediatamente!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handlePhoneClick}
              className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 text-lg font-bold"
            >
              <Phone className="mr-2" size={20} />
              LIGUE AGORA: (47) 99669-2488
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
      </section>

      <FooterEncanador />
      <WhatsAppFloat />
    </div>
  );
};

export default EncanadorGuardaEmbau;
