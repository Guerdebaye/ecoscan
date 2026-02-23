import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';

console.log('🔧 Starting server initialization...');

dotenv.config();
console.log('✅ Environment loaded');

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.GOOGLE_VISION_API_KEY || 'AIzaSyBNyvIoA3BMlZ20DDN7Hfq60D9q6wjeBjU';

console.log('✅ Config loaded');

// Middleware
app.use(cors());
console.log('✅ CORS configured');

app.use(express.json({ limit: '50mb' }));
console.log('✅ JSON parser configured');

app.use(express.static('.'));
console.log('✅ Static files configured');

// Route pour analyser les images
app.post('/api/analyze', async (req, res) => {
    try {
        const { image } = req.body;

        if (!image) {
            return res.status(400).json({ error: 'No image provided' });
        }

        console.log('📸 Image reçue, taille:', (image.length / 1024).toFixed(2), 'KB');

        // Appel à Google Vision API
        const response = await axios.post(
            `https://vision.googleapis.com/v1/images:annotate?key=${API_KEY}`,
            {
                requests: [
                    {
                        image: {
                            content: image
                        },
                        features: [
                            { type: 'LABEL_DETECTION', maxResults: 10 },
                            { type: 'TEXT_DETECTION' },
                            { type: 'OBJECT_LOCALIZATION', maxResults: 10 }
                        ]
                    }
                ]
            },
            { timeout: 30000 }
        );

        console.log('✅ Analyse réussie!');
        res.json(response.data);
    } catch (error) {
        console.error('❌ Erreur API:', error.message);
        res.status(500).json({ 
            error: 'Analysis failed',
            details: error.message 
        });
    }
});

// Health check
app.get('/health', (req, res) => {
    console.log('✅ Health check received');
    res.json({ status: 'OK' });
});

// Démarrer le serveur
try {
    app.listen(PORT, () => {
        console.log('');
        console.log('═══════════════════════════════════════════');
        console.log(`🚀 SERVER RUNNING ON http://localhost:${PORT}`);
        console.log('═══════════════════════════════════════════');
        console.log(`📸 Upload images to http://localhost:${PORT}`);
        console.log(`🔑 API Key: ${API_KEY.substring(0, 20)}...`);
        console.log(`⏰ Started at ${new Date().toLocaleTimeString()}`);
        console.log('═══════════════════════════════════════════');
        console.log('');
    });
} catch (error) {
    console.error('❌❌ FAILED TO START SERVER:', error.message);
    process.exit(1);
}
