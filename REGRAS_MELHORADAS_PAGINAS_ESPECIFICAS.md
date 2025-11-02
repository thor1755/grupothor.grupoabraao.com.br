# REGRAS MELHORADAS PARA CRIAÇÃO DE PÁGINAS ESPECÍFICAS

## 🚀 SISTEMA AUTOMATIZADO DE CRIAÇÃO DE PÁGINAS

### 📋 CHECKLIST OBRIGATÓRIO (NUNCA PULAR)

#### 1. **CRIAÇÃO DAS PÁGINAS ESPECÍFICAS**
- [ ] Criar página principal do serviço (ex: `Servico.tsx`)
- [ ] Criar 13 páginas específicas por bairro:
  - Centro, Ponte do Imaruim, Guarda do Embaú, Caminho Novo
  - Barra do Imaruim, Pachecos, Enseada, Pagani
  - Pedra Branca, Praia de Fora, Pontal, Bela Vista, Pinheira
- [ ] Usar template padronizado (ver seção TEMPLATE)
- [ ] Personalizar conteúdo para cada bairro

#### 2. **ATUALIZAÇÃO DO APP.TSX**
- [ ] Adicionar imports das 14 páginas (1 principal + 13 específicas)
- [ ] Adicionar 14 rotas específicas
- [ ] Seguir padrão de URL: `/servico-em-palhoca` e `/servico-no-bairro-palhoca`

#### 3. **ATUALIZAÇÃO DO SITEMAP.XML**
- [ ] Adicionar 14 entradas no sitemap
- [ ] Prioridade 0.9 para página principal, 0.8 para específicas
- [ ] Changefreq: weekly

#### 4. **CRIAÇÃO DO FOOTER ESPECÍFICO**
- [ ] Criar `FooterServico.tsx` com todos os links específicos
- [ ] Organizar em 3 colunas para melhor visualização
- [ ] Incluir informações de contato específicas

#### 5. **ATUALIZAÇÃO DO WHATSAPP FLOAT**
- [ ] Adicionar mensagens específicas para cada bairro
- [ ] Seguir padrão: "Olá! Quero orçamento de [serviço] no [bairro], Palhoça."

#### 6. **ATUALIZAÇÃO DO FOOTER HOME**
- [ ] Adicionar link do novo serviço na página home

---

## 📝 TEMPLATE PADRONIZADO PARA PÁGINAS ESPECÍFICAS

### ESTRUTURA OBRIGATÓRIA:
```typescript
// 1. IMPORTS PADRONIZADOS
import Header from '@/components/Header';
import FooterServico from '@/components/FooterServico';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import { Phone, Wrench, Shield, Clock, CheckCircle, Star, Award, Users, MessageCircle, Hammer, Settings, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

// 2. COMPONENTE PRINCIPAL
const ServicoBairro = () => {
  // 3. FUNÇÕES PADRONIZADAS
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá! Quero orçamento de [SERVIÇO] no [BAIRRO], Palhoça.");
    window.open(`https://wa.me/5547996692488?text=${message}`, '_blank');
  };

  const handleCallClick = () => {
    window.location.href = 'tel:+5547996692488';
  };

  // 4. SERVIÇOS PADRONIZADOS (adaptar conforme necessário)
  const services = [
    {
      icon: <Wrench className="text-thor-orange" size={32} />,
      title: "Serviço 1",
      description: "Descrição específica do serviço.",
      features: ["Feature 1", "Feature 2", "Feature 3", "Feature 4"]
    },
    // ... mais serviços
  ];

  // 5. BENEFÍCIOS PADRONIZADOS
  const benefits = [
    {
      icon: <Clock className="text-thor-orange" size={24} />,
      title: "Atendimento 24h",
      description: "Disponibilidade total para emergências"
    },
    // ... mais benefícios
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 6. SEO ESPECÍFICO */}
      <SEO 
        title="[SERVIÇO] no [BAIRRO], Palhoça - Grupo Thor"
        description="Serviços de [SERVIÇO] no [BAIRRO], Palhoça. [DESCRIÇÃO]. Atendimento 24h com garantia total."
        keywords="[SERVIÇO] [BAIRRO] Palhoça, [SERVIÇO] [BAIRRO], [SERVIÇO] [BAIRRO] Palhoça"
      />
      
      <Header />
      
      {/* 7. HERO SECTION COM FUNDO AZUL */}
      <section className="relative py-20 px-4" style={{ backgroundColor: '#2962FF' }}>
        {/* Conteúdo específico do bairro */}
      </section>

      {/* 8. SEÇÕES PADRONIZADAS */}
      {/* Services Section */}
      {/* Why Choose Us Section */}
      {/* CTA Section */}

      <FooterServico />
      <WhatsAppFloat />
    </div>
  );
};

