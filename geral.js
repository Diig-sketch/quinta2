document.addEventListener("DOMContentLoaded", () => {
    // Insere o mapa apontando para as coordenadas do Hospital (Exemplo abaixo)
    // Altere as coordenadas [-23.55052, -46.633308] para a latitude e longitude exatas do local real
    const hospitalLatLong = [-23.55052, -46.633308]; 

    const map = L.map('mapa-contato', {
        scrollWheelZoom: false // Impede que a rolagem da página trave ao passar o mouse sobre o mapa
    }).setView(hospitalLatLong, 16);

    // Carrega o layout visual moderno do OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Insere o marcador personalizado no local exato do prédio
    L.marker(hospitalLatLong).addTo(map)
        .bindPopup('<b>Hospital Geral</b><br>Rua Exemplo, 123.')
        .openPopup();
});