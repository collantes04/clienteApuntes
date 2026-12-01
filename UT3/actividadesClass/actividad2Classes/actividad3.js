"use strict";

class Criptomoneda{

    //He visto que la mejor nomenclatura para 
    //el constructor es con _ delante del nombre que sea
    constructor(nombre, simbolo, precio){

        //Controlar que cada parámetro sea del tipo que debe ser en el constructo
        //control de errores
        if (typeof nombre === "string" && typeof simbolo === "string" && typeof precio === "number") {
            this._nombre = nombre;
            this._simbolo = simbolo;
            this._precio = precio;   
        } else {
            return "Uno de los parámetros introducidos nos es del tipo correcto";
        }
    }

    //actualizar precio lo trato como un setter
    set actualizarPrecio(precioNuevo){
        this._precio = precioNuevo;
    }

    mostrarInfo(){
        return `-----------${this._nombre}-----------\nSímbolo: ${this._simbolo}\nPrecio actual: ${this._precio} $`;
    }

    calcularValorEnEuros(tipocambio){
        return this._precio*tipocambio;
    }

}

class Criptoflus extends Criptomoneda{

    constructor(_nombre, _simbolo, _precio){
        if (typeof _nombre === "string" && typeof _simbolo === "string" && typeof _precio === "number") {
            super(_nombre, _simbolo, _precio);
        } else {
            return "Uno de los parámetros introducidos nos es del tipo correcto";
        }
    }

    simularCaida(){
        return this._precio*0.3 + "$";
    }
}

let c1 = new Criptoflus("Puyacoin", "PCN", 1000000);
let c2 = new Criptoflus("Bitcoin", "BTC", 40000);
let c3 = new Criptoflus("Etherium", "ETH", 15000);

document.getElementById("c1").innerText = c1.mostrarInfo()  + `\n-----Cambio a euros----\n ${c1.calcularValorEnEuros(0.92)}€`;
document.getElementById("c2").innerText = c2.mostrarInfo();
document.getElementById("c3").innerText = c3.mostrarInfo() + `\n----Caída simulada del 30%----\n ${c3.simularCaida()}`;