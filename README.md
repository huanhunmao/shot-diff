
# shot-diff 📸

一个**小而强**的可视化回归测试工具（Visual Regression）：
- 使用 **Puppeteer** 截图页面
- 基于 **pixelmatch** 对比与生成差异图
- 支持 **基线管理**、**批量运行** 与 **CI 集成**

## 安装
```bash
npm i -D shot-diff
# 或直接用 npx
npx shot-diff --help
```

## 快速开始
```bash
# 生成配置示例
npx shot-diff init

# 根据配置批量截图并对比（第一次带 --update 接受为基线）
npx shot-diff run --update

# 再次运行（不加 --update），若像素差比例大于 threshold 则退出码非 0
npx shot-diff run
```

### 单页命令
```bash
# 截图
npx shot-diff snap --url https://example.com --name home --width 1280 --height 800

# 对比（首次建议 --update 写入基线）
npx shot-diff compare --name home --threshold 0.05 --update
```
截图会保存在：
```
shots/
  baseline/  # 基线
  current/   # 当前
  diff/      # 差异图
```

## 配置文件（shdiff.config.json）
```json
{
  "pages": [
    { "name": "home", "url": "https://example.com", "width": 1280, "height": 800, "fullPage": false, "threshold": 0.1 }
  ]
}
```

## CI 集成（GitHub Actions）
```yaml
name: visual-regression
on: [pull_request]
jobs:
  vr:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm i
      - run: npx shot-diff run
```
> 如需在 CI 首次生成基线，请在一个专门的初始化分支里执行 `npx shot-diff run --update` 并提交 `shots/baseline`。

## 许可
MIT
