import { series } from "./data";
function renderTable() {
    const tbody = document.getElementById("series-body");
    tbody.innerHTML = "";
    let totalSeasons = 0;
    for (const s of series) {
        const tr = document.createElement("tr");
        tr.innerHTML = `
      <td>${s.id}</td>
      <td>${s.name}</td>
      <td>${s.channel}</td>
      <td>${s.seasons}</td>
    `;
        tbody.appendChild(tr);
        totalSeasons += s.seasons;
    }
    const avg = series.length > 0 ? totalSeasons / series.length : 0;
    const avgBox = document.getElementById("avg-seasons");
    avgBox.textContent = `Promedio de temporadas: ${avg.toFixed(2)}`;
}
document.addEventListener("DOMContentLoaded", renderTable);
