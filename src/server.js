import express from 'express';
import router from './routes/index.js';

const app = express();

// Parseia application/json (se quiser testar via JSON)
app.use(express.json());

// Parseia application/x-www-form-urlencoded (formulários)
app.use(express.urlencoded({ extended: true })); // docs: express.urlencoded()
/* A opção extended controla o parsing de objetos aninhados; ambos os modos
   entregam os campos em req.body quando o Content-Type é application/x-www-form-urlencoded. */

app.use('/api', router);

// Rota simples de saúde
app.get('/', (_req, res) => res.send('API Escola OK'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
