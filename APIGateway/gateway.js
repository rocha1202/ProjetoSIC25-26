import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';


const gateway = express();


gateway.use('/auth', createProxyMiddleware({ target: 'http://localhost:3001', changeOrigin: true }));
gateway.use('/housing', createProxyMiddleware({ target: 'http://localhost:3002', changeOrigin: true }));
gateway.use('/activity', createProxyMiddleware({ target: 'http://localhost:3003', changeOrigin: true }));


gateway.listen(3000, () => console.log('API Gateway running on port 3000'));