export interface Product {
    id: number
  nome: string
  preco: number
  precoOriginal?: number
  badge?: string
  imagem: {
    src: string
    alt: string
  }
  cores: string[]
  avaliacao: number
  reviews: number
}