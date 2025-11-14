export class Livro {

    protected _id: number;
    protected _titulo: string;
    protected _autor: string;
    protected _preco: number;
    protected _genero: string;

    constructor(id: number, titulo: string, autor: string, preco: number, genero: string) {
        this._titulo = titulo;
        this._autor = autor;
        this._preco = preco;
        this._genero = genero;
        this._id = id;
    }

    public get id() {
        return this._id;
    }
    public get titulo() {
        return this._titulo;
    }
    public get autor() {
        return this._autor;
    }
    public get preco() {
        return this._preco;
    }
    public get genero() {
        return this._genero;
    }

    public set id(id: number) {
         this._id = id;
    }
    public set titulo(titulo: string) {
         this._titulo = titulo;
    }
    public set autor(autor: string) {
         this._autor = autor;
    }
    public set preco(preco: number) {
         this._preco = preco;
    }
    public set genero(genero: string) {
        this._genero = genero;
    }


    public listar(): void {
        console.log("\n----- Livro ------");
        console.log(`ID: ${this._id}`);
        console.log(`Título: ${this._titulo}`);
        console.log(`Autor: ${this._autor}`);
        console.log(`Preço: R$ ${this._preco}`);
        console.log(`Gênero: ${this._genero}`);
    }
}