import {Category} from './category';

export interface Product {
  id?: number;
  name: string;
  description: string;
  composition: string;
  idealFor: string;
  theLittleExtra: string;
  category: Category[];
  weight: number;
  price: number;
  preparation: string;
}
