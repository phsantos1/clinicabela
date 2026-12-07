# DESIGN.md — Clínica Bela: The Bloom Experience

## Conceito Criativo
- **Título do projeto**: The Bloom Experience (`A beleza floresce em você.`).
- **Direção artística**: Luxury Beauty × Botanical Editorial × Bold High Fashion.
- **Assinatura visual**: Sistema vetorial *Lotus Motion* inspirado nas pétalas magenta e turquesa do logotipo original da Clínica Bela.

## Sistema de Cores Proposto (Tokens)
- Deep Plum `#64133F`: Títulos editoriais principais em superfícies claras e fundos dramáticos.
- Bela Magenta `#9B165C`: Destaques tipográficos em itálico e acentos de interação.
- Lotus Teal `#219E95`: Contrastes pontuais (indicadores numéricos, progresso, foco acessível) inspirados nas pétalas externas do logotipo.
- Soft Blossom `#E9D0DF` & Rose Mist `#F3E5ED`: Superfícies suaves para o explorador de tratamentos, bem-estar e contato.
- Pearl White `#FAF7F5`: Respiro editorial para Manifesto, seção institucional e FAQ.
- Dark Orchid `#251C23`: Base cinematográfica para Galeria e Rodapé.

## Tipografia
- **Display**: `Bodoni Moda` (itálico expressivo para assinaturas como *floresce* e *em você.*).
- **Corpo e controles**: `Manrope` com numerais tabulares (`tabular-nums`) para índices e valores em reais.

## Arquitetura de Movimento (GSAP)
1. **Abertura Lotus Motion**: Expansão coordenada de 7 pétalas SVG com origens individuais e stagger orgânico.
2. **Hero Cinematográfico**: Máscaras tipográficas + revelação fotográfica + parallax suave por ponteiro fino (`quickTo`).
3. **Transição Hero → Manifesto**: Separação sutil de camadas no scroll via `ScrollTrigger`.
4. **Revelação Editorial de Imagens**: `clip-path` inset e movimento vertical controlado no Manifesto, Bem-Estar e Seção Institucional.
5. **Transição do Explorador de Tratamentos**: Crossfade e escala coordenada ao alternar entre procedimentos confirmados.
6. **Interlúdio e Fechamento**: Desabrochar final da lótus SVG sobre seda bordô.
