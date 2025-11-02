# 📋 REGRAS PARA CRIAÇÃO DE PÁGINAS ESPECÍFICAS POR BAIRRO

## 🚨 PROBLEMA IDENTIFICADO

**Por que as páginas de sitelink ficavam genéricas:**

1. **❌ Rotas não configuradas no App.tsx**
   - Páginas eram criadas mas não tinham rotas correspondentes
   - React Router não encontrava a rota e mostrava página padrão (Home)
   - **Resultado:** URL específica mostrava conteúdo genérico

2. **❌ Processo de criação incompleto**
   - Criar página → Esquecer de adicionar rota → Página não funciona
   - Falta de checklist sistemático

3. **❌ Falta de validação**
   - Não havia verificação se todas as etapas foram concluídas

## ✅ REGRAS OBRIGATÓRIAS PARA EVITAR PÁGINAS GENÉRICAS

### 🎯 **REGRA 1: CHECKLIST OBRIGATÓRIO**

**ANTES de criar qualquer página específica por bairro:**

- [ ] **1. Definir estrutura da página**
  - Nome do arquivo: `[Servico][Bairro].tsx`
  - Rota: `/[servico]-na-[bairro]-palhoca`
  - SEO específico para o bairro

- [ ] **2. Criar a página com conteúdo específico**
  - Título específico: `[Serviço] na [Bairro]`
  - Descrição específica mencionando o bairro
  - WhatsApp personalizado para o bairro
  - Imagens específicas do serviço

- [ ] **3. Adicionar import no App.tsx**
  ```typescript
  import [Servico][Bairro] from "./pages/[servico]-em-palhoca/[Servico][Bairro]";
  ```

- [ ] **4. Adicionar rota no App.tsx**
  ```typescript
  <Route path="/[servico]-na-[bairro]-palhoca" element={<[Servico][Bairro] />} />
  ```

- [ ] **5. Atualizar sitemap.xml**
  ```xml
  <url>
    <loc>https://grupoabraao.com.br/[servico]-na-[bairro]-palhoca</loc>
    <lastmod>2025-01-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  ```

- [ ] **6. Atualizar WhatsAppFloat.tsx**
  - Adicionar detecção da nova rota
  - Criar mensagem específica para o bairro

- [ ] **7. Atualizar footer específico**
  - Adicionar link para a nova página no footer do serviço

- [ ] **8. TESTAR A PÁGINA**
  - Acessar a URL específica
  - Verificar se mostra conteúdo específico
  - Testar WhatsApp personalizado

### 🎯 **REGRA 2: ESTRUTURA OBRIGATÓRIA**

**Toda página específica DEVE ter:**

```typescript
// 1. SEO específico
<SEO 
  title="[Serviço] na [Bairro] - Palhoça | Grupo Thor"
  description="[Serviço] profissional na [Bairro], Palhoça. Atendimento 24h para [serviços específicos]. Orçamento gratuito!"
  keywords="[serviço] [bairro], [serviço] Palhoça, [serviços específicos] [bairro]"
/>

// 2. WhatsApp específico
const handleWhatsAppClick = () => {
  window.open('https://wa.me/5547996692488?text=Olá! Quero orçamento de serviços de [serviço] na [Bairro], Palhoça.', '_blank');
};

// 3. Título específico
<h1 className="text-4xl lg:text-5xl font-bold font-poppins mb-6">
  [Serviço] na <span className="text-thor-orange">[Bairro]</span>
</h1>

// 4. Conteúdo específico
<p className="text-xl mb-8 leading-relaxed">
  Serviços de [serviço] profissional na [Bairro], Palhoça. 
  Atendimento 24 horas para [serviços específicos].
</p>
```

### 🎯 **REGRA 3: VALIDAÇÃO OBRIGATÓRIA**

**Após criar cada página:**

1. **✅ Testar URL específica**
   - Acessar `localhost:8080/[servico]-na-[bairro]-palhoca`
   - Verificar se mostra conteúdo específico do bairro
   - **NÃO** deve mostrar conteúdo genérico

2. **✅ Testar WhatsApp**
   - Clicar no botão WhatsApp
   - Verificar se mensagem é específica para o bairro

3. **✅ Testar SEO**
   - Verificar título da página no browser
   - Verificar meta description

4. **✅ Testar navegação**
   - Verificar se footer tem link para a página
   - Testar navegação entre páginas

### 🎯 **REGRA 4: PADRÃO DE NOMENCLATURA**

**SEMPRE seguir este padrão:**

- **Arquivo:** `src/pages/[servico]-em-palhoca/[Servico][Bairro].tsx`
- **Componente:** `const [Servico][Bairro] = () => {`
- **Rota:** `/[servico]-na-[bairro]-palhoca`
- **URL sitemap:** `https://grupoabraao.com.br/[servico]-na-[bairro]-palhoca`

**Exemplos:**
- `PedreiroEnseada.tsx` → `/pedreiro-na-enseada-palhoca`
- `EletricistaCentro.tsx` → `/eletricista-no-centro-de-palhoca`
- `EncanadorPonteImaruim.tsx` → `/encanador-na-ponte-do-imaruim-palhoca`

### 🎯 **REGRA 5: CHECKLIST FINAL**

**Antes de considerar uma página concluída:**

- [ ] ✅ Página criada com conteúdo específico
- [ ] ✅ Import adicionado no App.tsx
- [ ] ✅ Rota adicionada no App.tsx
- [ ] ✅ URL adicionada no sitemap.xml
- [ ] ✅ WhatsApp personalizado funcionando
- [ ] ✅ Footer atualizado com link
- [ ] ✅ Página testada e funcionando
- [ ] ✅ SEO específico implementado

## 🚨 **NUNCA FAZER:**

- ❌ Criar página sem adicionar rota
- ❌ Usar conteúdo genérico em páginas específicas
- ❌ Esquecer de testar a página
- ❌ Não atualizar sitemap
- ❌ Não personalizar WhatsApp
- ❌ Não mencionar o bairro específico no conteúdo

## ✅ **SEMPRE FAZER:**

- ✅ Seguir o checklist completo
- ✅ Testar cada página criada
- ✅ Usar conteúdo específico para cada bairro
- ✅ Personalizar WhatsApp por bairro
- ✅ Atualizar todos os arquivos necessários
- ✅ Validar funcionamento antes de considerar concluído

---

**Esta regra deve ser seguida para TODAS as páginas específicas por bairro, independente do serviço (encanador, eletricista, pedreiro, telhados, etc.)**
