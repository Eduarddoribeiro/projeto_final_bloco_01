import readline = require("readline-sync");
import { LivroDigital } from "./src/model/LivroDigital";
import { LivroFisico } from "./src/model/LivroFisico";
import { LivroController } from "./src/controller/LivroController";

export function main() {

    const controller = new LivroController();

    controller.adicionar(new LivroFisico(1, "O Iluminado", "Stephen King", 44.9, "Suspense", 300));
    controller.adicionar(new LivroDigital(2, "Flores para Algernon", "Charlie", 59, "Drama", 5));

    let opcao: number;

    while (true) {

        console.log("===================================");
        console.log("         Livraria do Sul           ");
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
                controller.listar();
                keyPress();
                break;

            case 2:
                console.log("Adicionando um novo livro...");
                const tipo = readline.question("Tipo (F = Fisico, D = Digital): ").toUpperCase();
                const id = Number(readline.question("ID: "));
                const titulo = readline.question("Titulo: ");
                const autor = readline.question("Autor: ");
                const preco = Number(readline.question("Preco: "));
                const genero = readline.question("Genero: ");

                if (tipo === "F") {
                    const peso = Number(readline.question("Peso em gramas: "));
                    controller.adicionar(new LivroFisico(id, titulo, autor, preco, genero, peso));
                } else {
                    const tamanhoArquivo = Number(readline.question("Tamanho do arquivo (MB): "));
                    controller.adicionar(new LivroDigital(id, titulo, autor, preco, genero, tamanhoArquivo));
                }
                keyPress();
                break;

            case 3:
                console.log("Removendo livro...");
                const idRemover = Number(readline.question("ID do livro: "));
                controller.remover(idRemover);
                keyPress();
                break;

            case 4:
                console.log("Buscando livro...");
                const idBuscar = Number(readline.question("ID do livro: "));
                const livro = controller.buscarPorId(idBuscar);
                if (livro) livro.listar();
                else console.log("Livro não encontrado!");
                keyPress();
                break;

            case 5:
                console.log("Atualizando livro...");
                const idAtualizar = Number(readline.question("ID do livro: "));
                const livroAtual = controller.buscarPorId(idAtualizar);
                if (livroAtual) {
                    livroAtual.titulo = readline.question("Novo titulo: ");
                    livroAtual.autor = readline.question("Novo autor: ");
                    livroAtual.preco = Number(readline.question("Novo preco: "));
                    controller.atualizar(livroAtual);
                } else console.log("Livro não encontrado!");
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
