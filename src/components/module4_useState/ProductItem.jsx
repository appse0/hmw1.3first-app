import React from 'react'
const ProductItem = ({ product, addToCart }) => {
    
    return (
        <div className="product-item">
            <h1>{product.name}</h1>
            <p>Цена: {product.price} </p>
            <p>Категория: {product.category}</p>
            <button onClick={() => addToCart(product)}>Добавить в корзину</button>
        </div>
        
    )
}

export default ProductItem


//один элемент


