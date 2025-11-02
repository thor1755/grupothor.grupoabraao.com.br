# 🚀 GUIA RÁPIDO PARA CRIAÇÃO DE NOVOS SERVIÇOS

## ⚡ PROCESSO ACELERADO (15-20 minutos)

### **PASSO 1: PREPARAÇÃO (2 minutos)**
1. Definir nome do serviço (ex: "pintor")
2. Definir nome completo (ex: "Pintor") 
3. Definir pasta de imagens (ex: "pintor")
4. Definir descrição do serviço

### **PASSO 2: CRIAÇÃO AUTOMATIZADA (5 minutos)**
```powershell
# Executar script PowerShell
.\criar-servico.ps1 -NomeServico "pintor" -NomeCompleto "Pintor" -PastaImagens "pintor" -DescricaoServico "Pintura residencial e comercial com qualidade profissional"
```

### **PASSO 3: ATUALIZAÇÕES MANUAIS (8-12 minutos)**

#### **3.1 App.tsx - Adicionar imports e rotas**
```typescript
// Adicionar imports (14 linhas)
import Pintor from "./pages/pintor-em-palhoca/Pintor";
import PintorCentro from "./pages/pintor-em-palhoca/PintorCentro";
// ... mais 12 imports

// Adicionar rotas (14 linhas)
<Route path="/pintor-em-palhoca" element={<Pintor />} />
<Route path="/pintor-no-centro-de-palhoca" element={<PintorCentro />} />
// ... mais 12 rotas
```

#### **3.2 sitemap.xml - Adicionar URLs**
```xml
<!-- Pintor Pages -->
<url>
  <loc>https://grupoabraao.com.br/pintor-em-palhoca</loc>
  <lastmod>2025-01-28</lastmod>
  <changefreq>weekly</changefreq>
  <priority>0.9</priority>
</url>
<!-- ... mais 13 URLs -->
```

#### **3.3 WhatsAppFloat.tsx - Adicionar mensagens**
```typescript
} else if (path.includes('pintor')) {
  if (path.includes('centro')) {
    return `Olá! Quero orçamento de pintor no Centro de ${city}.`;
  } else if (path.includes('ponte-do-imaruim')) {
    return `Olá! Quero orçamento de pintor na Ponte do Imaruim, ${city}.`;
  }
  // ... mais 11 mensagens
}
```

#### **3.4 FooterHome.tsx - Adicionar link**
```typescript
<li>
  <a href="/pintor-em-palhoca" className="text-white hover:text-thor-orange transition-colors">
    Pintor em Palhoça
  </a>
</li>
```

#### **3.5 Criar FooterPintor.tsx**
```typescript
// Copiar template de FooterMaridoAluguel.tsx
// Substituir "Marido de Aluguel" por "Pintor"
// Atualizar links para /pintor-*
```

### **PASSO 4: PERSONALIZAÇÃO (2-3 minutos)**
1. Adaptar serviços específicos do negócio
2. Personalizar conteúdo para cada bairro
3. Ajustar imagens específicas

---

## 📋 CHECKLIST FINAL

- [ ] 14 páginas criadas (1 principal + 13 bairros)
- [ ] App.tsx atualizado com imports e rotas
- [ ] sitemap.xml atualizado com URLs
- [ ] WhatsAppFloat.tsx atualizado com mensagens
- [ ] FooterHome.tsx atualizado com link
- [ ] FooterServico.tsx criado
- [ ] Imagens adicionadas na pasta correta
- [ ] Conteúdo personalizado para cada bairro
- [ ] SEO específico para cada bairro

---

## 🎯 TEMPLATE DE DADOS PARA NOVOS SERVIÇOS

### **EXEMPLO: PINTOR**
```javascript
const servicoData = {
  nome: "pintor",
  nomeCompleto: "Pintor", 
  pastaImagens: "pintor",
  descricao: "Pintura residencial e comercial com qualidade profissional",
  servicos: [
    {
      icon: "Paintbrush", // Ícone válido do lucide-react
      title: "Pintura Residencial",
      description: "Pintura completa de casas e apartamentos.",
      features: ["Pintura interna", "Pintura externa", "Preparação de superfície", "Acabamento profissional"]
    },
    {
      icon: "Building",
      title: "Pintura Comercial", 
      description: "Pintura de estabelecimentos comerciais.",
      features: ["Pintura de fachadas", "Pintura interna", "Sinalização", "Manutenção"]
    }
  ]
};
```

---

## ⚠️ REGRAS CRÍTICAS

1. **SEMPRE criar páginas específicas** - nunca usar páginas genéricas
2. **SEMPRE usar fundo azul** no hero (#2962FF)
3. **SEMPRE usar ícones válidos** do lucide-react
4. **SEMPRE personalizar conteúdo** para cada bairro
5. **SEMPRE atualizar todos os arquivos** (App.tsx, sitemap.xml, footer, WhatsApp)
6. **SEMPRE seguir padrões de URL** estabelecidos
7. **SEMPRE usar SEO específico** para cada bairro

---

## 🚀 RESULTADO ESPERADO

Após seguir este guia, cada novo serviço terá:
- ✅ 14 páginas específicas (1 principal + 13 bairros)
- ✅ URLs otimizadas para SEO
- ✅ Conteúdo específico para cada bairro
- ✅ WhatsApp personalizado
- ✅ Sitemap completo
- ✅ Footer organizado
- ✅ Indexação otimizada no Google

**TEMPO TOTAL: 15-20 minutos para criar um serviço completo**
