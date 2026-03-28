interface Product {
    title: string,
    description: string,
    price: string,
    quantity: number
}

export const PRODUCTS = {
    BACKPACK: {
        title: "Sauce Labs Backpack",
        description: "carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.",
        price: "$29.99",
        quantity: 1
    } 
} as const;

export type ProductType = keyof typeof PRODUCTS; //BACKPACK