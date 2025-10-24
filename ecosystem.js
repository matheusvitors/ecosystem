/** Configurações básicas */

const canvas = document.getElementById('world');
const context = canvas.getContext('2d');

const GRID_SIZE = 10;
const WORLD_WIDTH = canvas.width / GRID_SIZE;
const WORLD_HEIGHT= canvas.height / GRID_SIZE;

/** Entidades */

class Plantas {
    constructor(x, y) {
        this.y = x;
        this.y = y;
    }
}

class Animal {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.energia = 100;
    }

	mover() {
		//movimenta aleatoriamente 1 célula em qualquer direção // +1, 0, -1
		this.x += Math.floor(Math.random() * 3) - 1;
		this.y += Math.floor(Math.random() * 3) - 1;

		//impede de sair do mapa
		this.x = Math.max(0, Math.min(WORLD_WIDTH - 1, this.x));
		this.y = Math.max(0, Math.min(WORLD_WIDTH - 1, this.y));

		this.energia -= 1;
	}

	comer(plantas) {
		//procura planta na posição
		const achouPlanta = plantas.find(planta => planta.x === this.x && planta.y === this.y);

		if(achouPlanta) {
			this.energia += 20;
			plantas.splice(plantas.indexOf(achouPlanta), 1); //remove a planta
		}
	}

	estaMorto() {
		return this.energia <= 0;
	}
}

/** Mundo */

let animais = [new Animal(10,10)];
let plantas = Array.from({length: 30}, () => new Plantas(
	Math.floor(Math.random() * WORLD_WIDTH),
	Math.floor(Math.random() * WORLD_HEIGHT)
))

/** Lógica */

function update() {
	//move e alimenta animais
	animais.forEach(animal => {
		animal.mover();
		animal.comer(plantas);
	})

	//remove animais mortos
	animais = animais.filter(animal => !animal.estaMorto());

	//chance de nascer nova planta
	const CHANCE_NOVA_PLANTA = 0.02
	const LIMITE_ANIMAIS = 30
	if(Math.random() < CHANCE_NOVA_PLANTA && animais.length < LIMITE_ANIMAIS) {
		const parent = animais[Math.floor(Math.random() * animais.length)];
		animais.push(new Animal(parent.x, parent.y));
	}
}

/** Desenho do canvas */
function draw() {
	context.clearRect(0, 0, canvas.clientWidth, canvas.height);

	context.fillStyle = 'limegreen';
	plantas.forEach(planta => context.fillRect(planta.x * GRID_SIZE, planta.y * GRID_SIZE, GRID_SIZE -1, GRID_SIZE -1));

	context.fillStyle = 'saddlebrown';
	animais.forEach(animal => context.fillRect(animal.x * GRID_SIZE, animal.y * GRID_SIZE, GRID_SIZE -1, GRID_SIZE -1));

}

const VELOCIDADE_SIMULACAO = 2000 //Milissegundo
let ultimoUpdate = 0;

/** loop principal */
function loop(timestamp) {
	if(timestamp - ultimoUpdate > VELOCIDADE_SIMULACAO){
		update();
		draw();
		requestAnimationFrame(loop);
	}

	requestAnimationFrame(loop)
}

loop();

