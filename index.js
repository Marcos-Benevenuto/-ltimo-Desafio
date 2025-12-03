class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque = ""; 

    if (this.tipo === "mago") {
        ataque = "magia"; 
    } else if (this.tipo === "guerreiro") {
        ataque = "espada";
    } else if (this.tipo === "monge") { 
        ataque = "artes marciais";
    } else if (this.tipo === "ninja") {
        ataque = "shuriken";
    }

    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}


let heroiMago = new Heroi("Gabriel", 100, "mago");
let heroiGuerreiro = new Heroi("Erik", 100, "guerreiro");
let heroiNinja = new Heroi("Magrelos", 100, "ninja");
let heroiMonge = new Heroi("Braham", 30, "monge");

heroiMago.atacar();
heroiGuerreiro.atacar();
heroiNinja.atacar();
heroiMonge.atacar();

