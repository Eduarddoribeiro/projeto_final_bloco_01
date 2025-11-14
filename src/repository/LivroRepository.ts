import { Livro } from "../model/Livro";


export interface LivroRepository {
    listar(): void;                  
    buscarPorId(id: number): Livro | null;
    adicionar(livro: Livro): void;      
    atualizar(livro: Livro): void;      
    remover(id: number): void;         
}