// Swagger setup demo
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const app = express();
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup({}));
app.listen(3000);