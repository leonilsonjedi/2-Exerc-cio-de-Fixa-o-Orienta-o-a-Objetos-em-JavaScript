import { Conversor } from './conversor.js';

const conversor = new Conversor();

// Testes solicitados
const testeTemperatura = conversor.celsiusParaFahrenheit(25);
console.log(`25°C = ${testeTemperatura}°F\n`);

const testeDistancia = conversor.quilometrosParaMilhas(10);
console.log(`10 km = ${testeDistancia} milhas\n`);

const testeTempo = conversor.minutosParaHoras(150);
console.log(`150 minutos = ${testeTempo} horas`);
