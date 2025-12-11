//Desafio 3 DIO - Escrevendo as classes de um jogo

// Criando a classe Heroi
class Heroi {
    // Contrutor para iniciar as propriedades
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    // Criando o método usando Switch
    atacar() {
        // Variável para armazenar o ataque dependendo do tipo de arma
        let ataque;
        switch (this.tipo) {
            case 'mago':
                ataque = 'magia'
                break;
            case 'guerreiro':
                ataque = 'espada'
                break;
            case 'monge':
                ataque = 'artes marciais'
                break;
            case 'ninja':
                ataque = 'shuriken'
                break;
        }
        // Mensagem final do ataque concatenando o tipo do heroi e seu ataque
        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}