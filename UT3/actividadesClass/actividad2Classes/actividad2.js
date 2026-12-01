"use strict";

class Publicacion{
    
    #anioPublicacion;
    constructor(titulo, autor, anioPublicacion){
        this.titulo = titulo;
        this._autor = autor;
        this.#anioPublicacion = anioPublicacion;
    }

    set anioPublicacion(anioPub){
        this.#anioPublicacion = anioPub;
    }

    get anioPublicacion(){
        return this.#anioPublicacion;
    }
    
    get autor(){
        return this._autor;
    }

    informacion(){
        return `Titulo: ${this.titulo}\nAutor: ${this._autor}\nAño de publicacion: ${this.#anioPublicacion}`;
    }
}


class Libro extends Publicacion{
    constructor(titulo, autor, anioPublicacion, numPagina){
        super(titulo, autor, anioPublicacion);
        this.numPagina = numPagina;
    }

    sobreescribirInformacion(){
        return super.informacion() + `\nNumero de páginas: ${this.numPagina}`
    }
}

class Revista extends Publicacion{
    
    constructor(titulo, autor, anioPublicacion, volumen){
        super(titulo, autor, anioPublicacion);
        this.volumen = volumen;
    }

    
    sobreescribirInformacion(){
        return super.informacion() + `\nVolumen: ${this.volumen}`
    }
}

class Biblioteca{

    constructor(){
        this._publicaciones = [];
    }

    agregarPublicacion(publicacion){
        if (publicacion instanceof Publicacion) {
                this._publicaciones.push(publicacion);
                return publicacion;
            } else {
                return "No es una publicación";
            }
    }

    bucarPorAutor(autor){
        let devolver = this._publicaciones.filter(aut => aut.autor === autor);
        let str = "";
        for (const p of devolver) {
            str += p.informacion() + "\n------------------------"
        }
        return `Todas las obras de ${autor} son:\n${str}`;
    }

    listarPublicaciones(){
        let str = "------------Todas las publicaciones de la biblioteca------------\n";
        if (this._publicaciones.length === 0) {
            str = "La biblioteca no tiene publicaciones";
        } else {
            for (const p of this._publicaciones) {
                str += p.informacion() + "\n-----------------\n";
            }
        }

        return str;
    }
}

let biblioteca = new Biblioteca();

// Libros
let libro1 = new Libro("Don Quijote de la Mancha", "Miguel de Cervantes", 1605, 863);
let libro2 = new Libro("Cien años de soledad", "Gabriel García Márquez", 1967, 471);
let libro3 = new Libro("1984", "George Orwell", 1949, 328);

// Revistas
let revista1 = new Revista("National Geographic", "Susan Goldberg", 2022, 15);
let revista2 = new Revista("Historia", "National Geographic", 2021, 28);
let revista3 = new Revista("Scientific American", "Laura Helmuth", 2020, 35);

// Agregar publicaciones a la biblioteca
biblioteca.agregarPublicacion(libro1);
biblioteca.agregarPublicacion(libro2);
biblioteca.agregarPublicacion(libro3);

biblioteca.agregarPublicacion(revista1);
biblioteca.agregarPublicacion(revista2);
biblioteca.agregarPublicacion(revista3);


document.getElementById("filtAu").innerText = biblioteca.bucarPorAutor("George Orwell");
document.getElementById("listado").innerText = biblioteca.listarPublicaciones();