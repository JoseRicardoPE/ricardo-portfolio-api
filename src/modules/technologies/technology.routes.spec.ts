import { describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { app } from '../../app.js';
import { getTechnologies } from './technology.service.js';
import { TechnologyCategory } from './technology-category.enum.js';

vi.mock('./technology.service.js', () => ({
    getTechnologies: vi.fn(),
}));

describe('GET /api/technologies', () => {
    it('should return HTTP 200 with technologies', async () => {
        const mockTechnologies = [
            {
                name: 'Angular',
                slug: 'angular',
                category: 'frontend',
            },
        ];

        vi.mocked(getTechnologies).mockResolvedValue(
            mockTechnologies as Awaited<
                ReturnType<typeof getTechnologies>
            >
        );

        const response = await request(app).get(
            '/api/technologies'
        );

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            data: mockTechnologies,
        });

        expect(getTechnologies).toHaveBeenCalledOnce();
    });

    it('should pass category filter to the service', async () => {
        vi.mocked(getTechnologies).mockResolvedValue([]);
    
        const response = await request(app)
            .get('/api/technologies')
            .query({ category: TechnologyCategory.FRONTEND });
    
        expect(response.status).toBe(200);
    
        expect(response.body).toEqual({
            data: [],
        });
    
        expect(getTechnologies).toHaveBeenCalledWith({
            category: TechnologyCategory.FRONTEND,
        });
    });

    it('should reject an invalid technology category', async () => {
        vi.mocked(getTechnologies).mockClear();
    
        const response = await request(app)
            .get('/api/technologies')
            .query({ category: 'invalid' });
    
        expect(response.status).toBe(400);
        expect(getTechnologies).not.toHaveBeenCalled();
    });

});
