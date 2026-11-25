import { describe, expect, test } from 'vitest';
import { getHeroAction } from './get-hero.action';

const BASE_URL = import.meta.env.VITE_API_URL;

describe('GetHeroAction', () => {
  test('Should fetch hero data and return with complete image url', async () => {
    const hero = await getHeroAction('clark-kent');

    expect(hero).toStrictEqual({
      "alias": "Superman",
      "category": "Hero",
      "description": "El Último Hijo de Krypton, protector de la Tierra y símbolo de esperanza para toda la humanidad.",
      "durability": 10,
      "firstAppearance": "1938",
      "id": "1",
      "image": "http://localhost:3001/images/1.jpeg",
      "intelligence": 8,
      "name": "Clark Kent",
      "powers": [
        "Súper fuerza",
        "Vuelo",
        "Visión de calor",
        "Visión de rayos X",
        "Invulnerabilidad",
        "Súper velocidad",
      ],
      "slug": "clark-kent",
      "speed": 9,
      "status": "Active",
      "strength": 10,
      "team": "Liga de la Justicia",
      "universe": "DC",
    });
    expect(hero.image).toContain(BASE_URL);
  });

  test('Should throw an error if hero is not found', async () => {
    try {
      const result = await getHeroAction('batman-2');
      expect(result).toBeUndefined();
    } catch (error: any) {
      expect(error).toBeDefined();
      expect(error.status).toBe(404);
    }
  });
});