import readline = require("readline-sync");
import { LivroDigital } from "./src/model/LivroDigital";
import { LivroFisico } from "./src/model/LivroFisico";


export function main() {

    let opcao: number;

    const livroFisico: LivroFisico = new LivroFisico(1, "O Iluminado", "Stephen King", 39.9, "Suspense", 300);
    livroFisico.listar();
    livroFisico.preco = 44.9;
    livroFisico.listar();

    const livroDigital: LivroDigital = new LivroDigital(2, "Clean Code", "Robert C. Martin", 49.9, "Programação", 5);
    livroDigital.listar();
    livroDigital.preco = 59.9;
    livroDigital.listar();


    while (true) {

        console.log("===================================");
        console.log("         Livraria do Sul       ");
        console.log("===================================");
        console.log("1 - Listar livros");
        console.log("2 - Adicionar livro");
        console.log("3 - Remover livro");
        console.log("4 - Buscar livro");
        console.log("5 - Atualizar livro");
        console.log("6 - Sair");
        console.log("===================================");
        console.log("Entre com a opção desejada: ");

        opcao = readline.questionInt("");

        switch (opcao) {

            case 1:
                console.log("Listando livros...");

                keyPress();
                break;

            case 2:
                console.log("Adicionando um novo livro...");

                keyPress()
                break;

            case 3:
                console.log("Removendo livro...");

                keyPress();
                break;

            case 4:
                console.log("Buscando livro...");

                keyPress();
                break;

            case 5:
                console.log("Atualizando livro...");

                keyPress();
                break;


            case 6:
                console.log("A Livraria do Sul agradece sua visita. Até breve!");
                process.exit(0);

            default:
                console.log("Opção inválida! Tente novamente.");

                keyPress();
                break;
        }
    }
}

function keyPress(): void {
    console.log("\nPressione enter para continuar...");
    readline.question("");
}

main();
