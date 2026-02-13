
import { Idojaras } from "./idojaras.js";
import { toString } from "./idojaras.js";
import { idojaraskezelo } from "./idojaraskezelo.js";
import { Beolvas } from "./idojaraskezelo.js";

let adatok = [];
let idojaras = new Idojaras();
idojaras.days = 1;
idojaras.min_temp = -5;
idojaras.max_temp = 0;
idojaras.text = "Esős";
console.log(toString(idojaras));
//adatok.push(...Beolvas());
console.log(Beolvas());
console.log(idojaraskezelo());


//adatok.forEach(element => {
//   console.log(element);});
//let legmelegebb = adatok[0];
//adatok.forEach(element => {
//    if (element.max_temp > legmelegebb.max_temp) { 
//        legmelegebb = element;}});
//console.log("A legmelegebb nap:", legmelegebb);

