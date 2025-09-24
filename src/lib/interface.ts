interface Item {
    name: string;
    quantity: number;
}

export interface ShopItem extends Item {
    unitPrice: number
}

export interface CartItem extends Item {
    payment: number
}