import { describe, it, expect } from 'vitest';

// Example utility functions - adjust based on actual utils
describe('Utils', () => {
  describe('formatDate', () => {
    it('formats date correctly', () => {
      const formatDate = (date: Date) => date.toISOString().split('T')[0];
      const date = new Date('2024-01-15');
      expect(formatDate(date)).toBe('2024-01-15');
    });
  });

  describe('validateEmail', () => {
    it('validates correct email', () => {
      const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('invalid-email')).toBe(false);
    });
  });

  describe('truncateText', () => {
    it('truncates text to specified length', () => {
      const truncateText = (text: string, length: number) =>
        text.length > length ? text.slice(0, length) + '...' : text;
      expect(truncateText('Hello World', 5)).toBe('Hello...');
      expect(truncateText('Hi', 5)).toBe('Hi');
    });
  });
});

