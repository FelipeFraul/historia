# Diretrizes de Design - Aplicativo Educativo de Histórias

## Abordagem de Design

**Tipo:** Experiência Visual com Referências de Produtos Educativos
**Inspirações:** Duolingo (gamificação amigável), Khan Academy Kids (interface lúdica), ABCmouse (cores vibrantes e navegação simples)
**Princípios Fundamentais:** Diversão, curiosidade, acessibilidade e encorajamento positivo

## Paleta de Cores

### Modo Claro (Principal)
- **Primária:** 280 70% 60% (Roxo vibrante - estimula criatividade e imaginação)
- **Secundária:** 160 65% 55% (Verde-água - calma e concentração)
- **Acento:** 35 90% 60% (Laranja caloroso - energia e entusiasmo)
- **Fundo:** 45 100% 98% (Creme suave - confortável para leitura)
- **Texto:** 260 15% 20% (Cinza-azulado escuro)

### Gêneros Literários (Cores Temáticas)
- **Aventura:** 25 85% 55% (Laranja-dourado)
- **Fantasia:** 280 75% 65% (Roxo mágico)
- **Ficção Científica:** 200 70% 50% (Azul tecnológico)
- **Mistério:** 270 40% 35% (Roxo escuro)
- **Comédia:** 50 95% 60% (Amarelo alegre)
- **Fábula:** 130 50% 50% (Verde natural)
- **Realismo:** 20 60% 55% (Terracota)
- **Contos de Fadas:** 320 70% 70% (Rosa encantado)

## Tipografia

**Fontes via Google Fonts:**
- **Display/Títulos:** 'Fredoka' (700, 600) - arredondada, divertida, altamente legível
- **Corpo/Histórias:** 'Nunito' (400, 600, 700) - moderna, amigável, ótima para leitura longa
- **UI/Botões:** 'Nunito' (600, 700)

**Escalas:**
- Título Principal: text-5xl md:text-6xl lg:text-7xl
- Subtítulos: text-2xl md:text-3xl lg:text-4xl
- Corpo da História: text-lg md:text-xl leading-relaxed
- Perguntas: text-base md:text-lg
- Botões/Labels: text-sm md:text-base font-semibold

## Sistema de Layout

**Espaçamento Primitivo:** Unidades Tailwind de 4, 6, 8, 12, 16, 20
- Padding de seções: py-12 md:py-16 lg:py-20
- Gaps em grids: gap-6 md:gap-8
- Margem entre elementos: mb-8 md:mb-12

**Containers:**
- Largura máxima: max-w-6xl mx-auto px-4 md:px-6
- Área de leitura de história: max-w-3xl mx-auto
- Cards de perguntas: max-w-4xl mx-auto

## Componentes Principais

### 1. Header de Navegação
- Altura: h-16 md:h-20
- Logo com ícone de livro mágico + nome do app (tipografia Fredoka)
- Botão "Novo Tema" destacado com bg-accent
- Ícone de histórico (lista com scroll)
- Fundo com gradiente suave ou cor sólida primária

### 2. Seletor de Gêneros Literários
- Grid responsivo: grid-cols-2 md:grid-cols-4 lg:grid-cols-8
- Cards quadrados com ícones grandes e ilustrativos
- Borda arredondada: rounded-2xl
- Hover com elevação suave e escala: hover:scale-105 transition-transform
- Gênero selecionado: borda grossa colorida + ícone de check
- Cada card mostra ícone temático (🏴‍☠️ aventura, 🪄 fantasia, 🚀 sci-fi, 🔍 mistério, 😄 comédia, 🦊 fábula, 🏠 realismo, 👑 contos)

### 3. Input de Tema
- Input grande e convidativo: h-14 md:h-16
- Placeholder criativo: "Sobre o que você quer aprender hoje?"
- Borda arredondada: rounded-xl
- Ícone de estrela/lâmpada dentro do input
- Botão "Criar História" integrado ou abaixo, colorido e proeminente

### 4. Área de História Gerada
- Card com sombra suave: shadow-lg rounded-3xl
- Fundo branco/creme com leve textura de papel
- Título da história: grande, colorido, com ícone do gênero
- Texto da história: espaçamento generoso (leading-relaxed)
- Ilustração decorativa no topo (placeholder ou padrão visual)
- Divisor decorativo antes de "O que aprendemos"

### 5. Seção "O que Aprendemos"
- Caixa destacada: bg-secondary/10 com borda colorida
- Ícone de lâmpada ou cérebro
- Texto resumido em fonte maior que o corpo
- Padding generoso: p-6 md:p-8

### 6. Cards de Perguntas
- Numeração grande e colorida (círculo com número)
- Layout: grid-cols-1 com gap-4 md:gap-6
- Cada pergunta em card individual: rounded-xl com hover suave
- Checkbox ou espaço para resposta (visual placeholder)
- Alternância de cores de fundo suaves entre perguntas

### 7. Sistema de Avaliação com Estrelas
- 5 estrelas grandes e clicáveis
- Posicionado após as perguntas
- Feedback visual ao selecionar (preenchimento colorido)
- Mensagem de agradecimento ao avaliar

### 8. Histórico de Histórias
- Modal ou sidebar deslizante
- Lista de cards compactos com: tema, gênero (ícone), data, rating
- Filtro por gênero literário
- Scroll suave

## Elementos Visuais e Decoração

**Imagens:**
- Hero opcional na página inicial: ilustração de livro aberto com personagens saindo dele, crianças lendo, ou cena de imaginação
- Ícones de gênero: usar Font Awesome ou Heroicons com estilo filled
- Padrões de fundo sutis: ondas, estrelas, nuvens (SVG patterns)

**Animações (Mínimas e Propositais):**
- Fade-in da história gerada
- Bounce suave ao avaliar com estrelas
- Hover scale nos cards de gênero (scale-105)
- Pulse no botão "Criar História" quando ativo

**Ilustrações:**
- Personagens de apoio (mascote opcional): animal ou criança amigável guiando a experiência
- Decorações temáticas baseadas no gênero escolhido (sutil)

## Responsividade

**Mobile-First:**
- Gêneros em 2 colunas, expandindo para 4 no tablet e 8 no desktop
- Textos escalando proporcionalmente
- Touch targets mínimos: min-h-12 para botões e cards
- Padding reduzido em mobile: px-4 vs px-6 desktop

## Acessibilidade

- Alto contraste em textos
- Labels claros e descritivos
- Ícones sempre acompanhados de texto
- Feedback visual em todas interações
- Fonte grande e legível (mínimo 16px no corpo)

## Tom e Personalidade

- **Encorajador:** Mensagens positivas como "Que história incrível!" "Você é muito criativo!"
- **Amigável:** Linguagem informal e acolhedora
- **Colorido sem exagero:** Vibrante mas não cansativo
- **Educativo e Divertido:** Balancear aprendizado com entretenimento