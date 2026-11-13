//корзина

const Cart = ({ cartItems, removeFromCart }) => {
    return (
        <div>
            <h2>Корзина</h2>
            <ul>
                {cartItems.map((item) => (
                    <li key={item.id}>
                        {item.name} - {item.price}
                        <button onClick={() => removeFromCart(item.id)}>Удалить</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Cart 
