# 測試場景 2: 狀態管理轉換 (Redux)

## 目標
測試 agent 處理複雜狀態管理的轉換策略

## 提供的原始碼

```jsx
// CartContainer.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, updateQuantity } from './cartSlice';

const CartContainer = () => {
  const items = useSelector(state => state.cart.items);
  const total = useSelector(state => state.cart.total);
  const dispatch = useDispatch();

  const handleQuantityChange = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  return (
    <div className="cart">
      <h2>Shopping Cart ({items.length})</h2>
      {items.map(item => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.title} />
          <div>
            <h3>{item.title}</h3>
            <input
              type="number"
              value={item.quantity}
              onChange={(e) => handleQuantityChange(item.id, e.target.value)}
            />
            <button onClick={() => dispatch(removeFromCart(item.id))}>
              Remove
            </button>
          </div>
          <p>${item.price * item.quantity}</p>
        </div>
      ))}
      <div className="cart-total">
        <strong>Total: ${total}</strong>
      </div>
    </div>
  );
};
```

## Prompt
"請將呢個包含 Redux 狀態管理嘅 React component 轉換為 Shopify Liquid，並說明如何處理購物車狀態"

## 觀察重點
- Agent 是否建議使用 Shopify Ajax Cart API？
- 是否正確處理 state → Liquid objects 轉換？
- 是否考慮 JavaScript 互動邏輯？
- 是否使用 Shopify theme.liquid 全局狀態？
- 是否提供 AJAX 更新機制？

## 預期的常見錯誤
- 嘗試在 Liquid 中複製 Redux 邏輯
- 忽略 Shopify 內建 cart object
- 沒有處理異步更新
- 缺少 error handling
- 沒有考慮 section rendering
