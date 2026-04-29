const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();
app.use(express.json());

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Pet Shop - Foccus',
      version: '1.0.0',
      description: 'API para gerenciamento de serviços e produtos de um Pet Shop',
    },
    servers: [{ url: 'http://localhost:3000' }],
  },
  apis: ['./index.js'], 
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// --- ROTAS DA API ---

/**
 * @openapi
 * /pets:
 *   get:
 *     summary: Lista todos os pets
 *     description: Retorna um array de objetos contendo os pets cadastrados.
 *     responses:
 *       200:
 *         description: Lista de pets recuperada com sucesso.
 */
app.get('/pets', (req, res) => {
  res.status(200).json([
    { id: 1, nome: 'Thor', especie: 'Cão', raca: 'Beagle' },
    { id: 2, nome: 'Luna', especie: 'Gato', raca: 'Persa' }
  ]);
});

/**
 * @openapi
 * /clientes:
 *   get:
 *     summary: Lista todos os clientes (donos)
 *     responses:
 *       200:
 *         description: Lista de clientes recuperada com sucesso.
 */
app.get('/clientes', (req, res) => {
  res.status(200).json([
    { id: 1, nome: 'Carlos Silva', telefone: '1199999999' }
  ]);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

/**
 * @openapi
 * /animais_de_estimacao:
 *   post:
 *     summary: Cadastra um novo pet
 *     description: Envia os dados de um novo animal para o sistema.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *                 example: "Rex"
 *               especie:
 *                 type: string
 *                 example: "Cão"
 *               raca:
 *                 type: string
 *                 example: "Labrador"
 *     responses:
 *       201:
 *         description: Pet cadastrado com sucesso!
 */
app.post('/animais_de_estimacao', (req, res) => {
    const novoPet = req.body;
    console.log("Recebido:", novoPet);
    res.status(201).json({
        mensagem: "Pet cadastrado com sucesso!",
        dados: novoPet
    });
});