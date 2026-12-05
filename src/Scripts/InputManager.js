
// Reúne as teclas usadas pelo jogador num único módulo.
export function configurarControlos({ aoSaltar, aoEsc, aoDash }) {

    window.addEventListener('keydown', (evento) => {

        // SALTAR - ESPAÇO
        if (evento.code === 'Space') {
            evento.preventDefault();

            if (!evento.repeat) {
                aoSaltar();
            }
        }

        // PAUSAR - ESC
        if (evento.code === 'Escape') {
            evento.preventDefault();

            if (!evento.repeat) {
                aoEsc();
            }
        }

        // DASH - SHIFT
        if (
            evento.code === 'ShiftLeft' ||
            evento.code === 'ShiftRight'
        ) {
            evento.preventDefault();

            if (!evento.repeat) {
                aoDash?.();
            }
        }
    });
}
