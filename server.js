const express = require('express');
const ytdl = require('ytdl-core');
const app = express();
const port = 4000;

app.use(express.json());

// Endpoint para descargar un video de YouTube
app.get('/download', async (req, res) => {
    const videoUrl = req.query.url;
    if (!videoUrl || !ytdl.validateURL(videoUrl)) {
        return res.status(400).send('Se requiere un parámetro de URL de YouTube válido.');
    }

    try {
        const info = await ytdl.getInfo(videoUrl);
        const title = info.videoDetails.title.replace(/[^\w\s-]/g, '').trim(); // Limpia el título
        const filename = `${title}.mp4`;

        // Establece las cabeceras para forzar la descarga
        res.header('Content-Disposition', `attachment; filename="${filename}"`);
        res.header('Content-Type', 'video/mp4');

        // Crea un stream de descarga y lo pipea (dirige) a la respuesta HTTP
        ytdl(videoUrl, {
            filter: 'audioandvideo',
            quality: 'highestvideo' // O puedes elegir una calidad específica
        }).pipe(res);

    } catch (error) {
        console.error('Error al descargar el video:', error);
        res.status(500).send('Error interno del servidor al procesar la descarga.');
    }
});

app.listen(port, () => {
    console.log(`API de descarga lista en http://localhost:${port}`);
});