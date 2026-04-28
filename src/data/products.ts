import { Product } from "../types/product";

export const PRODUCTS: Product[] = [
    {
    id: 1,
    nome: 'APEX Pro X1',
    preco: 129900,
    precoOriginal: 159900,
    badge: 'Mais vendido',
    imagem: {
      src: '/images/products/apex-pro-x1.png',
      alt: 'Tênis APEX Pro X1 roxo com detalhes modernos'
    },
    cores: ['#7c3aed', '#ec4899', '#06b6d4'],
    avaliacao: 4.9,
    reviews: 2400,
  },
  {
    id: 2,
    nome: 'APEX Shadow II',
    preco: 99900,
    badge: 'Novo',
    imagem: {
      src: '/images/products/apex-shadow-ii.png',
      alt: 'Tênis APEX Shadow II preto com design urbano'
    },
    cores: ['#000000', '#1a1a1a', '#7c3aed'],
    avaliacao: 4.7,
    reviews: 890,
  },
  {
    id: 3,
    nome: 'APEX Neon Run',
    preco: 114900,
    precoOriginal: 134900,
    badge: '-15%',
    imagem: {
      src: '/images/products/apex-neon-run.png',
      alt: 'Tênis APEX Neon Run com cores vibrantes para corrida'
    },
    cores: ['#06b6d4', '#7c3aed', '#ffffff'],
    avaliacao: 4.8,
    reviews: 1200,
  },
  {
    id: 4,
    nome: 'APEX Street Force',
    preco: 89900,
    imagem: {
      src: '/images/products/apex-street-force.png',
      alt: 'Tênis APEX Street Force estilo casual urbano'
    },
    cores: ['#ec4899', '#7c3aed'],
    avaliacao: 4.6,
    reviews: 650,
  },

]