import { useState } from 'react';
import { Phone, MapPin, Clock, Star, CheckCircle, Wrench, Shield, Users, Award } from 'lucide-react';
import Header from '@/components/Header';
import FooterEncanador from '@/components/FooterEncanador';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import JSONLD from '@/components/JSONLD';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const EncanadorCentro = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5548991806902?text=Olá¡! Quero oré§amento de servié§os de encanador no Centro de Palhoé§a.';
    
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      window.location.href = whatsappUrl;
    } else {
      window.open(whatsappUrl, '_blank');
    }
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5548991806902';
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Encanador no Centro de Palhoé§a - Grupo Thor"
        description="Encanador no Centro de Palhoé§a. Servié§os de encanador residencial e comercial, desentupimento e manutené§é£o hidré¡ulica. 15 anos de experiéªncia com qualidade garantida."
        keywords="encanador centro palhoca, encanador residencial centro palhoca, encanador comercial centro palhoca, desentupimento centro palhoca, encanador centro"
        canonicalUrl="/encanador-no-centro-de-palhoca"
      />
      <JSONLD />

      
      <Header />

      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-20 bg-gradient-to-br from-thor-orange/10 to-white font-inter">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins mb-6 leading-tight">
                <span className="text-thor-orange">Encanador</span><br/>
                <span className="text-gray-600">no Centro de Palhoé§a</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                <strong>Grupo Thor</strong> - Encanador no Centro de Palhoé§a com 
                <span className="text-thor-orange font-semibold"> 15 anos de experiéªncia</span>. 
                Servié§os de encanador residencial e comercial com qualidade garantida.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button 
                  onClick={handlePhoneClick}
                  className="bg-thor-orange hover:bg-thor-orange/90 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <Phone className="mr-2" size={20} />
                  LIGAR AGORA
                </Button>
                <Button 
                  onClick={handleWhatsAppClick}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <Phone className="mr-2" size={20} />
                  WhatsApp Oré§amento
                </Button>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Clock className="text-thor-orange" size={16} />
                  <span>Atendimento 24h</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="text-thor-blue" size={16} />
                  <span>Garantia Total</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="text-green-600" size={16} />
                  <span>Profissionais Certificados</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="text-2xl font-bold text-thor-orange">15+</div>
                  <div className="text-sm">Anos de Experiéªncia</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="text-2xl font-bold text-thor-blue">500+</div>
                  <div className="text-sm">Servié§os Realizados</div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="animate-slide-in">
              <div className="relative">
                <img 
                  src="/imagens/encanador/c69c3910-1e08-4056-aa7b-6b946e0ae14f.png" 
                  alt="Encanador do Grupo Thor trabalhando no Centro de Palhoé§a"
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
              Nossos <span className="text-thor-orange">Servié§os</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Solué§éµes completas em hidré¡ulica para residéªncias e empresas no Centro de Palhoé§a
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <Wrench className="text-thor-orange" size={48} />
                </div>
                <CardTitle className="text-xl font-semibold">Encanador Residencial</CardTitle>
                <p className="text-gray-600">Servié§os de encanador para residéªncias com materiais de qualidade.</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={16} />
                    <span className="text-sm text-gray-700">Instalaé§é£o de torneiras e registros</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={16} />
                    <span className="text-sm text-gray-700">Reparo de vazamentos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={16} />
                    <span className="text-sm text-gray-700">Desentupimento de pias e ralos</span>
                  </li>
                </ul>
                <Button 
                  onClick={handleWhatsAppClick}
                  className="w-full bg-thor-orange hover:bg-thor-orange/90 text-white"
                >
                  Solicitar Oré§amento
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <Shield className="text-thor-blue" size={48} />
                </div>
                <CardTitle className="text-xl font-semibold">Encanador Predial</CardTitle>
                <p className="text-gray-600">Servié§os de encanador para edifé­cios comerciais e industriais.</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={16} />
                    <span className="text-sm text-gray-700">Sistemas hidré¡ulicos complexos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={16} />
                    <span className="text-sm text-gray-700">Bombas e pressurizadores</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={16} />
                    <span className="text-sm text-gray-700">Instalaé§éµes comerciais</span>
                  </li>
                </ul>
                <Button 
                  onClick={handleWhatsAppClick}
                  className="w-full bg-thor-orange hover:bg-thor-orange/90 text-white"
                >
                  Solicitar Oré§amento
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <Award className="text-green-600" size={48} />
                </div>
                <CardTitle className="text-xl font-semibold">Desentupimento</CardTitle>
                <p className="text-gray-600">Servié§os de desentupimento com equipamentos modernos.</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={16} />
                    <span className="text-sm text-gray-700">Desentupimento de esgotos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={16} />
                    <span className="text-sm text-gray-700">Limpeza de caixas d'é¡gua</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={16} />
                    <span className="text-sm text-gray-700">Hidrojateamento</span>
                  </li>
                </ul>
                <Button 
                  onClick={handleWhatsAppClick}
                  className="w-full bg-thor-orange hover:bg-thor-orange/90 text-white"
                >
                  Solicitar Oré§amento
                </Button>
              </CardContent>
            </Card>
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
                O <strong>Grupo Thor</strong> é© uma empresa especializada em servié§os de encanador no Centro de Palhoé§a. 
                Nossa equipe de profissionais trabalha com dedicaé§é£o e qualidade para entregar o melhor resultado.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600" size={24} />
                  <span className="text-gray-700 font-semibold">15 anos de experiéªncia no Centro</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="text-thor-blue" size={24} />
                  <span className="text-gray-700 font-semibold">Garantia de qualidade</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="text-thor-orange" size={24} />
                  <span className="text-gray-700 font-semibold">Atendimento 24 horas no Centro</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={handleWhatsAppClick}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg"
                >
                  <Phone className="mr-2" size={20} />
                  WhatsApp
                </Button>
                <Button 
                  onClick={handlePhoneClick}
                  className="bg-thor-orange hover:bg-thor-orange/90 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg"
                >
                  <Phone className="mr-2" size={20} />
                  Ligar Agora
                </Button>
              </div>
            </div>

            {/* Image and Stats */}
            <div>
              <div className="relative mb-8">
                <img 
                  src="/imagens/encanador/2e9ce706-b149-4ea6-bceb-972d0b92508e.png" 
                  alt="Equipe de encanadores do Grupo Thor trabalhando no Centro de Palhoé§a"
                  className="w-full h-[350px] object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute inset-0 bg-thor-orange bg-opacity-20 rounded-2xl"></div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-thor-orange/10 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-thor-orange">15+</p>
                  <p className="text-sm text-gray-600">Anos de Experiéªncia</p>
                </div>
                <div className="bg-thor-blue/10 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-thor-blue">500+</p>
                  <p className="text-sm text-gray-600">Servié§os Realizados</p>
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-thor-orange to-thor-orange/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 font-poppins">ðŸ  PRECISA DE SERVIé‡OS DE ENCANADOR NO CENTRO?</h3>
          <p className="text-xl mb-8 opacity-90">
            Entre em contato conosco e receba um oré§amento gratuito. Atendimento ré¡pido e profissional no Centro de Palhoé§a.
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
              WHATSAPP ORé‡AMENTO
            </Button>
          </div>
        </div>
      </section>

      <FooterEncanador />
      <WhatsAppFloat />
    </div>
  );
};

export default EncanadorCentro;

