# 🎈 Convite Digital Interativo

Um convite de aniversário interativo, criado para transformar a experiência de abrir um convite em um pequeno momento de festa. A identidade visual combina aquarela, ilustrações em camadas, letras coloridas e animações suaves.

O projeto foi desenvolvido com **HTML, CSS e JavaScript puro (ES Modules)**, sem dependências externas de runtime, com foco em dispositivos móveis, organização modular por componentes e testes automatizados nativos.

**[Conhecer o autor](https://github.com/cauahp)** · *(Versão demonstrativa para portfólio — dados de contato e endereço fictícios)*

![Capa do convite com o nome Pedro em letras coloridas, bandeirolas, leão e girafa](src/recursos/convite/capa-compartilhamento.png)

## Funcionalidades

- **Abertura interativa** com cortinas animadas e efeito efêmero de confetes em Canvas 2D.
- **Capa ilustrada em camadas** com elementos vetoriais (SVG) e ilustrações otimizadas (WebP) independentes.
- **Trilha sonora** iniciada pela interação de abertura, com botão flutuante acessível para pausar e retomar.
- **Contagem regressiva** calculada a partir da data e do fuso horário do evento, com limpeza automática de intervalo.
- **Localização** com links diretos para Google Maps e Waze.
- **Sugestões de tamanhos** apresentadas em cartões informativos.
- **Confirmação de presença pelo WhatsApp**, com nome principal, limite de cinco acompanhantes e campos dinâmicos com validação nativa.
- **Mensagem pronta para envio**, com os participantes listados e URL codificada.
- **Metadados Open Graph** com capa para compartilhamento do link.

O formulário abre o WhatsApp com a mensagem preenchida. A confirmação é enviada quando o convidado toca em enviar no aplicativo. O projeto funciona inteiramente no navegador e não possui banco de dados de convidados.

## Tecnologias e organização

| Recurso | Aplicação |
| --- | --- |
| HTML5 | Estrutura semântica, formulário acessível e metadados |
| CSS3 | Layout mobile-first, variáveis, metodologia BEM, animações e superfícies translúcidas |
| JavaScript (ES Modules) | Separação da lógica de áudio, formulário, mapas, contagem e animações (DIP e Observer) |
| Canvas 2D | Efeito temporário de confetes na abertura |
| SVG e WebP | Elementos vetoriais e ilustrações com transparência |
| Node.js | Servidor estático local e testes automatizados com `node:test` |
| Python 3 | Script de síntese de áudio alternativa em WAV PCM (biblioteca padrão) |
| Vercel | Hospedagem estática |

A lógica de cálculo da contagem (`contagemRegressiva.js`), rotas (`mapas.js`) e montagem das mensagens (`confirmacao.js`) fica isolada da manipulação do DOM. O formulário de confirmação possui um ponto de entrada próprio (`confirmacaoEntrada.js`), permitindo sua inicialização independente dos efeitos visuais.

## Executar localmente

Use **Node.js 20 ou superior**, com npm disponível.

```bash
git clone https://github.com/cauahp/convite-digital-interativo.git
cd convite-digital-interativo
npm run dev
```

Abra **http://127.0.0.1:4173/** no navegador.

O projeto utiliza apenas recursos nativos do Node.js e não declara dependências npm. As fontes são carregadas pelo Google Fonts, com fontes alternativas definidas no CSS.

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o servidor estático local |
| `npm start` | Inicia o mesmo servidor local |
| `npm test` | Executa as 10 suítes de testes automatizados |

Para regerar a trilha instrumental alternativa sintetizada em Python (`caixinha-sintetizada.wav`):

```bash
python scripts/gerar-musica.py
```

## Estrutura do projeto

```text
.
├── index.html                        # Conteúdo do convite e metadados
├── package.json                      # Scripts de desenvolvimento e testes
├── scripts/
│   ├── servidor.mjs                  # Servidor HTTP estático local
│   └── gerar-musica.py               # Síntese de trilha alternativa em WAV PCM
├── src/
│   ├── recursos/
│   │   ├── audio/                    # Trilha MP3 principal e WAV sintetizada
│   │   ├── decoracao/                # Padrão vetorial de confetes de fundo
│   │   └── convite/                  # Arte em camadas (SVG/WebP) e capa Open Graph
│   ├── estilos/
│   │   ├── base.css                  # Variáveis, estilos globais e controles comuns
│   │   └── componentes/              # Estilos modulares de cada seção
│   └── js/
│       ├── principal.js              # Orquestrador principal do convite
│       ├── configuracaoEvento.js     # Data, endereço e telefone de destino
│       ├── gerenciadorDom.js         # Referências e atualizações do DOM
│       ├── telaAbertura.js           # Abertura das cortinas
│       ├── animacaoCapa.js           # Ciclo de vida das animações da capa
│       ├── confetes.js               # Partículas em Canvas 2D
│       ├── audio.js                  # Controlador reativo de áudio (Observer)
│       ├── controleAudio.js          # Interface do botão flutuante de áudio
│       ├── contagemRegressiva.js     # Cálculo puro do tempo restante
│       ├── mapas.js                  # Construção dos links de Google Maps e Waze
│       ├── confirmacaoEntrada.js     # Inicialização independente da confirmação
│       ├── formularioConfirmacao.js  # Contador, campos dinâmicos e validação
│       └── confirmacao.js            # Construção pura da mensagem do WhatsApp
└── testes/                           # 10 suítes de testes automatizados (node:test)
```

## Personalização

1. Atualize a data, o endereço de navegação e o telefone de destino em `src/js/configuracaoEvento.js`.
2. Edite os textos, horários, endereço exibido, links de fallback e medidas em `index.html`.
3. Ajuste a paleta e as fontes nas variáveis de `src/estilos/base.css` e os detalhes visuais em `src/estilos/componentes/`.
4. Para trocar a música, atualize o arquivo em `src/recursos/audio/` e o atributo `src` do elemento `<audio>` em `index.html`.
5. Atualize a URL canônica, `og:url` e `og:image` para o domínio definitivo ao publicar.

## Acessibilidade e comportamento mobile

- Formulário com rótulos associados e validação dos nomes preenchidos.
- Botões de acompanhantes respeitam os limites de zero a cinco com feedback em `aria-live`.
- Reprodução de áudio iniciada apenas a partir de interação explícita do usuário.
- Preferência `prefers-reduced-motion` reduz os efeitos de movimento e desativa partículas.
- Animações da capa pausam automaticamente quando saem da área visível ou quando a aba fica oculta.
- Layout com altura dinâmica de viewport (`100dvh`), tratamento de áreas seguras (`safe-area-inset`) e zoom preservado.

## Testes

```bash
npm test
```

A suíte utiliza `node:test` e `node:assert/strict`, cobrindo cálculo da contagem regressiva, geração de links de mapas e WhatsApp, estado e eventos do áudio, tela de abertura, partículas em Canvas e ciclo de vida das animações.

## Publicação na Vercel

Conecte o repositório à Vercel e configure o projeto como site estático:

| Configuração | Valor |
| --- | --- |
| Framework Preset | `Other` |
| Root Directory | Raiz do repositório |
| Build Command | Deixe vazio |
| Output Directory | `.` |

## Observação de portfólio

Este repositório é uma **versão demonstrativa para portfólio**: telefone de contato, local e endereço foram substituídos por dados fictícios (`5500999990000` e `Espaço Alegria — Av. das Flores, 123`).

## Autor

Desenvolvido por **Cauã Herculano Pereira**.

[GitHub](https://github.com/cauahp) · [LinkedIn](https://www.linkedin.com/in/caua-herculano-tech/)
