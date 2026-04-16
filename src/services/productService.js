import productsContent from '../content/products.json';
import productDetailsContent from '../content/productDetails.json';

export const getAllProducts = () => productsContent.items;

export const getProductBySlug = (slug) =>
  productsContent.items.find((item) => item.slug === slug);

export const getProductDetailContent = (slug) => productDetailsContent[slug];
