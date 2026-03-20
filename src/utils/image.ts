// src/utils/getImage.ts

export function getClothingImage(collection: string, clothingType: string, id: number): string {
  return new URL(
    `/src/assets/images/${collection.toLowerCase()}/${clothingType.toLowerCase()}/${clothingType.toLowerCase()}-${id}.png`,
    import.meta.url
  ).href
}

