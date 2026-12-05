# ⚡ NEON DASH

\<p align="center">   \<strong>Um desafio de reflexos, precisão e sobrevivência num mundo neon!\</strong> \</p>

\<p align="center">   \<img src="public/personagem-neon.png" alt="Neon Dash Character" width="180"> \</p>

\<p align="center">
&#x20; \<strong>2D Platform Game | Three.js | Rapier2D | JavaScript\</strong>
\</p>

---

## 🎮 Sobre o Projeto

**Neon Dash** é um jogo de plataformas 2D desenvolvido em JavaScript, utilizando Three.js para a componente gráfica e Rapier2D para a simulação física.

O jogador controla uma personagem num ambiente futurista, onde precisa de ultrapassar obstáculos, evitar armadilhas e utilizar as suas habilidades para completar os diferentes níveis.

O jogo combina movimento automático, saltos, dash e plataformas com diferentes características, exigindo rapidez de reação e precisão.

O objetivo é chegar ao final de cada nível, ultrapassando todos os desafios pelo caminho.

## ✨ Funcionalidades

- **Movimento automático:** a personagem avança continuamente pelo cenário.
- **Sistema de salto:** permite ultrapassar obstáculos e alcançar plataformas.
- **Dash:** habilidade especial que permite realizar um avanço rápido, com duração e tempo de recarga.
- **Plataformas de sentido único:** permitem atravessar determinadas plataformas por baixo, aterrando na sua superfície.
- **Obstáculos e espinhos:** elementos que provocam a derrota quando atingidos.
- **Zonas elétricas:** raios animados que funcionam como obstáculos perigosos.
- **Sistema de energia:** permite ativar núcleos através do dash e desbloquear plataformas.
- **Sistema de chaves:** recolha de três chaves necessárias para abrir a porta final do primeiro nível.
- **Câmara dinâmica:** acompanha a personagem e continua a avançar quando esta fica bloqueada.
- **Sistema de derrota:** deteta colisões perigosas, quedas em abismos e situações em que a câmara alcança a personagem.
- **Menus e interface:** menu principal, pausa, derrota e créditos.

## 🗺️ Níveis

### Nível 1 — Neon World

O primeiro nível introduz as principais mecânicas do jogo.

Desafios:

- Saltar sobre espinhos e obstáculos.
- Atravessar zonas elétricas.
- Utilizar o dash para ativar núcleos de energia.
- Desbloquear plataformas.
- Recolher três chaves.
- Abrir a porta final para avançar.

### Nível 2 — Jungle World

O segundo nível introduz um ambiente visual diferente, com uma temática de selva.

Desafios:

- Ultrapassar novos conjuntos de espinhos.
- Utilizar plataformas suspensas.
- Evitar armadilhas e obstáculos.
- Adaptar os saltos e o dash à disposição do cenário.

## 🕹️ Controlos

| Tecla    | Ação               |
| -------- | ------------------ |
| `ESPAÇO` | Saltar             |
| `SHIFT`  | Executar Dash      |
| `ESC`    | Pausar / Continuar |

**Interface:**

- **JOGAR:** iniciar o jogo.
- **RECOMEÇAR:** reiniciar o nível atual.
- **MENU PRINCIPAL:** regressar ao menu.
- **CRÉDITOS:** consultar os créditos do projeto.

## 🛠️ Tecnologias Utilizadas

| Tecnologia   | Utilização                              |
| ------------ | --------------------------------------- |
| JavaScript   | Lógica e funcionamento do jogo          |
| Three.js     | Renderização gráfica 2D                 |
| Rapier2D     | Física, colisões e sensores             |
| Vite         | Ambiente de desenvolvimento             |
| HTML5        | Estrutura da aplicação                  |
| CSS3         | Interface e apresentação visual         |
| Git / GitHub | Controlo de versões e gestão do projeto |

## 📁 Organização do Projeto

```text
Neon-Dash/
│
├── public/
│   ├── personagem-neon.png
│   └── ...
│
├── src/
│   ├── Animation/
│   │
│   ├── Prefabs/
│   │   ├── EnergyCore.js
│   │   ├── FinalDoor.js
│   │   ├── Ground.js
│   │   ├── HangingSpikes.js
│   │   ├── HazardZone.js
│   │   ├── Key.js
│   │   ├── Platform.js
│   │   ├── Player.js
│   │   └── Spike.js
│   │
│   ├── Scenes/
│   │   ├── GameScene.js
│   │   ├── Level1.js
│   │   └── Level2.js
│   │
│   ├── Scripts/
│   │   ├── GameManager.js
│   │   ├── InputManager.js
│   │   ├── LightningAnimation.js
│   │   └── PlayerAnimation.js
│   │
│   ├── UI/
│   │   ├── GameUI.js
│   │   ├── KeyUI.js
│   │   └── LevelEndUI.js
│   │
│   ├── main.js
│   └── style.css
│
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

*Nota: a estrutura apresentada representa a organização lógica dos principais componentes. Os nomes e ficheiros podem variar conforme a versão do projeto.*

## 🚀 Instalação e Execução

### 1. Clonar o repositório

```bash
git clone https://github.com/tiagobolota011/Neon-Dash.git
```

### 2. Entrar na pasta

```bash
cd Neon-Dash
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Executar o jogo

```bash
npm run dev
```

O Vite disponibilizará um endereço local, normalmente:

```text
http://localhost:5173/
```

Abrir esse endereço no navegador para jogar.

## 🎨 Identidade Visual

O Neon Dash utiliza uma identidade visual futurista, inspirada em ambientes digitais e jogos arcade.

Características visuais:

- Cenários escuros com elementos luminosos.
- Plataformas com contornos neon.
- Personagem em pixel art.
- Efeitos de energia e descargas elétricas.
- Interface com elementos visuais em tons de ciano e roxo.

## 📌 Estado do Projeto

O projeto encontra-se em desenvolvimento, contando atualmente com:

- [x] Estrutura inicial do jogo.
- [x] Sistema de movimento e física.
- [x] Sistema de salto.
- [x] Sistema de Dash.
- [x] Obstáculos e espinhos.
- [x] Zonas elétricas animadas.
- [x] Plataformas de sentido único.
- [x] Sistema de energia e desbloqueio de plataformas.
- [x] Sistema de recolha de chaves.
- [x] Porta final do primeiro nível.
- [x] Segundo nível com temática de selva.
- [x] Sistema de câmara dinâmica.
- [x] Deteção de quedas e colisões perigosas.
- [x] Menus, pausa, derrota e créditos.
- [ ] Desenvolvimento de novos níveis.
- [ ] Melhorias adicionais de animação e efeitos visuais.
- [ ] Otimização e testes finais.

## 👨‍💻 Desenvolvimento

Projeto desenvolvido no âmbito da unidade curricular de Desenvolvimento de Jogos.

**Repositório GitHub:**
[https://github.com/tiagobolota011/Neon-Dash](https://github.com/tiagobolota011/Neon-Dash)

---

\<p align="center">   \<strong>NEON DASH\</strong>\<br>   \<em>Run. Jump. Dash. Survive.\</em> \</p>
