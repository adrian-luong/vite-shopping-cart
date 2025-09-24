import { useEffect, useState } from "react";
import { useBearStore } from "../lib/store"

export default function CartTable() {
    const shopItems = useBearStore((state) => state.shopItems);
    const cartItems = useBearStore((state) => state.cartItems);
    const updateStore = useBearStore((state) => state.updateStore);

    const [totalPayment, setTotalPayment] = useState(0);
    useEffect(() => {
        let finalPayment = 0;
        for (const item of cartItems) {
            finalPayment += item.payment;
        }
        finalPayment = parseFloat(finalPayment.toFixed(2));
        setTotalPayment(finalPayment);
    }, [cartItems])

    const handleRemoveItemFromCart = (name: string) => {
        const newShopList = [...shopItems];
        let newCartList = [...cartItems];
        const selectedShopItem = newShopList.find((item) => item.name === name);
        const selectedCartItem = newCartList.find((item) => item.name === name);

        if (selectedCartItem != null && selectedShopItem != null) {
            if (selectedCartItem.quantity - 1 <= 0) {
                newCartList = newCartList.filter((item) => item.name !== name);
            } else {
                selectedCartItem.quantity -= 1;
                selectedCartItem.payment -= selectedShopItem.unitPrice;
                selectedCartItem.payment = parseFloat(selectedCartItem.payment.toFixed(2));
            }
            selectedShopItem.quantity += 1;
            updateStore(newShopList, newCartList);
        }
    }

    return (
        <table style={{ marginLeft: '1rem' }}>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Quantity</th>
                    <th>Payment</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {cartItems.map((item, index) => (
                    <tr key={index}>
                        <td>{item.name}</td>
                        <td>{item.quantity}</td>
                        <td>{item.payment}</td>
                        <td>
                            <button onClick={() => handleRemoveItemFromCart(item.name)}>Remove</button>
                        </td>
                    </tr>
                ))}
                <tr>
                    <td colSpan={3}><b>Total payment: </b>{totalPayment}</td>
                </tr>
            </tbody>
        </table>
    )
}