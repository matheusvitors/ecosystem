/** Configurações básicas */

import { GRID_SIZE, WORLD_WIDTH } from "./constants";

const canvas = document.getElementById('world');
const context = canvas.getContext('2d');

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


