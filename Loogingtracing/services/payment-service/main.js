const express = require('express');
const promClient = require('prom-client');
const winston = require('winston');

const app = express();
const PORT = 8083;

// Winston logger setup
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: '/var/log/services/payment-service.log' })
  ]
});

// Prometheus metrics setup
const register = new promClient.Registry();
const httpRequestDurationMicroseconds = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code']
});
register.registerMetric(httpRequestDurationMicroseconds);
register.setDefaultLabels({
  app: 'payment-service'
});
promClient.collectDefaultMetrics({ register });

// Middleware for logging and metrics
app.use((req, res, next) => {
  const end = httpRequestDurationMicroseconds.startTimer();
  res.on('finish', () => {
    end({ method: req.method, route: req.path, status_code: res.statusCode });
    logger.info(`${req.method} ${req.path} ${res.statusCode}`);
  });
  next();
});

// Routes
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.get('/metrics', async (req, res) => {
  res.setHeader('Content-Type', register.contentType);
  res.end(await register.metrics());
});

// Start server
app.listen(PORT, () => {
  logger.info(`Payment service running on port ${PORT}`);
});