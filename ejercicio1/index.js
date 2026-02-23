// 1. Open-Meteo (coordenadas)
function fetchOpenMeteo() {
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=4.5339&longitude=-75.6811&current_weather=true&temperature_unit=celsius';
  return fetch(url)
    .then(res => {
      if (!res.ok) throw new Error(`Open-Meteo error: ${res.status}`);
      return res.json();
    })
    .then(data => ({
      fuente: 'Open-Meteo',
      temperatura: data.current_weather.temperature
    }));
}

// 2. wttr.in con coordenadas (corregido)
function fetchWttr() {
  const url = 'https://wttr.in/4.5339,-75.6811?format=j1';
  return fetch(url)
    .then(res => {
      if (!res.ok) throw new Error(`wttr.in error: ${res.status}`);
      return res.json();
    })
    .then(data => ({
      fuente: 'wttr.in',
      temperatura: parseFloat(data.current_condition[0].temp_C)
    }));
}

// 3. 7Timer (tercera fuente real, sin clave)
function fetch7Timer() {
  const url = 'http://www.7timer.info/bin/api.pl?lon=-75.6811&lat=4.5339&product=civil&output=json';
  return fetch(url)
    .then(res => {
      if (!res.ok) throw new Error(`7Timer error: ${res.status}`);
      return res.json();
    })
    .then(data => ({
      fuente: '7Timer',
      temperatura: data.dataseries[0].temp2m // temperatura a 2m en el período actual
    }));
}

async function obtenerClimaRapido() {
  try {
    const resultado = await Promise.any([
      fetchOpenMeteo(),
      fetchWttr(),
      fetch7Timer()
    ]);
    console.log(`🌤️ Clima en Armenia (Colombia): ${resultado.temperatura}°C (fuente: ${resultado.fuente})`);
  } catch (error) {
    console.error('❌ Todas las fuentes fallaron:', error);
  }
}

obtenerClimaRapido();