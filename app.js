const datosAnuales = [
  { year: 2019, "GASOLINA PREMIUM": 227.67, "GASOLINA REGULAR": 212.87, "GASOIL REGULAR": 177.70, "GASOIL OPTIMO": 190.60, "GLP": 98.91 },
  { year: 2020, "GASOLINA PREMIUM": 204.13, "GASOLINA REGULAR": 191.33, "GASOIL REGULAR": 148.74, "GASOIL OPTIMO": 160.89, "GLP": 103.55 },
  { year: 2021, "GASOLINA PREMIUM": 252.84, "GASOLINA REGULAR": 237.48, "GASOIL REGULAR": 185.43, "GASOIL OPTIMO": 204.47, "GLP": 130.13 },
  { year: 2022, "GASOLINA PREMIUM": 291.29, "GASOLINA REGULAR": 272.71, "GASOIL REGULAR": 219.67, "GASOIL OPTIMO": 239.12, "GLP": 147.25 },
  { year: 2023, "GASOLINA PREMIUM": 292.97, "GASOLINA REGULAR": 274.23, "GASOIL REGULAR": 221.45, "GASOIL OPTIMO": 239.64, "GLP": 139.16 },
  { year: 2024, "GASOLINA PREMIUM": 290.07, "GASOLINA REGULAR": 272.37, "GASOIL REGULAR": 221.44, "GASOIL OPTIMO": 239.07, "GLP": 133.03 },
  { year: 2025, "GASOLINA PREMIUM": 290.00, "GASOLINA REGULAR": 272.00, "GASOIL REGULAR": 222.92, "GASOIL OPTIMO": 240.53, "GLP": 134.55 },
  { year: 2026, "GASOLINA PREMIUM": 296.78, "GASOLINA REGULAR": 278.44, "GASOIL REGULAR": 229.11, "GASOIL OPTIMO": 248.78, "GLP": 137.00 }
];

const datosMensuales2026 = [
  { mes: "Enero", premium: 290.00, regular: 272.00, gasoil: 221.60, optimo: 242.00, glp: 137.00 },
  { mes: "Febrero", premium: 290.00, regular: 272.00, gasoil: 221.00, optimo: 242.00, glp: 137.00 },
  { mes: "Marzo", premium: 295.00, regular: 277.00, gasoil: 229.00, optimo: 247.00, glp: 137.00 },
  { mes: "Abril", premium: 309.50, regular: 290.50, gasoil: 242.50, optimo: 261.50, glp: 137.00 },
  { mes: "Mayo", premium: 314.00, regular: 294.00, gasoil: 246.00, optimo: 266.00, glp: 137.00 }
];

const opcionesGenerales = {
  responsive: true,
  plugins: {
    legend: {
      labels: {
        color: "#ffffff"
      }
    }
  },
  scales: {
    x: {
      ticks: { color: "#cbd5e1" },
      grid: { color: "rgba(255,255,255,0.08)" }
    },
    y: {
      ticks: {
        color: "#cbd5e1",
        callback: value => "RD$ " + value
      },
      grid: { color: "rgba(255,255,255,0.08)" }
    }
  }
};

const ctxAnual = document.getElementById("graficoAnual");
const combustibleSelect = document.getElementById("combustibleSelect");

let graficoAnual = new Chart(ctxAnual, {
  type: "line",
  data: {
    labels: datosAnuales.map(item => item.year),
    datasets: [{
      label: "Gasolina Premium",
      data: datosAnuales.map(item => item["GASOLINA PREMIUM"]),
      borderColor: "#38bdf8",
      backgroundColor: "rgba(56,189,248,0.2)",
      borderWidth: 3,
      tension: 0.35,
      fill: true,
      pointRadius: 5
    }]
  },
  options: opcionesGenerales
});

combustibleSelect.addEventListener("change", () => {
  const combustible = combustibleSelect.value;

  graficoAnual.data.datasets[0].label = combustible;
  graficoAnual.data.datasets[0].data = datosAnuales.map(item => item[combustible]);
  graficoAnual.update();
});

const ctxMensual = document.getElementById("graficoMensual");

new Chart(ctxMensual, {
  type: "bar",
  data: {
    labels: datosMensuales2026.map(item => item.mes),
    datasets: [
      {
        label: "Premium",
        data: datosMensuales2026.map(item => item.premium),
        backgroundColor: "#38bdf8"
      },
      {
        label: "Regular",
        data: datosMensuales2026.map(item => item.regular),
        backgroundColor: "#22c55e"
      },
      {
        label: "Gasoil",
        data: datosMensuales2026.map(item => item.gasoil),
        backgroundColor: "#facc15"
      },
      {
        label: "GLP",
        data: datosMensuales2026.map(item => item.glp),
        backgroundColor: "#f97316"
      }
    ]
  },
  options: opcionesGenerales
});

const ctxCircular = document.getElementById("graficoCircular");

new Chart(ctxCircular, {
  type: "doughnut",
  data: {
    labels: ["Premium", "Regular", "Gasoil Regular", "Gasoil Óptimo", "GLP"],
    datasets: [{
      data: [296.78, 278.44, 229.11, 248.78, 137.00],
      backgroundColor: ["#38bdf8", "#22c55e", "#facc15", "#a855f7", "#f97316"],
      borderColor: "#1e293b",
      borderWidth: 4
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#ffffff"
        }
      }
    }
  }
});