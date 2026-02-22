import { describe, it, expect, vi } from 'vitest';
import express from 'express';
import request from 'supertest';

describe('Dog Routes', () => {
  it('should return 500 and error JSON when controller fails', async () => {
    vi.resetModules();

    vi.doMock('../controllers/dogController.ts', () => {
      return {
        getDogImage: vi.fn((req, res) => {
          return res.status(500).json({
            success: false,
            error: 'Failed to fetch dog image: Network error'
          });
        })
      };
    });

    const dogRoutes = (await import('../routes/dogRoutes.ts')).default;

    const app = express();
    app.use('/api/dogs', dogRoutes);

    const response = await request(app).get('/api/dogs/random');

    expect(response.status).toBe(500);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe(
      'Failed to fetch dog image: Network error'
    );
  });

  it('should return 200, success true and mocked image URL', async () => {
    vi.resetModules();

    vi.doMock('../controllers/dogController.ts', () => ({
      getDogImage: vi.fn((req, res) => {
        const mockImageUrl =
          'https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg';
        return res.json({
          success: true,
          data: { imageUrl: mockImageUrl }
        });
      })
    }));

    const dogRoutes = (await import('../routes/dogRoutes.ts')).default;

    const app = express();
    app.use('/api/dogs', dogRoutes);

    const response = await request(app).get('/api/dogs/random');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.imageUrl).toBe(
      'https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg'
    );
  });
});
