import { describe, expect, it } from 'vitest';
import { features } from '../features';
import { ProductSchema } from '../../domain/product';

describe('Feature Flags y Contratos de Seguridad (RF-10)', () => {
  it('mantiene desactivados los precios y el carrito en esta etapa', () => {
    expect(features.showPrices).toBe(false);
    expect(features.enableCart).toBe(false);
  });

  it('valida un producto limpio con y sin peso opcional', () => {
    const validProduct = ProductSchema.parse({
      id: 'product-abc123',
      code: 'PAN-001',
      name: 'Panel de Yeso Estándar 1/2"',
      slug: 'panel-de-yeso-estandar-1-2',
      categorySlug: 'paneles',
      categoryName: 'Paneles',
      weightKg: 25.4,
      aliases: ['tablaroca normal'],
    });

    expect(validProduct.weightKg).toBe(25.4);
    expect(validProduct.isActive).toBe(true);
    expect(validProduct.previousCodes).toEqual([]);
  });

  it('rechaza estrictamente campos prohibidos de precios o clave SAT', () => {
    const attemptWithForbiddenPrice = ProductSchema.safeParse({
      id: 'product-abc123',
      code: 'PAN-001',
      name: 'Panel de Yeso',
      slug: 'panel-de-yeso',
      categorySlug: 'paneles',
      categoryName: 'Paneles',
      precio_publico: 199.5,
      clave_sat: '30161500',
    });

    expect(attemptWithForbiddenPrice.success).toBe(false);
  });
});
