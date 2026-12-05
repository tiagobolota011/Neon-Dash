
export function criarInterfaceFimNivel({
    aoRecomecar,
    aoMenu
}) {

    const fundo = document.createElement('div');

    fundo.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 2000;
        display: none;
        align-items: center;
        justify-content: center;
        background: rgba(3, 5, 20, 0.82);
        font-family: Arial, sans-serif;
    `;

    const painel = document.createElement('div');

    painel.style.cssText = `
        width: min(440px, 90vw);
        padding: 35px;
        background: #0d1028;
        border: 2px solid #00ffff;
        border-radius: 18px;
        box-shadow: 0 0 25px #00ffff44;
        text-align: center;
        color: white;
        box-sizing: border-box;
    `;

    const titulo = document.createElement('h1');

    titulo.style.cssText = `
        color: #00ffff;
        font-size: 34px;
        margin: 0 0 15px;
        text-shadow: 0 0 15px #00ffff;
    `;

    const descricao = document.createElement('p');

    descricao.style.cssText = `
        color: #d4c5e9;
        font-size: 17px;
        line-height: 1.5;
        margin-bottom: 25px;
        white-space: pre-line;
    `;

    const botaoRecomecar = document.createElement('button');

    botaoRecomecar.textContent = 'JOGAR NOVAMENTE';

    botaoRecomecar.style.cssText = `
        width: 100%;
        padding: 17px;
        background: #00ffff;
        color: #07101f;
        font-size: 16px;
        font-weight: bold;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        margin-bottom: 12px;
    `;

    const botaoMenu = document.createElement('button');

    botaoMenu.textContent = 'MENU PRINCIPAL';

    botaoMenu.style.cssText = `
        width: 100%;
        padding: 17px;
        background: transparent;
        border: 2px solid #b84dff;
        color: #c982ff;
        font-size: 16px;
        font-weight: bold;
        border-radius: 8px;
        cursor: pointer;
    `;

    botaoRecomecar.addEventListener('click', () => {
        esconder();
        aoRecomecar();
    });

    botaoMenu.addEventListener('click', () => {
        esconder();
        aoMenu();
    });

    painel.append(
        titulo,
        descricao,
        botaoRecomecar,
        botaoMenu
    );

    fundo.appendChild(painel);
    document.body.appendChild(fundo);

    function mostrar({ venceu, chaves, tempo }) {

        if (venceu) {

            titulo.textContent = 'NÍVEL CONCLUÍDO!';

            descricao.textContent =
                `🏆 NOTA MÁXIMA\n` +
                `🔑 Chaves: ${chaves}/3\n` +
                `⏱ Tempo: ${tempo.toFixed(1)} segundos`;

        } else {

            titulo.textContent = 'PORTA BLOQUEADA!';

            descricao.textContent =
                `Precisas das 3 chaves para sair.\n` +
                `🔑 Recolhidas: ${chaves}/3\n` +
                `Tenta novamente para concluir o nível.`;
        }

        fundo.style.display = 'flex';
    }

    function esconder() {
        fundo.style.display = 'none';
    }

    return {
        mostrar,
        esconder
    };
}
