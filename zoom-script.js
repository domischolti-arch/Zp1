let currentScale = 1.0; // Start bei 100% Zoom

const zoomInBtn = document.getElementById('zoom-in');
const zoomOutBtn = document.getElementById('zoom-out');
const img = document.getElementById('preview-image');

// Zoom In (+)
zoomInBtn.addEventListener('click', () => {
    if (currentScale < 2.5) {
        currentScale += 0.15;
        document.body.style.zoom = currentScale;
    }
});

// Zoom Out (-)
zoomOutBtn.addEventListener('click', () => {
    if (currentScale > 0.5) {
        currentScale -= 0.15;
        document.body.style.zoom = currentScale;
    }
});

// LINKSKLICK-DOWNLOAD: Startet den direkten Download bei einem normalen Klick
img.addEventListener('click', (e) => {
    e.preventDefault(); // Blockiert standardmäßige Aktionen (falls vorhanden)

    // Erstellt einen unsichtbaren Download-Link im Hintergrund
    const link = document.createElement('a');
    link.href = img.src;
    link.download = 'Mathe_Arbeitsblatt_Lineare_Funktionen.jpeg'; // Speichername

    document.body.appendChild(link);
    link.click(); // Klickt den Link automatisch an -> startet den Download
    document.body.removeChild(link); // Löscht den unsichtbaren Link wieder
});