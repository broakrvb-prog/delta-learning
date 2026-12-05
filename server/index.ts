import { createApp } from './app.js';

const PORT = Number(process.env.PORT ?? 3001);
const isProduction = process.env.NODE_ENV === 'production';

const app = createApp({ serveStatic: isProduction });

app.listen(PORT, () => {
  console.log(`ΔΕLTA API prête sur http://localhost:${PORT}`);
});
