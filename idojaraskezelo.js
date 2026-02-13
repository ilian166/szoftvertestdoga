import * as readline from 'node:readline/promises';
import fs from 'node:fs';
import { Idojaras } from "./idojaras.js";
import { toString } from "./idojaras.js";


export async function idojaraskezelo() {
const d = new Date();
let day = d.getDay();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let idojaras = new Idojaras();
idojaras.days = day
idojaras.min_temp = await rl.question("Mennyi a minimum hőmérséklet? ");
idojaras.max_temp = await rl.question("Mennyi a maximum hőmérséklet? ");
idojaras.text = await rl.question("Milyen az időjárás? ");
rl.close();
return toString(idojaras);

}


export function Beolvas()
{
    let datas = [];
    const data = fs.readFileSync('idojaras.csv', 'utf-8');
    data.split('\n').forEach(line => {
    const [days, min_temp, max_temp, text] = line.split(';');
    let idojaras = new Idojaras();
    idojaras.days = parseInt(days);
    idojaras.min_temp = parseInt(min_temp);
    idojaras.max_temp = parseInt(max_temp);
    idojaras.text = text;
    datas.push(toString(idojaras));
    });
    return datas;
   }