export default ServicoBairro;
```

---

## 🎯 PADRÕES OBRIGATÓRIOS

### **URLs PADRONIZADAS:**
- Principal: `/servico-em-palhoca`
- Específicas: `/servico-no-bairro-palhoca` ou `/servico-na-bairro-palhoca`

### **TÍTULOS SEO PADRONIZADOS:**
- Principal: `[Serviço] em Palhoça - Grupo Thor`
- Específicas: `[Serviço] no [Bairro], Palhoça - Grupo Thor`

### **DESCRIÇÕES SEO PADRONIZADAS:**
- Principal: `Serviços de [serviço] em Palhoça. [descrição]. Atendimento 24h com garantia total.`
- Específicas: `Serviços de [serviço] no [bairro], Palhoça. [descrição]. Atendimento 24h com garantia total.`

### **KEYWORDS PADRONIZADAS:**
- Principal: `[serviço] Palhoça, [serviço] em Palhoça, [serviço] Palhoça SC`
- Específicas: `[serviço] [bairro] Palhoça, [serviço] [bairro], [serviço] [bairro] Palhoça`

### **FUNDO HERO PADRONIZADO:**
- Sempre usar: `style={{ backgroundColor: '#2962FF' }}`

### **ÍCONES VÁLIDOS (NUNCA USAR OUTROS):**
- `Wrench`, `Hammer`, `Shield`, `Clock`, `CheckCircle`, `Star`, `Award`, `Users`, `MessageCircle`, `Settings`, `Home`, `Phone`, `Droplets`, `Zap`, `MapPin`

---

## ⚡ PROCESSO ACELERADO PARA NOVOS SERVIÇOS

### **PASSO 1: PREPARAÇÃO**
1. Definir nome do serviço (ex: "pintor")
2. Definir pasta de imagens (ex: `public/imagens/pintor`)
3. Definir serviços específicos do negócio

### **PASSO 2: CRIAÇÃO EM LOTE**
1. **Criar todas as 14 páginas de uma vez** usando template
2. **Atualizar App.tsx** com todos os imports e rotas
3. **Atualizar sitemap.xml** com todas as URLs
4. **Criar FooterServico.tsx** com todos os links
5. **Atualizar WhatsAppFloat.tsx** com mensagens específicas
6. **Atualizar FooterHome.tsx** com link do serviço

### **PASSO 3: PERSONALIZAÇÃO**
1. Adaptar serviços específicos do negócio
2. Personalizar conteúdo para cada bairro
3. Ajustar imagens específicas
4. Verificar mensagens WhatsApp

---

## 🔧 SCRIPT DE VALIDAÇÃO AUTOMÁTICA

### **VERIFICAÇÕES OBRIGATÓRIAS:**
- [ ] Todas as 14 páginas criadas
- [ ] Todas as rotas no App.tsx
- [ ] Todas as URLs no sitemap.xml
- [ ] Footer específico criado
- [ ] WhatsApp atualizado
- [ ] Footer home atualizado
- [ ] Imagens específicas definidas
- [ ] SEO específico para cada bairro

---

## 📊 TEMPLATE DE DADOS PARA NOVOS SERVIÇOS

### **EXEMPLO: PINTOR**
```javascript
const servicoData = {
  nome: "pintor",
  nomeCompleto: "Pintor",
  pastaImagens: "public/imagens/pintor",
  servicos: [
    {
      icon: <Paintbrush className="text-thor-orange" size={32} />,
      title: "Pintura Residencial",
      description: "Pintura completa de casas e apartamentos.",
      features: ["Pintura interna", "Pintura externa", "Preparação de superfície", "Acabamento profissional"]
    },
    // ... mais serviços
  ],
  beneficios: [
    // Benefícios específicos do pintor
  ]
};
```

---

## ⚠️ REGRAS CRÍTICAS (NUNCA QUEBRAR)

1. **SEMPRE criar páginas específicas** - nunca usar páginas genéricas
2. **SEMPRE usar fundo azul** no hero (#2962FF)
3. **SEMPRE usar ícones válidos** do lucide-react
4. **SEMPRE personalizar conteúdo** para cada bairro
5. **SEMPRE atualizar todos os arquivos** (App.tsx, sitemap.xml, footer, WhatsApp)
6. **SEMPRE seguir padrões de URL** estabelecidos
7. **SEMPRE usar SEO específico** para cada bairro

---

## 🎯 RESULTADO ESPERADO

Após seguir estas regras, cada novo serviço terá:
- ✅ 14 páginas específicas (1 principal + 13 bairros)
- ✅ URLs otimizadas para SEO
- ✅ Conteúdo específico para cada bairro
- ✅ WhatsApp personalizado
- ✅ Sitemap completo
- ✅ Footer organizado
- ✅ Indexação otimizada no Google

**TEMPO ESTIMADO: 30-45 minutos para criar um serviço completo**
