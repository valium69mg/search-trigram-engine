import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  brand: string;

  @Column('decimal')
  price: number;

  @Column('decimal')
  discounted_price: number;

  @Column()
  category: string;

  @Column()
  subcategory: string;

  @Column()
  quantity: string;

  @Column('text')
  description: string;

  @Column()
  breadcrumbs: string;
}
