import { Livro } from "../model/Livro";


export interface LivroRepository {
    listar(): Livro[];                  
    buscarPorId(id: number): Livro | null;
    adicionar(livro: Livro): void;      
    atualizar(livro: Livro): void;      
    remover(id: number): void;         
}