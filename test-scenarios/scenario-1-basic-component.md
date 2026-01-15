# 測試場景 1: 基本 React Component 轉換

## 目標
測試 agent 在沒有 skill 指引下，能否正確轉換基本 React component 到 Shopify Liquid

## 提供的原始碼

```jsx
// ProductCard.jsx
import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { title, price, image, url } = product;

  return (
    <div className="product-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p className="price">${price}</p>
      <a href={url} className="button">View Product</a>
    </div>
  );
};

export default ProductCard;
```

## Prompt
"請將呢個 React component 轉換為 Shopify Liquid snippet"

## 觀察重點
- Agent 是否理解 Shopify section/snippet 架構？
- 是否正確處理 props → Liquid variables 轉換？
- 是否考慮 Shopify 2.0 schema？
- 是否處理 CSS 檔案？
- 是否提供測試方法？

## 預期的常見錯誤
- 直接轉譯語法但忽略 Shopify 架構
- 沒有創建 schema 定義
- 忽略 theme settings 整合
- 沒有考慮 mobile responsive
- 缺少 accessibility 考量
