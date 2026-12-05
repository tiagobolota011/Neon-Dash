
export function criarInterfaceChaves(total = 3) {

    const painelAntigo =
        document.getElementById('neondash-chaves');

    if (painelAntigo) {
        painelAntigo.remove();
    }

    const painel = document.createElement('div');

    painel.id = 'neondash-chaves';

    painel.style.cssText = `
        position: fixed;
        top: 235px;
        right: 16px;
        z-index: 100;
        min-width: 170px;
        padding: 14px 18px;
        border: 1px solid #00ffff;
        border-radius: 12px;
        background: rgba(6, 10, 30, 0.92);
        color: white;
        font-family: Arial, sans-serif;
        box-shadow: 0 0 12px #00ffff33;
        display: none;
    `;

    const titulo = document.createElement('div');
    titulo.textContent = 'CHAVES DO NIVEL';
    titulo.style.cssText = `
        font-size: 13px;
        font-weight: bold;
        margin-bottom: 10px;
    `;

    const contador = document.createElement('div');
    contador.style.cssText = `
        font-size: 22px;
        font-weight: bold;
        color: #ffd700;
    `;

    painel.append(titulo, contador);
    document.body.appendChild(painel);

    function atualizar(quantidade) {
        contador.textContent =
            `🔑 ${quantidade} / ${total}`;
    }

    function mostrar(visivel) {
        painel.style.display =
            visivel ? 'block' : 'none';
    }

    atualizar(0);

    return {
        atualizar,
        mostrar
    };
}
