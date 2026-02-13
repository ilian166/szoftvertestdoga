export class Idojaras {
    constructor() {
        this.days = 0;
        this.min_temp = 0;
        this.max_temp = 0;
        this.text = "";
    }
}
export function toString(Idojaras) {
    return `${Idojaras.days} ${Idojaras.min_temp} ${Idojaras.max_temp} ${Idojaras.text}`;   
}