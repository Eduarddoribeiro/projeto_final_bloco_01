import { Livro } from "../model/Livro";
import { LivroRepository } from "../repository/LivroRepository";

export class LivroController implements LivroRepository {

    private listaLivros: Array<Livro> = new Array();
    numero: number = 0;
    listar(): void {
        for (let livro of this.listaLivros) {
            livro.listar();
        }
    }


    adicionar(livro: Livro): void {
        let buscaLivro = this.buscarNoArray(livro.id);

        if (buscaLivro != null) {
            console.log(`Livro com ID ${livro.id} já existe!`);
        } else {
            this.listaLivros.push(livro);
            console.log(`O livro "${livro.titulo}" foi adicionado com sucesso!`);
        }
    }

    public atualizar(livro: Livro): void {
        let buscaLivro = this.buscarNoArray(livro.id);

        if (buscaLivro != null) {
            this.listaLivros[this.listaLivros.indexOf(buscaLivro)] = livro;
            console.log(`O livro "${livro.titulo}" foi atualizado com sucesso!`);
        } else {
            throw new Error(`Livro com ID ${livro.id} não encontrado!`);
        }
    }

    public remover(id: number): void {
        let buscaLivro = this.buscarNoArray(id);

        if (buscaLivro != null) {
            this.listaLivros.splice(this.listaLivros.indexOf(buscaLivro), 1);
            console.log(`O livro "${buscaLivro.titulo}" foi removido com sucesso!`);
        } else {
            throw new Error(`Livro com ID ${id} não encontrado!`);
        }
    }

    public buscarNoArray(id: number): Livro | null {
        for (let livro of this.listaLivros) {
            if (livro.id === id) {
                return livro;
            }
        }
        return null;
    }

    buscarPorId(id: number): Livro | null {
        return this.buscarNoArray(id);
    }
}


