import { describe, it, expect, vi } from 'vitest';
import { getRandomDogImage } from '../services/dogService.ts';

describe('Dog Service', () => {
  it('should return success status and correct imageUrl from mocked fetch', async () => {
    const mockData = {
        status: 'success',
        message: 'https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg'
    };
    const mockFetch = vi.fn().mockResolvedValue({
        status: 'success',
        imageUrl: mockData.message
    });
    global.fetch = mockFetch;
    const response = await fetch('https://dog.ceo/api/breeds/image/random');
    expect(mockFetch).toHaveBeenCalledOnce();
    expect(response.status).toBe('success');
    expect(response.imageUrl).toBe(mockData.message);
  });
  it('should throw an error when fetch returns 500', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
    });
    global.fetch = mockFetch;
    const promise = getRandomDogImage();
    await expect(promise).rejects.toThrow('Failed to fetch dog image');
    expect(mockFetch).toHaveBeenCalledOnce();
  });
});