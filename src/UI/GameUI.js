
 // Os menus são HTML/CSS, separados da cena e da física.
export function criarInterface({
    aoJogar,
    aoContinuar,
    aoRecomecar,
    aoMenu,
    aoCreditos
}) {

    const interfaceJogo = document.createElement('div');
    interfaceJogo.id = 'interface-jogo';

    interfaceJogo.innerHTML = `

        <style>
            /* HUD DO DASH */

            #dash-hud {
                position: fixed;
                top: 22px;
                right: 24px;
                width: 210px;
                padding: 13px 16px;
                background: rgba(5, 12, 32, 0.9);
                border: 1px solid rgba(0, 229, 255, 0.65);
                border-radius: 10px;
                box-shadow: 0 0 15px rgba(0, 229, 255, 0.18);
                color: white;
                font-family: inherit;
                opacity: 0;
                visibility: hidden;
                transform: translateY(-8px);
                transition: opacity 0.2s, transform 0.2s;
                z-index: 100;
                pointer-events: none;
            }

            #dash-hud.visivel {
                opacity: 1;
                visibility: visible;
                transform: translateY(0);
            }

            .dash-cabecalho {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 9px;
                font-weight: bold;
                font-size: 13px;
                letter-spacing: 1px;
            }

            #dash-status {
                color: #00ffff;
                font-size: 10px;
            }

            .dash-conteudo {
                display: flex;
                align-items: center;
                gap: 10px;
            }

            .dash-tecla {
                color: #00ffff;
                font-weight: bold;
                font-size: 15px;
                text-shadow: 0 0 8px #00ffff;
            }

            .dash-barra-fundo {
                flex: 1;
                height: 9px;
                background: #263449;
                border-radius: 10px;
                overflow: hidden;
            }

            #dash-barra {
                width: 100%;
                height: 100%;
                background: linear-gradient(
                    90deg,
                    #0077ff,
                    #00ffff
                );
                border-radius: 10px;
                box-shadow: 0 0 10px #00ffff;
                transition: width 0.08s linear;
            }

            #dash-percentagem {
                font-size: 10px;
                color: #a5f3fc;
                min-width: 32px;
                text-align: right;
            }

            @media (max-width: 600px) {
                #dash-hud {
                    top: 65px;
                    right: 12px;
                    width: 165px;
                }
            }
            
            /* =====================================
            POSICIONAMENTO DOS ELEMENTOS DO HUD
            ===================================== */

            /* Indicações das teclas - canto superior esquerdo */
            #dica-esc {
                position: fixed !important;
                top: 22px !important;
                left: 24px !important;
                right: auto !important;
                width: fit-content;
                z-index: 101;
            }

            /* Barra de energia - canto superior direito */
            #dash-hud {
                position: fixed !important;
                top: 100px !important;
                right: 24px !important;
                z-index: 100;
            }

            /* Ecrãs pequenos */
            @media (max-width: 600px) {
                #dica-esc {
                    top: 15px !important;
                    left: 12px !important;
                    font-size: 11px;
                }

                #dash-hud {
                    top: 85px !important;
                    right: 12px !important;
                    width: 165px;
                }
            }
    
        </style>

        <!-- MENU PRINCIPAL -->

        <section id="menu-principal" class="tela-jogo ativa"
            aria-label="Menu principal">

            <div class="caixa-menu">
                <h1>NEON DASH</h1>
                <p>CORRE · SALTA · SOBREVIVE</p>

                <button id="btn-jogar" class="botao-neon">
                    JOGAR
                </button>

                <button id="btn-creditos" class="botao-secundario">
                    CRÉDITOS
                </button>
            </div>
        </section>

        <!-- MENU DE PAUSA -->

        <section id="menu-pausa" class="tela-jogo"
            aria-label="Menu de pausa">

            <div class="caixa-menu">
                <h1>PAUSA</h1>
                <p>O jogo está parado</p>

                <button id="btn-continuar" class="botao-neon">
                    CONTINUAR
                </button>

                <button id="btn-reiniciar" class="botao-secundario">
                    RECOMEÇAR
                </button>

                <button id="btn-menu" class="botao-secundario">
                    MENU PRINCIPAL
                </button>
            </div>
        </section>

        <!-- GAME OVER -->

        <section id="menu-derrota" class="tela-jogo">
            <div class="caixa-menu">
                <h1>GAME OVER</h1>
                <p>Tocaste num obstáculo!</p>

                <button id="btn-tentar" class="botao-neon">
                    TENTAR NOVAMENTE
                </button>

                <button id="btn-voltar-menu" class="botao-secundario">
                    MENU PRINCIPAL
                </button>
            </div>
        </section>

        <!-- CRÉDITOS -->

        <section id="menu-creditos" class="tela-jogo"
            aria-label="Créditos">

            <div class="caixa-menu">
                <h1>CRÉDITOS</h1>
                <p>Aluno: Tiago Bolota</p>
                <p>Ano curricular: 26/27</p>
                <p>Curso: Informática Web</p>
                <p>UC: Desenvolvimento de Jogos Web e Móveis</p>
                <p>Docentes: Nuno Carapito</p>

                <button id="btn-voltar" class="botao-neon">
                    VOLTAR
                </button>
            </div>
        </section>

        <!-- INDICADOR DE DASH -->

        <div id="dash-hud">

            <div class="dash-cabecalho">
                <span>ENERGIA DASH</span>
                <span id="dash-status">DISPONÍVEL</span>
            </div>

            <div class="dash-conteudo">

                <span class="dash-tecla">SHIFT</span>

                <div class="dash-barra-fundo">
                    <div id="dash-barra"></div>
                </div>

                <span id="dash-percentagem">100%</span>

            </div>
        </div>

        <!-- INDICAÇÕES DE CONTROLO -->

        <div id="dica-esc">
            ESPAÇO — SALTAR &nbsp; | &nbsp;
            SHIFT — DASH &nbsp; | &nbsp;
            ESC — PAUSA
        </div>
    `;

    document.body.appendChild(interfaceJogo);

    // =====================================
    // BOTÕES
    // =====================================

    interfaceJogo.querySelector('#btn-jogar')
        .addEventListener('click', aoJogar);

    interfaceJogo.querySelector('#btn-continuar')
        .addEventListener('click', aoContinuar);

    interfaceJogo.querySelector('#btn-reiniciar')
        .addEventListener('click', aoRecomecar);

    interfaceJogo.querySelector('#btn-menu')
        .addEventListener('click', aoMenu);

    interfaceJogo.querySelector('#btn-creditos')
        .addEventListener('click', aoCreditos);

    interfaceJogo.querySelector('#btn-voltar')
        .addEventListener('click', aoMenu);

    interfaceJogo.querySelector('#btn-tentar')
        .addEventListener('click', aoRecomecar);

    interfaceJogo.querySelector('#btn-voltar-menu')
        .addEventListener('click', aoMenu);

    // =====================================
    // ELEMENTOS DA INTERFACE
    // =====================================

    const ecras = {
        menu: interfaceJogo.querySelector('#menu-principal'),
        pausa: interfaceJogo.querySelector('#menu-pausa'),
        creditos: interfaceJogo.querySelector('#menu-creditos'),
        derrota: interfaceJogo.querySelector('#menu-derrota')
    };

    const dica = interfaceJogo.querySelector('#dica-esc');

    const dashHUD = interfaceJogo.querySelector('#dash-hud');
    const dashBarra = interfaceJogo.querySelector('#dash-barra');
    const dashStatus = interfaceJogo.querySelector('#dash-status');
    const dashPercentagem = interfaceJogo.querySelector('#dash-percentagem');

    // =====================================
    // ATUALIZAR BARRA DO DASH
    // =====================================

    function atualizarDash(progresso) {

        const valor = Math.max(
            0,
            Math.min(1, progresso)
        );

        const percentagem = Math.round(valor * 100);

        dashBarra.style.width = `${percentagem}%`;

        dashPercentagem.textContent = `${percentagem}%`;

        if (percentagem >= 100) {
            dashStatus.textContent = 'DISPONÍVEL';
            dashStatus.style.color = '#00ffff';
        } else {
            dashStatus.textContent = 'A RECARREGAR';
            dashStatus.style.color = '#facc15';
        }
    }

    // =====================================
    // MOSTRAR ESTADO
    // =====================================

    function mostrar(estado) {

        for (const [nome, ecra] of Object.entries(ecras)) {
            ecra.classList.toggle('ativa', nome === estado);
        }

        dica.classList.toggle('visivel', estado === 'jogar');

        dashHUD.classList.toggle('visivel', estado === 'jogar');

        if (estado !== 'jogar') {
            atualizarDash(1);
        }

        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }
    }

    atualizarDash(1);
    mostrar('menu');

    return {
        mostrar,
        atualizarDash
    };
}
