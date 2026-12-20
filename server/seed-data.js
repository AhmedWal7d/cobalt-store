export { buildCatalogue } from './catalog.js';
import { buildCatalogue } from './catalog.js';

const built = buildCatalogue();
export const categories = built.categories;
export const products = built.products;
