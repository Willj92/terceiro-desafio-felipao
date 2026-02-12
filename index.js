class heroi{
    constructor(nome, classe, idade = "desconhecida"){
        this.nome = nome
        this.idade = idade
        this.classe = classe
    }

    tipoAtaque(classe){
        switch(classe){
            case "guerreiro":
                return "espada"
            break
            case "mago":
                return "magia"
            break
            case "monge":
                return "artes marciais"
            break
            case "ninja":
                return "shuriken"
            break
            case "ladino":
                return "adaga"
            break

            default: 
                return "tapa"
            break
        }
    }
}


const char1 = new heroi("Will", "ladino", 33)
const char2 = new heroi("Joaozinho", "guerreiro")


console.log(`O ${char1.classe} ${char1.nome} atacou usando ${char1.tipoAtaque(char1.classe)}`)
console.log(`O ${char2.classe} ${char2.nome} atacou usando ${char1.tipoAtaque(char2.classe)}`)

