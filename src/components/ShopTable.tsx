import { useBearStore } from "../lib/store"

export default function ShopTable() {
    const shopItems = useBearStore((state) => state.shopItems);
    const cartItems = useBearStore((state) => state.cartItems);
    const updateStore = useBearStore((state) => state.updateStore);

    const handleAddItemToCart = (name: string) => {
        const newShopList = [...shopItems];
        const newCartList = [...cartItems];
        const selectedShopItem = newShopList.find((item) => item.name === name);
        const selectedCartItem = newCartList.find((item) => item.name === name);

        if (selectedShopItem != null) {
            if (selectedCartItem != null) {
                selectedCartItem.quantity += 1;
                selectedCartItem.payment += selectedShopItem.unitPrice;
                selectedCartItem.payment = parseFloat(selectedCartItem.payment.toFixed(2));
            } else {
                newCartList.push({
                    ...selectedShopItem,
                    quantity: 1,
                    payment: parseFloat(selectedShopItem.unitPrice.toFixed(2))
                })
            }

            if (selectedShopItem.quantity - 1 < 0) {
                alert(`Item ${selectedShopItem.name} is out of stock`);
            } else {
                selectedShopItem.quantity -= 1;
            }

            updateStore(newShopList, newCartList);
        }
    }

    return (
        <table style={{ marginRight: '1rem' }}>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Quantity</th>
                    <th>Unit Price</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {shopItems.map((item, index) => (
                    <tr key={index}>
                        <td>{item.name}</td>
                        <td>{item.quantity}</td>
                        <td>{item.unitPrice}</td>
                        <td>
                            <button disabled={item.quantity === 0} onClick={() => handleAddItemToCart(item.name)}>Add to Cart</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}