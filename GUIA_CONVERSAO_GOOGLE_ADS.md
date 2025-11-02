# Guia de Implementação - Conversões Google Ads

Este guia detalha como configurar as conversões do Google Ads usando os eventos já implementados no Google Tag Manager (GTM).

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Estrutura de Eventos](#estrutura-de-eventos)
3. [Lista Completa de Eventos](#lista-completa-de-eventos)
4. [Configuração no Google Tag Manager](#configuração-no-google-tag-manager)
5. [Configuração no Google Ads](#configuração-no-google-ads)
6. [Validação e Testes](#validação-e-testes)
7. [Troubleshooting](#troubleshooting)

---

## 🎯 Visão Geral

O site está configurado para disparar eventos de conversão no Google Tag Manager sempre que um usuário clica em um botão do WhatsApp. Cada evento contém informações detalhadas sobre:
- **Tipo de serviço**: encanador, eletricista, pedreiro, telhado, marido_aluguel, pintor, manutencao
- **Localização**: palhoca (padrão)
- **Tipo de botão**: page_cta, header_button, float_button
- **Página**: landing_page, home_page

---

## 📊 Estrutura de Eventos

### Formato do Nome do Evento

Os eventos seguem o padrão: `whatsapp_click_{servico}_{localizacao}`

**Exemplo**: `whatsapp_click_encanador_palhoca`

### Dados Enviados no Evento

Cada evento contém as seguintes informações no `dataLayer`:

```javascript
{
  event: "whatsapp_click_{servico}_{localizacao}",
  event_category: "Conversão",
  event_label: "Clique WhatsApp",
  conversion_type: "whatsapp",
  whatsapp_url: "https://wa.me/5547996692488?text=...",
  button_type: "page_cta" | "header_button" | "float_button",
  service_type: "encanador" | "eletricista" | "pedreiro" | "telhado" | "marido_aluguel" | "pintor" | "manutencao",
  location: "palhoca",
  page_path: "/encanador-em-palhoca",
  page_type: "landing_page" | "home_page"
}
```

---

## 📝 Lista Completa de Eventos

### 🚰 Encanador
- **Nome do Evento**: `whatsapp_click_encanador_palhoca`
- **Página**: `/encanador-em-palhoca`
- **Tipo**: Landing Page
- **Botões Rastreados**: 
  - Hero (page_cta)
  - Header (header_button)
  - Float (float_button)

### ⚡ Eletricista
- **Nome do Evento**: `whatsapp_click_eletricista_palhoca`
- **Página**: `/eletricista-em-palhoca`
- **Tipo**: Landing Page
- **Botões Rastreados**: 
  - Hero (page_cta)
  - Header (header_button)
  - Float (float_button)

### 🔨 Pedreiro
- **Nome do Evento**: `whatsapp_click_pedreiro_palhoca`
- **Página**: `/pedreiro-em-palhoca`
- **Tipo**: Landing Page
- **Botões Rastreados**: 
  - Hero (page_cta)
  - Header (header_button)
  - Float (float_button)

### 🏠 Telhados
- **Nome do Evento**: `whatsapp_click_telhado_palhoca`
- **Página**: `/empresa-de-telhados-em-palhoca`
- **Tipo**: Landing Page
- **Botões Rastreados**: 
  - Hero (page_cta)
  - Header (header_button)
  - Float (float_button)

### 🔧 Marido de Aluguel
- **Nome do Evento**: `whatsapp_click_marido_aluguel_palhoca`
- **Página**: `/marido-de-aluguel-em-palhoca`
- **Tipo**: Landing Page
- **Botões Rastreados**: 
  - Hero (page_cta)
  - Header (header_button)
  - Float (float_button)

### 🎨 Pintor
- **Nome do Evento**: `whatsapp_click_pintor_palhoca`
- **Página**: `/pintor-em-palhoca`
- **Tipo**: Landing Page
- **Botões Rastreados**: 
  - Hero (page_cta)
  - Header (header_button)
  - Float (float_button)

### 🏡 Home (Manutenção)
- **Nome do Evento**: `whatsapp_click_manutencao_palhoca`
- **Página**: `/`
- **Tipo**: Home Page
- **Botões Rastreados**: 
  - Hero (page_cta)
  - Header (header_button)
  - Float (float_button)

---

## 🔧 Configuração no Google Tag Manager

### Passo 1: Criar Variáveis do DataLayer

No GTM, crie as seguintes variáveis para capturar os dados dos eventos:

1. **Event Name** (DataLayer Variable)
   - **Variável**: `event`
   - **Nome**: `DLV - Event Name`

2. **Service Type** (DataLayer Variable)
   - **Variável**: `service_type`
   - **Nome**: `DLV - Service Type`

3. **Location** (DataLayer Variable)
   - **Variável**: `location`
   - **Nome**: `DLV - Location`

4. **Button Type** (DataLayer Variable)
   - **Variável**: `button_type`
   - **Nome**: `DLV - Button Type`

5. **Page Path** (DataLayer Variable)
   - **Variável**: `page_path`
   - **Nome**: `DLV - Page Path`

### Passo 2: Criar Trigger para Conversões WhatsApp

1. Acesse **Triggers** > **New**
2. Configurações:
   - **Trigger Type**: Custom Event
   - **Event name**: `whatsapp_click_encanador_palhoca`
   - **This trigger fires on**: All Custom Events
3. Clique em **Some Custom Events** e adicione condições:

**Opção 1 - Trigger Único para Todos os Serviços:**
```
Event name matches RegEx: whatsapp_click_.*
```

**Opção 2 - Triggers Separados por Serviço (Recomendado para mais controle):**
Crie triggers individuais para cada serviço:
- `whatsapp_click_encanador_palhoca`
- `whatsapp_click_eletricista_palhoca`
- `whatsapp_click_pedreiro_palhoca`
- `whatsapp_click_telhado_palhoca`
- `whatsapp_click_marido_aluguel_palhoca`
- `whatsapp_click_pintor_palhoca`
- `whatsapp_click_manutencao_palhoca`

### Passo 3: Criar Tag de Conversão Google Ads

Para cada serviço ou um trigger geral, crie uma tag:

1. Acesse **Tags** > **New**
2. Configurações:
   - **Tag Type**: Google Ads: Conversion Tracking
   - **Conversion ID**: Seu ID de conversão do Google Ads (formato: AW-XXXXXXXXX)
   - **Conversion Label**: Seu label de conversão (criado no Google Ads)
   - **Conversion Value**: `{{DLV - Conversion Value}}` (opcional)
   - **Order ID**: (deixe em branco)
   - **Currency Code**: BRL
   
3. **Triggering**: Selecione o trigger criado anteriormente

4. **Nomenclatura Recomendada**:
   - Tag geral: `GA - WhatsApp Conversion - All Services`
   - Tags individuais: `GA - WhatsApp Conversion - Encanador`, etc.

---

## 📱 Configuração no Google Ads

### Passo 1: Criar Ações de Conversão

1. Acesse **Google Ads** > **Tools & Settings** > **Conversions**

2. Clique em **+ Novo** para criar uma nova ação de conversão

3. Configure cada conversão:

#### Conversão Geral (Todas as Páginas)
- **Nome**: `WhatsApp Click - Todos os Serviços`
- **Categoria**: Leads
- **Valor**: Não usar valor (ou definir valor padrão)
- **Contagem**: Uma (uma conversão por clique)
- **Attribution**: Use as configurações do Google Ads
- **Fonte**: Website

#### Conversões por Serviço (Recomendado)
Crie conversões individuais para melhor segmentação:

1. **Encanador**
   - **Nome**: `WhatsApp Click - Encanador Palhoça`
   - **Categoria**: Leads
   - **Categoria secundária**: Qualidade do lead
   - **Valor**: Não usar valor
   - **Contagem**: Uma

2. **Eletricista**
   - **Nome**: `WhatsApp Click - Eletricista Palhoça`
   - **Categoria**: Leads
   - **Contagem**: Uma

3. **Pedreiro**
   - **Nome**: `WhatsApp Click - Pedreiro Palhoça`
   - **Categoria**: Leads
   - **Contagem**: Uma

4. **Telhados**
   - **Nome**: `WhatsApp Click - Telhados Palhoça`
   - **Categoria**: Leads
   - **Contagem**: Uma

5. **Marido de Aluguel**
   - **Nome**: `WhatsApp Click - Marido Aluguel Palhoça`
   - **Categoria**: Leads
   - **Contagem**: Uma

6. **Pintor**
   - **Nome**: `WhatsApp Click - Pintor Palhoça`
   - **Categoria**: Leads
   - **Contagem**: Uma

7. **Home/Manutenção**
   - **Nome**: `WhatsApp Click - Home Manutenção Palhoça`
   - **Categoria**: Leads
   - **Contagem**: Uma

### Passo 2: Obter IDs de Conversão

Após criar cada ação de conversão, copie:
- **Conversion ID**: `AW-XXXXXXXXX`
- **Conversion Label**: `AbC-D_efG-h12-34`

### Passo 3: Configurar Tags no GTM

Use os IDs obtidos para configurar as tags no Google Tag Manager (conforme Passo 3 da seção anterior).

---

## ✅ Validação e Testes

### Teste 1: Verificar Eventos no DataLayer

1. Abra o site em modo de desenvolvimento
2. Abra o **Console do Navegador** (F12)
3. Digite: `dataLayer`
4. Clique em um botão do WhatsApp
5. Verifique se o evento aparece no `dataLayer`

### Testo 2: Preview Mode do GTM

1. Acesse o GTM e clique em **Preview**
2. Digite a URL do site
3. Navegue até uma página de serviço
4. Clique em um botão do WhatsApp
5. Verifique se:
   - O trigger foi disparado
   - A tag foi disparada
   - Os dados foram enviados corretamente

### Teste 3: Google Tag Assistant

1. Instale a extensão **Google Tag Assistant**
2. Acesse o site
3. Clique em botões do WhatsApp
4. Verifique se os eventos aparecem no relatório

### Teste 4: Verificar no Google Ads

1. Após alguns dias de coleta de dados
2. Acesse **Google Ads** > **Conversions**
3. Verifique se as conversões estão sendo registradas
4. Confirme os números e valores

---

## 🔍 Troubleshooting

### Problema: Eventos não estão sendo disparados

**Solução:**
1. Verifique se o GTM está instalado corretamente
2. Confirme que `window.dataLayer` existe
3. Verifique o console do navegador para erros
4. Confirme que o botão está chamando `trackWhatsAppClick()`

### Problema: Conversões não aparecem no Google Ads

**Solução:**
1. Verifique se o Conversion ID está correto
2. Confirme se o Conversion Label está correto
3. Aguarde 24-48 horas (há delay no processamento)
4. Verifique se o trigger está configurado corretamente
5. Use o Preview Mode do GTM para debugar

### Problema: Conversões duplicadas

**Solução:**
1. Verifique se há múltiplas tags disparando o mesmo evento
2. Confirme a configuração de "Contagem" no Google Ads (deve ser "Uma")
3. Revise os triggers para evitar sobreposições

### Problema: Valores de conversão incorretos

**Solução:**
1. Se não usar valores, deixe o campo "Conversion Value" em branco na tag
2. Se usar valores, configure a variável do dataLayer corretamente

---

## 📊 Relatórios e Métricas

### Métricas Importantes

1. **Total de Conversões**: Soma de todos os cliques no WhatsApp
2. **Conversões por Serviço**: Segmentação por tipo de serviço
3. **Conversões por Botão**: Segmentação por tipo de botão (page_cta, header_button, float_button)
4. **Taxa de Conversão**: (Conversões / Cliques) × 100
5. **Custo por Conversão**: (Investimento / Conversões)

### Segmentações Recomendadas

No Google Ads, você pode criar segmentações usando:
- **Campanha por Serviço**: Cada serviço pode ter uma campanha específica
- **Grupos de Anúncios**: Segmentar por tipo de botão ou página
- **Palavras-chave**: Associar palavras-chave aos serviços específicos

---

## 🎯 Melhores Práticas

1. **Use Conversões Separadas**: Criar conversões individuais por serviço permite melhor análise e otimização

2. **Valorização de Leads**: Considere atribuir valores diferentes por serviço se houver diferença no ticket médio

3. **Métricas Secundárias**: Configure outros eventos (tempo na página, scroll, etc.) como métricas secundárias

4. **Teste A/B**: Use as conversões para testar diferentes versões de páginas e botões

5. **Relatórios Personalizados**: Crie relatórios no Google Ads agrupando conversões por serviço ou campanha

---

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique a documentação do Google Tag Manager
2. Consulte a documentação do Google Ads
3. Use o Preview Mode do GTM para debugar
4. Verifique os logs do console do navegador

---

## 🔄 Atualizações Futuras

Se novos serviços forem adicionados ao site:

1. Adicione o novo serviço na função `detectServiceAndLocation()` em `src/lib/gtm.ts`
2. Crie a nova página seguindo o padrão existente
3. Adicione o novo evento nesta documentação
4. Configure a conversão no Google Ads
5. Configure a tag no GTM

**Exemplo de novo serviço:**
- Serviço: `piscina`
- Evento: `whatsapp_click_piscina_palhoca`
- Página: `/piscina-em-palhoca`

---

**Última atualização**: Dezembro 2024
**Versão**: 1.0

