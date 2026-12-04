
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Coloquei aqui a lógica para classificar nosso herói
function classificarHeroi(nome, xp) {
    let nivel;

    if (xp <= 1000) {
        nivel = "Ferro";
    } else if (xp <= 2000) {
        nivel = "Bronze";
    } else if (xp <= 5000) {
        nivel = "Prata";
    } else if (xp <= 7000) {
        nivel = "Ouro";
    } else if (xp <= 8000) {
        nivel = "Platina";
    } else if (xp <= 9000) {
        nivel = "Ascendente";
    } else if (xp <= 10000) {
        nivel = "Imortal";
    } else {
        nivel = "Radiante";
    }

    console.log(`O Herói de nome ${nome} está no nível de ${nivel}`);
}

// Utilizei aqui o laço de repetição.
let continuar = true;

function cadastrarHeroi() {
    if (!continuar) {
        rl.close();
        return;
    }

    rl.question("Digite o nome do herói: ", (nome) => {
        rl.question("Digite a quantidade de XP: ", (resposta) => {

            let xp = Number(resposta);

            if (nome.trim() === "" || !Number.isInteger(xp) || xp < 0) {
                console.log("Nome ou XP inválido! Tente novamente.\n");
                cadastrarHeroi();
                return;
            }

            classificarHeroi(nome, xp);

            rl.question("\nDeseja cadastrar outro herói? (s/n): ", (resposta) => {
                continuar = resposta.toLowerCase() === "s";

                console.log("");

                cadastrarHeroi();
            });
        });
    });
}

cadastrarHeroi();
