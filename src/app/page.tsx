"use client";

import { useState } from "react";

const PHI = 1.618033988749895;

interface ThemeColors {
  primary: string;
  secondary: string;
  surface: string;
  text: string;
}

const themes: Record<string, ThemeColors> = {
  default: {
    primary: "#4f46e5",
    secondary: "#818cf8",
    surface: "#ffffff",
    text: "#111827",
  },
  ocean: {
    primary: "#0891b2",
    secondary: "#22d3ee",
    surface: "#f0fdfa",
    text: "#164e63",
  },
  forest: {
    primary: "#059669",
    secondary: "#34d399",
    surface: "#ecfdf5",
    text: "#064e3b",
  },
  sunset: {
    primary: "#ea580c",
    secondary: "#fb923c",
    surface: "#fff7ed",
    text: "#7c2d12",
  },
  royal: {
    primary: "#7c3aed",
    secondary: "#a78bfa",
    surface: "#f5f3ff",
    text: "#4c1d95",
  },
};

export default function Home() {
  const [currentTheme, setCurrentTheme] = useState("default");

  const applyTheme = (themeName: string) => {
    const theme = themes[themeName];
    const root = document.documentElement;
    root.style.setProperty("--lk-color-primary", theme.primary);
    root.style.setProperty("--lk-color-secondary", theme.secondary);
    root.style.setProperty("--lk-color-surface", theme.surface);
    root.style.setProperty("--lk-color-text", theme.text);
    setCurrentTheme(themeName);
  };

  return (
    <div className="container">
      <section className="hero-section">
        <div className="lk-heading-1">
          黄金比でUIを自動生成
        </div>
        <p className="lk-text" style={{ fontSize: "var(--font-size-lg)", maxWidth: "600px", margin: "0 auto var(--spacing-lg)" }}>
          LiftKitは<span style={{ fontWeight: 700, color: "var(--lk-color-primary)" }}>黄金比（φ ≈ {PHI.toFixed(3)}）</span>に基づいて
          すべての余白・フォントサイズ・ボーダー半径を自動計算します
        </p>
        <div className="phi-display">
          φ = 1.6180339887...
        </div>
        <div className="lk-flex" style={{ justifyContent: "center", marginTop: "var(--spacing-lg)" }}>
          <button className="lk-button" onClick={() => applyTheme("default")}>
            Default
          </button>
          <button className="lk-button lk-button-secondary" style={{ marginLeft: "var(--spacing-md)" }}>
            Get Started
          </button>
        </div>
      </section>

      <section className="lk-section">
        <h2 className="lk-heading-2">🎨 Dynamic Color（動的テーマ変更）</h2>
        <p className="lk-text">
          LiftKitのDynamic Color機能を使えば、コンポーネントを追加するだけでリアルタイムにカラーテーマをプレビュー・変更できます。
        </p>
        
        <div className="dynamic-color-panel">
          <p style={{ marginBottom: "var(--spacing-md)", fontWeight: 600 }}>
            テーマを選択してください（Click to apply）:
          </p>
          <div className="lk-flex" style={{ flexWrap: "wrap" }}>
            {Object.entries(themes).map(([name, colors]) => (
              <button
                key={name}
                onClick={() => applyTheme(name)}
                style={{
                  padding: "var(--spacing-sm) var(--spacing-md)",
                  margin: "var(--spacing-xs)",
                  border: currentTheme === name ? "3px solid var(--lk-color-primary)" : "1px solid #e5e7eb",
                  borderRadius: "var(--border-radius-md)",
                  cursor: "pointer",
                  background: colors.surface,
                  color: colors.text,
                  fontWeight: 600,
                  textTransform: "capitalize",
                  transition: "all 0.2s ease",
                }}
              >
                {name}
              </button>
            ))}
          </div>
          
          <div className="theme-preview">
            {Object.entries(themes).map(([name, colors]) => (
              <div
                key={name}
                className="theme-preview-item"
                style={{ background: colors.surface, border: `2px solid ${colors.primary}` }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "60px",
                    background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
                    borderRadius: "var(--border-radius-sm)",
                    marginBottom: "var(--spacing-xs)",
                  }}
                />
                <span style={{ color: colors.text, fontWeight: 600, textTransform: "capitalize" }}>
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lk-section">
        <h2 className="lk-heading-2">📐 黄金比スペーシング</h2>
        <p className="lk-text">
          LiftKitはすべてのサイズを黄金比に基づいて計算します。以下は黄金比で導出されたスペーシングの例です。
        </p>
        
        <div className="lk-grid">
          <div className="lk-card">
            <h3 style={{ marginBottom: "var(--spacing-sm)", fontSize: "var(--font-size-lg)" }}>
              XS: 6px
            </h3>
            <p className="lk-text" style={{ fontSize: "var(--font-size-sm)" }}>
              φ⁻³ = 16 / 1.618³
            </p>
            <div className="golden-bar bar-xs" />
          </div>
          
          <div className="lk-card">
            <h3 style={{ marginBottom: "var(--spacing-sm)", fontSize: "var(--font-size-lg)" }}>
              SM: 10px
            </h3>
            <p className="lk-text" style={{ fontSize: "var(--font-size-sm)" }}>
              φ⁻² = 16 / 1.618²
            </p>
            <div className="golden-bar bar-sm" />
          </div>
          
          <div className="lk-card">
            <h3 style={{ marginBottom: "var(--spacing-sm)", fontSize: "var(--font-size-lg)" }}>
              MD: 16px
            </h3>
            <p className="lk-text" style={{ fontSize: "var(--font-size-sm)" }}>
              φ⁻¹ = 16 / 1.618
            </p>
            <div className="golden-bar bar-md" />
          </div>
          
          <div className="lk-card">
            <h3 style={{ marginBottom: "var(--spacing-sm)", fontSize: "var(--font-size-lg)" }}>
              LG: 26px
            </h3>
            <p className="lk-text" style={{ fontSize: "var(--font-size-sm)" }}>
              φ⁰ = 16 × 1.618⁰
            </p>
            <div className="golden-bar bar-lg" style={{ maxWidth: "100%" }} />
          </div>
        </div>
      </section>

      <section className="lk-section">
        <h2 className="lk-heading-2">🧩 UIコンポーネント</h2>
        <p className="lk-text">
          LiftKitには豊富な組み込みコンポーネントが含まれています。以下は代表的なコンポーネントの例です。
        </p>
        
        <div className="lk-grid">
          <div className="lk-card">
            <span className="lk-badge" style={{ marginBottom: "var(--spacing-sm)" }}>
              Badge
            </span>
            <h3 style={{ marginBottom: "var(--spacing-sm)" }}>Card Component</h3>
            <p className="lk-text">
              黄金比に基づいて автоматически 計算された余白とボーダー半径を持つカードコンポーネント。
            </p>
            <button className="lk-button" style={{ marginTop: "var(--spacing-sm)" }}>
              詳細を見る
            </button>
          </div>
          
          <div className="lk-card">
            <h3 style={{ marginBottom: "var(--spacing-sm)" }}>Button Variants</h3>
            <div className="lk-flex" style={{ flexDirection: "column", gap: "var(--spacing-sm)" }}>
              <button className="lk-button">Primary</button>
              <button className="lk-button lk-button-secondary">Secondary</button>
            </div>
          </div>
          
          <div className="lk-card">
            <h3 style={{ marginBottom: "var(--spacing-sm)" }}>Form Input</h3>
            <input
              type="text"
              className="lk-input"
              placeholder="黄金比で配置された入力フィールド..."
            />
            <p className="lk-text" style={{ marginTop: "var(--spacing-sm)", fontSize: "var(--font-size-xs)" }}>
              ボーダー半径も黄金比で計算されています
            </p>
          </div>
        </div>
      </section>

      <section className="lk-section">
        <h2 className="lk-heading-2">📏 タイポグラフィスケール</h2>
        <p className="lk-text">
          フォントサイズも黄金比に基づいて自動的にスケーリングされます。
        </p>
        
        <div className="lk-card">
          <div style={{ marginBottom: "var(--spacing-md)" }}>
            <span style={{ fontSize: "var(--font-size-xs)", color: "var(--lk-color-secondary)", fontWeight: 600 }}>
              XS: 6px
            </span>
            <p style={{ fontSize: "var(--font-size-xs)" }}>小さな説明文やキャプション</p>
          </div>
          <div style={{ marginBottom: "var(--spacing-md)" }}>
            <span style={{ fontSize: "var(--font-size-sm)", color: "var(--lk-color-secondary)", fontWeight: 600 }}>
              SM: 10px
            </span>
            <p style={{ fontSize: "var(--font-size-sm)" }}>補助的なテキスト</p>
          </div>
          <div style={{ marginBottom: "var(--spacing-md)" }}>
            <span style={{ fontSize: "var(--font-size-md)", color: "var(--lk-color-secondary)", fontWeight: 600 }}>
              MD: 16px
            </span>
            <p style={{ fontSize: "var(--font-size-md)" }}>本文テキスト</p>
          </div>
          <div style={{ marginBottom: "var(--spacing-md)" }}>
            <span style={{ fontSize: "var(--font-size-lg)", color: "var(--lk-color-secondary)", fontWeight: 600 }}>
              LG: 26px
            </span>
            <p style={{ fontSize: "var(--font-size-lg)" }}>サブタイトル</p>
          </div>
          <div>
            <span style={{ fontSize: "var(--font-size-xl)", color: "var(--lk-color-secondary)", fontWeight: 600 }}>
              XL: 42px
            </span>
            <p style={{ fontSize: "var(--font-size-xl)" }}>見出し</p>
          </div>
        </div>
      </section>

      <section className="lk-section" style={{ borderBottom: "none" }}>
        <div className="lk-card" style={{ textAlign: "center", background: "linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)" }}>
          <h2 className="lk-heading-2" style={{ marginBottom: "var(--spacing-md)" }}>
            LiftKitを使ってみましょう
          </h2>
          <p className="lk-text" style={{ marginBottom: "var(--spacing-lg)" }}>
            黄金比ベースのUIで、「なぜか心地よい」インターフェースを作成しましょう
          </p>
          <div className="lk-flex" style={{ justifyContent: "center" }}>
            <button className="lk-button">
              インストール方法
            </button>
            <button className="lk-button lk-button-secondary" style={{ marginLeft: "var(--spacing-md)" }}>
              ドキュメント
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
