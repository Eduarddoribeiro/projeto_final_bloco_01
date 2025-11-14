import { Livro } from "./Livro";

export class LivroDigital extends Livro {

    protected _tamanhoArquivo: number;

    constructor(id: number, titulo: string, autor: string, preco: number, genero: string, tamanhoArquivo: number) {
        super(id, titulo, autor, preco, genero);
        this._tamanhoArquivo = tamanhoArquivo;
    }

    public get tamanhoArquivo() {
        return this._tamanhoArquivo
    }

    public set tamanhoArquivo(tamanhoArquivo: number) {
        this._tamanhoArquivo = tamanhoArquivo;
    }

    public override listar(): void {
        super.listar();
        console.log(`Tamanho do arquivo: ${this._tamanhoArquivo} MB`);
    }
}