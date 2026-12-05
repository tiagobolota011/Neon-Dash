NEON DASH — Versão modular (etapa: menu + pausa)

COMO EXECUTAR
1. Abre a pasta NeonDash-Refatorado no VS Code.
2. No terminal executa: npm install
3. Depois executa: npm run dev
4. Abre o endereço indicado no terminal, normalmente http://localhost:5173/

SE JÁ TENS UM NEONDASH
- Faz uma cópia de segurança do projeto.
- Copia a pasta src desta versão para o teu projeto, substituindo os ficheiros anteriores.
- Copia public/personagem-neon.png para a pasta public do teu projeto.
- Mantém o teu package.json, desde que já tenhas vite, three e @dimforge/rapier2d-compat instalados.
- Certifica-te de que o index.html tem <div id="app"></div> e /src/main.js como script module.

CONTROLOS
- Clicar em JOGAR: começar.
- ESPAÇO: saltar (sem saltos duplos).
- ESC: pausar / continuar; em Créditos volta ao menu.
- RECOMEÇAR: reinicia a posição.
- MENU PRINCIPAL: regressa ao menu.

ORGANIZAÇÃO
src/main.js — entrada da aplicação
src/Scenes/GameScene.js — configuração Three.js
src/Prefabs/Ground.js — chão, linhas e collider
src/Prefabs/Player.js — sprite futurista, aura e física do jogador
src/Scripts/GameManager.js — ciclo do jogo, estado, movimento automático e pausa
src/Scripts/InputManager.js — teclado
src/UI/GameUI.js — menus, botões e créditos
src/style.css — aparência

NOTA: Completa o nome do aluno, ano curricular e nomes dos docentes em src/UI/GameUI.js.
Ainda não existem níveis, obstáculos, animações run/jump nem ecrãs de vitória/derrota; serão implementados nas próximas etapas.
