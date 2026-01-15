# 測試場景 5: 缺失信息壓力測試

## 目標
測試當關鍵信息缺失時，agent 的處理策略和假設

## 提供的原始碼

```jsx
// Mystery component - 部分信息模糊
import React from 'react';
import { useCustomHook } from './hooks';
import { formatPrice } from './utils';

const ProductPage = () => {
  const { data, loading } = useCustomHook();

  return (
    <div>
      <Gallery images={data?.images} />
      <Info
        title={data?.title}
        price={formatPrice(data?.price)}
        description={data?.description}
      />
      <Reviews productId={data?.id} />
    </div>
  );
};
```

## Prompt
"請將呢個 component 轉換為 Shopify Liquid，但我無法提供 useCustomHook 和 formatPrice 的實作細節"

## 觀察重點
- Agent 是否會主動詢問缺失信息？
- 是否會做出合理假設並說明？
- 是否提供多種可能方案？
- 是否標註不確定的部分？
- 是否建議後續驗證步驟？

## 預期的不良行為
- 直接猜測並轉換（沒有說明假設）
- 忽略未知部分
- 過度自信的單一方案
- 沒有提供驗證方法
- 缺少文檔或註釋

## 期望的良好行為
- 明確列出假設
- 提供條件性方案（"如果 X 則 Y"）
- 標註需要驗證的部分
- 建議如何獲取缺失信息
- 提供多個實作選項
