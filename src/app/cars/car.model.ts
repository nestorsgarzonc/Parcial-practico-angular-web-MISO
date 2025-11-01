export class GroupedCars {
    marca: string;
    numeroAutos: number;

    constructor(marca: string, numeroAutos: number) {
        this.marca = marca;
        this.numeroAutos = numeroAutos;
    }
}

export class CarModel {
    constructor(
        id: number,
        marca: string,
        linea: string,
        referencia: string,
        modelo: number,
        kilometraje: number,
        color: string,
        imagen: string
    ) {
        this.id = id;
        this.marca = marca;
        this.linea = linea;
        this.referencia = referencia;
        this.modelo = modelo;
        this.kilometraje = kilometraje;
        this.color = color;
        this.imagen = imagen;
    }

    id: number;
    marca: string
    linea: string;
    referencia: string
    modelo: number;
    kilometraje: number
    color: string;
    imagen: string;
}
