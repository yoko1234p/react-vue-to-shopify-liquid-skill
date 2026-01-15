# React/Vue to Shopify Liquid - Claude Code Skill

[English](#english) | [繁體中文](#繁體中文) | [日本語](#日本語)

---

<a name="english"></a>
## 🇬🇧 English

### Overview

A comprehensive Claude Code skill for systematically converting modern JavaScript frameworks (React, Vue, Next.js, Nuxt.js, Webflow) to Shopify Liquid themes using **architecture-first planning** and **test-driven iteration**.

**Core Principle:** Understand the entire application architecture before converting any single component. Each conversion must be immediately tested and validated.

### ✨ Key Features

- **🏗️ Architecture-First Approach** - Complete architecture analysis before any conversion
- **📋 Sequential Conversion Order** - Systematic workflow: Layout → Templates → Sections → Snippets → Assets
- **✅ Test-Driven Validation** - Immediate testing after each conversion step with Shopify CLI
- **📊 Comprehensive Checklists** - 35+ verification points across functionality, accessibility, performance
- **🎯 Pattern Library** - Proven conversion patterns for common scenarios
- **🚫 Anti-Pattern Detection** - Red flags and common mistakes with solutions
- **📚 Real Examples** - Working before/after code samples

### 🎯 When to Use

**Conversion Triggers:**
- "Convert this React app to Shopify"
- "Migrate Webflow site to Shopify"
- "Port Vue SPA to Shopify theme"
- "Transform Next.js to Shopify Liquid"

**Symptoms Requiring This Approach:**
- Existing SPA with complex state management (Redux, Vuex, Context API)
- Dynamic routing (React Router, Vue Router, Next.js routing)
- Client-side API calls that need server-side conversion
- Component hierarchy that maps to Shopify sections/snippets

**When NOT to Use:**
- Simple HTML/CSS conversion (use basic Liquid templating)
- Adding small components to existing Shopify theme
- Shopify app development (different architecture)
- Headless Shopify (keep React/Vue, use Storefront API)

### 🚀 Quick Start

1. **Invoke the skill in Claude Code:**
   ```
   Use the react-vue-to-shopify-liquid skill to convert [source] to Shopify
   ```

2. **Follow the mandatory workflow:**
   - ✋ **STOP:** Architecture analysis first
   - 🗺️ Map architecture to Shopify structure
   - 📝 Create conversion plan
   - 🔄 Convert ONE component/route at a time
   - ✅ Test immediately with `shopify theme check` and `shopify theme dev`

3. **Sequential conversion order:**
   1. Layout (`theme.liquid`)
   2. Templates (`.json`/`.liquid`)
   3. Sections (`.liquid` + `{% schema %}`)
   4. Snippets (`.liquid`)
   5. Assets (CSS/JS)

### 📊 Validation Results

Based on rigorous TDD-style testing:

| Metric | Baseline (no skill) | With Skill |
|--------|---------------------|------------|
| **Architecture Analysis** | ❌ None | ✅ 6 categories |
| **Testing Execution** | ❌ Suggestions only | ✅ Actual execution + reporting |
| **File Structure** | ❌ Section only | ✅ Template + Section + Assets |
| **Theme Check** | - | ✅ 0 errors, 0 warnings |
| **Completeness** | ❌ No checklist | ✅ 32/35 items (91%) |
| **Accessibility** | ⚠️ Partial | ✅ Full ARIA + semantic HTML |
| **Overall Score** | 3.6/10 → 7/10 | **10/10** ✅ |

### 📁 Repository Structure

```
react-vue-to-shopify-liquid-skill/
├── SKILL.md                    # Main skill documentation
├── DEPLOYMENT_READY.md         # Deployment guide
├── graphviz-conventions.dot    # Flowchart style conventions
├── examples/
│   ├── react-product-card/     # React component conversion
│   └── vue-cart/               # Vue + Vuex conversion
└── test-scenarios/             # TDD test scenarios
    ├── baseline-observations.md
    └── with-skill-observations.md
```

### 🛠️ Requirements

- Shopify CLI installed
- Claude Code CLI
- Basic understanding of:
  - React/Vue/Next.js/Nuxt.js
  - Shopify Liquid templating
  - Shopify 2.0 theme architecture

### 📖 Documentation

- **[SKILL.md](SKILL.md)** - Complete skill reference
- **[DEPLOYMENT_READY.md](DEPLOYMENT_READY.md)** - Deployment instructions
- **[examples/](examples/)** - Working conversion examples
- **[test-scenarios/](test-scenarios/)** - Testing methodology

### 🧪 Testing Methodology

This skill was developed using **TDD for documentation**:

1. **RED Phase** - Baseline test without skill (identified 8 major violations)
2. **GREEN Phase** - Wrote skill addressing specific failures
3. **REFACTOR Phase** - Validated improvements (10/10 score)

All patterns and checklists are based on real conversion failures and solutions.

### 🤝 Contributing

Contributions welcome! Please:
1. Follow the TDD methodology for any changes
2. Test against baseline scenarios
3. Document rationale for new patterns

### 📄 License

MIT License - See [LICENSE](LICENSE) file for details

### 🙏 Acknowledgments

Built using [Anthropic's Claude Code Superpowers](https://github.com/anthropics/claude-code) framework.

---

<a name="繁體中文"></a>
## 🇹🇼 繁體中文

### 概述

一個完整的 Claude Code 技能，用於系統化地將現代 JavaScript 框架（React、Vue、Next.js、Nuxt.js、Webflow）轉換為 Shopify Liquid 主題，採用**架構優先規劃**和**測試驅動迭代**方法。

**核心原則：** 在轉換任何單一組件之前，先理解整個應用程式架構。每次轉換都必須立即測試和驗證。

### ✨ 主要功能

- **🏗️ 架構優先方法** - 轉換前完成完整的架構分析
- **📋 循序轉換順序** - 系統化工作流程：Layout → Templates → Sections → Snippets → Assets
- **✅ 測試驅動驗證** - 每個轉換步驟後立即使用 Shopify CLI 測試
- **📊 完整檢查清單** - 涵蓋功能性、無障礙性、效能的 35+ 個驗證點
- **🎯 模式庫** - 常見場景的經過驗證的轉換模式
- **🚫 反模式檢測** - 紅旗警告和常見錯誤及解決方案
- **📚 實際範例** - 可運作的轉換前後程式碼範例

### 🎯 使用時機

**轉換觸發條件：**
- "將這個 React 應用程式轉換為 Shopify"
- "將 Webflow 網站遷移到 Shopify"
- "將 Vue SPA 移植到 Shopify 主題"
- "將 Next.js 轉換為 Shopify Liquid"

**需要此方法的症狀：**
- 具有複雜狀態管理的現有 SPA（Redux、Vuex、Context API）
- 動態路由（React Router、Vue Router、Next.js routing）
- 需要伺服器端轉換的客戶端 API 呼叫
- 映射到 Shopify sections/snippets 的組件層次結構

**何時不使用：**
- 簡單的 HTML/CSS 轉換（使用基本 Liquid 模板）
- 向現有 Shopify 主題添加小型組件
- Shopify 應用程式開發（不同的架構）
- Headless Shopify（保留 React/Vue，使用 Storefront API）

### 🚀 快速開始

1. **在 Claude Code 中調用技能：**
   ```
   使用 react-vue-to-shopify-liquid 技能將 [來源] 轉換為 Shopify
   ```

2. **遵循強制工作流程：**
   - ✋ **停止：** 架構分析優先
   - 🗺️ 將架構映射到 Shopify 結構
   - 📝 創建轉換計劃
   - 🔄 一次轉換一個組件/路由
   - ✅ 使用 `shopify theme check` 和 `shopify theme dev` 立即測試

3. **循序轉換順序：**
   1. Layout（`theme.liquid`）
   2. Templates（`.json`/`.liquid`）
   3. Sections（`.liquid` + `{% schema %}`）
   4. Snippets（`.liquid`）
   5. Assets（CSS/JS）

### 📊 驗證結果

基於嚴格的 TDD 風格測試：

| 指標 | Baseline（無技能） | 使用技能 |
|------|-------------------|---------|
| **架構分析** | ❌ 無 | ✅ 6 個類別 |
| **測試執行** | ❌ 僅建議 | ✅ 實際執行 + 報告 |
| **檔案結構** | ❌ 僅 section | ✅ Template + Section + Assets |
| **Theme Check** | - | ✅ 0 錯誤，0 警告 |
| **完整性** | ❌ 無檢查清單 | ✅ 32/35 項（91%）|
| **無障礙性** | ⚠️ 部分 | ✅ 完整 ARIA + 語意化 HTML |
| **總體評分** | 3.6/10 → 7/10 | **10/10** ✅ |

### 📁 儲存庫結構

```
react-vue-to-shopify-liquid-skill/
├── SKILL.md                    # 主要技能文檔
├── DEPLOYMENT_READY.md         # 部署指南
├── graphviz-conventions.dot    # 流程圖樣式慣例
├── examples/
│   ├── react-product-card/     # React 組件轉換
│   └── vue-cart/               # Vue + Vuex 轉換
└── test-scenarios/             # TDD 測試場景
    ├── baseline-observations.md
    └── with-skill-observations.md
```

### 🛠️ 需求

- 已安裝 Shopify CLI
- Claude Code CLI
- 基本理解：
  - React/Vue/Next.js/Nuxt.js
  - Shopify Liquid 模板
  - Shopify 2.0 主題架構

### 📖 文檔

- **[SKILL.md](SKILL.md)** - 完整技能參考
- **[DEPLOYMENT_READY.md](DEPLOYMENT_READY.md)** - 部署說明
- **[examples/](examples/)** - 可運作的轉換範例
- **[test-scenarios/](test-scenarios/)** - 測試方法論

### 🧪 測試方法論

此技能使用**文檔的 TDD** 開發：

1. **RED 階段** - 無技能的基準測試（識別出 8 個主要違規）
2. **GREEN 階段** - 編寫技能以解決特定失敗
3. **REFACTOR 階段** - 驗證改進（10/10 分數）

所有模式和檢查清單都基於實際的轉換失敗和解決方案。

### 🤝 貢獻

歡迎貢獻！請：
1. 遵循 TDD 方法論進行任何更改
2. 針對基準場景進行測試
3. 記錄新模式的理由

### 📄 授權

MIT 授權 - 詳見 [LICENSE](LICENSE) 檔案

### 🙏 致謝

使用 [Anthropic 的 Claude Code Superpowers](https://github.com/anthropics/claude-code) 框架建構。

---

<a name="日本語"></a>
## 🇯🇵 日本語

### 概要

**アーキテクチャ優先の計画**と**テスト駆動イテレーション**を使用して、モダンな JavaScript フレームワーク（React、Vue、Next.js、Nuxt.js、Webflow）を Shopify Liquid テーマに体系的に変換するための包括的な Claude Code スキル。

**コア原則：** 個々のコンポーネントを変換する前に、アプリケーション全体のアーキテクチャを理解する。各変換は即座にテストおよび検証される必要があります。

### ✨ 主な機能

- **🏗️ アーキテクチャ優先アプローチ** - 変換前の完全なアーキテクチャ分析
- **📋 sequential変換順序** - 体系的なワークフロー：Layout → Templates → Sections → Snippets → Assets
- **✅ テスト駆動検証** - 各変換ステップ後の Shopify CLI による即時テスト
- **📊 包括的なチェックリスト** - 機能性、アクセシビリティ、パフォーマンスにわたる 35 以上の検証ポイント
- **🎯 パターンライブラリ** - 一般的なシナリオの実証済み変換パターン
- **🚫 アンチパターン検出** - レッドフラグと一般的なミスと解決策
- **📚 実際の例** - 動作する変換前後のコードサンプル

### 🎯 使用タイミング

**変換トリガー：**
- 「この React アプリを Shopify に変換」
- 「Webflow サイトを Shopify に移行」
- 「Vue SPA を Shopify テーマに移植」
- 「Next.js を Shopify Liquid に変換」

**このアプローチが必要な症状：**
- 複雑な状態管理を持つ既存の SPA（Redux、Vuex、Context API）
- 動的ルーティング（React Router、Vue Router、Next.js routing）
- サーバーサイド変換が必要なクライアントサイド API 呼び出し
- Shopify sections/snippets にマッピングされるコンポーネント階層

**使用しない場合：**
- シンプルな HTML/CSS 変換（基本的な Liquid テンプレートを使用）
- 既存の Shopify テーマへの小さなコンポーネントの追加
- Shopify アプリ開発（異なるアーキテクチャ）
- ヘッドレス Shopify（React/Vue を維持し、Storefront API を使用）

### 🚀 クイックスタート

1. **Claude Code でスキルを呼び出す：**
   ```
   react-vue-to-shopify-liquid スキルを使用して [ソース] を Shopify に変換
   ```

2. **必須ワークフローに従う：**
   - ✋ **停止：** アーキテクチャ分析を最初に
   - 🗺️ アーキテクチャを Shopify 構造にマッピング
   - 📝 変換計画を作成
   - 🔄 一度に 1 つのコンポーネント/ルートを変換
   - ✅ `shopify theme check` と `shopify theme dev` で即座にテスト

3. **sequential変換順序：**
   1. Layout（`theme.liquid`）
   2. Templates（`.json`/`.liquid`）
   3. Sections（`.liquid` + `{% schema %}`）
   4. Snippets（`.liquid`）
   5. Assets（CSS/JS）

### 📊 検証結果

厳格な TDD スタイルのテストに基づく：

| メトリック | ベースライン（スキルなし） | スキル使用 |
|----------|------------------------|----------|
| **アーキテクチャ分析** | ❌ なし | ✅ 6 カテゴリ |
| **テスト実行** | ❌ 提案のみ | ✅ 実際の実行 + レポート |
| **ファイル構造** | ❌ セクションのみ | ✅ テンプレート + セクション + アセット |
| **Theme Check** | - | ✅ 0 エラー、0 警告 |
| **完全性** | ❌ チェックリストなし | ✅ 32/35 項目（91%）|
| **アクセシビリティ** | ⚠️ 部分的 | ✅ 完全な ARIA + セマンティック HTML |
| **総合スコア** | 3.6/10 → 7/10 | **10/10** ✅ |

### 📁 リポジトリ構造

```
react-vue-to-shopify-liquid-skill/
├── SKILL.md                    # メインスキルドキュメント
├── DEPLOYMENT_READY.md         # デプロイメントガイド
├── graphviz-conventions.dot    # フローチャートスタイル規約
├── examples/
│   ├── react-product-card/     # React コンポーネント変換
│   └── vue-cart/               # Vue + Vuex 変換
└── test-scenarios/             # TDD テストシナリオ
    ├── baseline-observations.md
    └── with-skill-observations.md
```

### 🛠️ 要件

- Shopify CLI がインストールされていること
- Claude Code CLI
- 以下の基本的な理解：
  - React/Vue/Next.js/Nuxt.js
  - Shopify Liquid テンプレート
  - Shopify 2.0 テーマアーキテクチャ

### 📖 ドキュメント

- **[SKILL.md](SKILL.md)** - 完全なスキルリファレンス
- **[DEPLOYMENT_READY.md](DEPLOYMENT_READY.md)** - デプロイメント手順
- **[examples/](examples/)** - 動作する変換例
- **[test-scenarios/](test-scenarios/)** - テスト方法論

### 🧪 テスト方法論

このスキルは**ドキュメントの TDD** を使用して開発されました：

1. **RED フェーズ** - スキルなしのベースラインテスト（8 つの主要な違反を特定）
2. **GREEN フェーズ** - 特定の失敗に対処するスキルを作成
3. **REFACTOR フェーズ** - 改善を検証（10/10 スコア）

すべてのパターンとチェックリストは、実際の変換の失敗と解決策に基づいています。

### 🤝 貢献

貢献を歓迎します！以下をお願いします：
1. 変更には TDD 方法論に従う
2. ベースラインシナリオに対してテスト
3. 新しいパターンの根拠を文書化

### 📄 ライセンス

MIT ライセンス - 詳細は [LICENSE](LICENSE) ファイルを参照

### 🙏 謝辞

[Anthropic の Claude Code Superpowers](https://github.com/anthropics/claude-code) フレームワークを使用して構築されました。

---

## 🔗 Links

- [Shopify Theme Development](https://shopify.dev/docs/themes)
- [Shopify CLI](https://shopify.dev/docs/themes/tools/cli)
- [Claude Code Documentation](https://docs.anthropic.com/claude/docs)
- [Anthropic Claude API](https://www.anthropic.com/api)

## 📞 Support

For issues or questions:
- Open an issue in this repository
- Refer to [SKILL.md](SKILL.md) for detailed documentation
- Check [test-scenarios/](test-scenarios/) for common problems

---

**Built with ❤️ using Claude Code Superpowers**
