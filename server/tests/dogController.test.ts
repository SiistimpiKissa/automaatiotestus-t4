import { describe, it, expect, vi } from 'vitest';
import { getDogImage } from '../controllers/dogController.ts';
import * as dogService from '../services/dogService.ts';

describe('Dog Controller', () => {
    it('should return json and success status from mocked fetch', async () => {
        const mockData = {
            success: true,
            message: 'https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg'
        };
        vi.spyOn(dogService, 'getRandomDogImage').mockResolvedValue(mockData);
        const mockReq = {};
        const mockRes = { json: vi.fn()};
        await getDogImage(mockReq, mockRes);
        expect(dogService.getRandomDogImage).toHaveBeenCalledOnce();
        expect(mockRes.json).toHaveBeenCalledWith({
            success: true,
            data: mockData
        });
    });
});
