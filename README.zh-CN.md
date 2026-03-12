# LiftKit 黄金比例示例

这是一个基于黄金比例（φ ≈ 1.618）自动生成UI的Next.js UI框架"LiftKit"的示例项目。

## 概述

LiftKit是一个被称为"完美主义者的Next.js UI框架"的开源UI框架。它基于黄金比（φ = 1.618...）自动计算所有间距、字体大小和边框半径，提供"不知为何很舒服的UI"。

### 主要特点

- **黄金比例间距**: 所有尺寸和间距都从黄金比例导出
- **Dynamic Color（动态主题）**: 可实时预览和更改配色主题
- **丰富的组件**: Badge、Button、Card、Input等内置组件
- **Apache-2.0许可证**: 可商用的免费开源软件

## 环境要求

- Node.js 18.x 或更高版本
- npm 9.x 或更高版本
- Git

## 安装方法

### 步骤1: 安装依赖

```bash
cd liftkit-golden-ratio-example
npm install
```

### 步骤2: 启动开发服务器

```bash
npm run dev
```

在浏览器中访问 http://localhost:3000 即可看到示例页面。

## 项目结构

```
liftkit-golden-ratio-example/
├── src/
│   ├── app/
│   │   ├── globals.css    # LiftKit CSS变量和样式
│   │   ├── layout.tsx     # 根布局
│   │   └── page.tsx       # 主页面（演示）
│   └── lib/css/
│       └── index.css      # LiftKit Core CSS
├── package.json
├── tsconfig.json
└── next.config.ts
```

## 演示内容

此示例项目包含以下演示：

1. **Dynamic Color（动态主题切换）**: 5种配色主题（Default、Ocean、Forest、Sunset、Royal）可实时切换
2. **黄金比例间距**: 显示φ⁻³〜φ⁰的间距示例
3. **UI组件**: Card、Button、Input等示例
4. **排版比例**: 基于黄金比例的字体大小示例

## 关于黄金比例

**黄金比例（φ = 1.618...）** 是从古希腊就被称为"最美比例"的数学常数。它出现在向日葵种子排列、贝壳螺旋、帕特农神庙等自然和历史建筑中，被认为人类直观上会觉得"美丽"的比例。

LiftKit将此比例应用于UI的所有间距、排版和边框半径，让开发者无需编写细微的像素调整代码，就能创建出视觉上精炼的UI。

## 下一步

要在实际项目中使用LiftKit：

1. **新项目的情况**:
   ```bash
   git clone https://github.com/Chainlift/liftkit-template.git
   cd liftkit-template
   npm install
   npm run dev
   ```

2. **添加到现有Next.js项目的情况**:
   ```bash
   npm install @chainlift/liftkit --save-dev
   npx liftkit init
   ```

更多信息请参阅以下链接：

- [LiftKit 官网](https://www.chainlift.io/liftkit)
- [GitHub - Chainlift/liftkit](https://github.com/Chainlift/liftkit)
- [LiftKit 安装文档](https://www.chainlift.io/liftkit/install)

## 许可证

Apache-2.0许可证 - 可商用的免费开源软件

---

**作者:** [exia.huang](https://github.com/exiahuang)  
**组织:** [wakuwaku-lab](https://github.com/wakuwaku-lab)  
**项目:** [liftkit-golden-ratio-example](https://wakuwaku-lab.github.io/liftkit-golden-ratio-example)

---

**Author:** [exia.huang](https://github.com/exiahuang)  
**Organization:** [wakuwaku-lab](https://github.com/wakuwaku-lab)
