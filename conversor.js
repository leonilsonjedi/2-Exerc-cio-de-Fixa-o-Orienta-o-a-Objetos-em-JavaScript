class Conversor {
  // 1. Conversão de Temperatura
  celsiusParaFahrenheit(celsius) {
    const fahrenheit = (9 / 5) * celsius + 32;
    return fahrenheit;
  }

  // 2. Conversão de Distância
  quilometrosParaMilhas(km) {
    const milhas = km * 0.621371;
    return milhas;
  }

  // 3. Conversão de Tempo
  minutosParaHoras(minutos) {
    const horas = minutos / 60;
    return horas;
  }
}

// Exportação da Classe
export { Conversor };