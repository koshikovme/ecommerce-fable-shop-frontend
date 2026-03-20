export interface Clothing {
  id: string
  name: string
  imageUrls: string[] | string
  price: string
  collection?: Collections
  category?: ClothingType
}

export enum Collections {
  klassik = "klassik",
  collaborations = "collaborations",
  designClothing = "designClothing",
  neaven = "neaven",
  supersport = "supersport",
}

export enum ClothingType {
  trousers = "trousers",
  olympians = "olympians",
  shorts = "shorts",
  shirts = "shirts",
  jackets = "jackets",
}
