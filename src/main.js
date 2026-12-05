import './style.css';
import { iniciarNeonDash } from './Scripts/GameManager.js';

// Ponto de entrada: a lógica do jogo está organizada nos módulos.
iniciarNeonDash().catch((erro) => {
    console.error('Erro ao iniciar o Neon Dash:', erro);
});
