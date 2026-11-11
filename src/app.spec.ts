import { describe, expect, it } from 'vitest';
import request from 'supertest';

import { app } from './app.js';

describe('Health endpoint', () => {
    it('should return HTTP 200 with API health status', async () => {
        const response = await request(app).get('/health');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            status: 'ok',
            service: 'ricardo-portfolio-api',
        });
    });
});
