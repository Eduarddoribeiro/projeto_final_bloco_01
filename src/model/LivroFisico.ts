import { Livro } from "./Livro";

export class LivroFisico extends Livro {

    protected _peso: number;

    constructor(id: number, titulo: string, autor: string, preco: number, genero: string, peso: number) {
        super(id, titulo, autor, preco, genero);
        this._peso = peso;
    }

    public get peso() {
        return this._peso;
    }

    public set peso(peso: number) {
        this._peso = peso;
    }

    public override listar(): void {
        super.listar();
        console.log(`Peso: ${this._peso}g`);
    }
}