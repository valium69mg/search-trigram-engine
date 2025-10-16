import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  async searchByName(term: string): Promise<Product[]> {
    const query = `
      SELECT id, name, brand, price, discounted_price, category, subcategory, quantity, description, breadcrumbs
      FROM products
      WHERE name % $1
      ORDER BY similarity(name, $1) DESC
      LIMIT 20;
    `;

    const rawResults = (await this.dataSource.query(query, [term])) as unknown;

    if (!Array.isArray(rawResults)) {
      throw new Error('Unexpected result format from database');
    }

    return rawResults.map((row) => {
      const typedRow = row as Product;

      return {
        id: typedRow.id,
        name: typedRow.name,
        brand: typedRow.brand,
        price: typedRow.price,
        discounted_price: typedRow.discounted_price,
        category: typedRow.category,
        subcategory: typedRow.subcategory,
        quantity: typedRow.quantity,
        description: typedRow.description,
        breadcrumbs: typedRow.breadcrumbs,
      };
    });
  }
}
