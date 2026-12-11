# 全屏骑行地图 · ZEEWHO

适用于 ZEEWHO iOS 客户端的独立脚本主题。开启高德导航后，地图铺满可用画面，车速在左上方，给原生转向条留出空间。导航路线、路名和有数据的路口信号灯由客户端绘制。巡航时显示车速、本次里程、剩余电量与预计续航。缺少遥测时显示双横线。

## 导入和更新

在「主题 → 导入主题 → 主题订阅源」添加下方地址，刷新后选择「全屏骑行地图」下载。可以与官方主题源一起使用。

```text
https://raw.githubusercontent.com/1101445525/zeewho-ride-map/main/feed.json
```

也可以在「导入主题 → 网络链接下载」粘贴 [1.0.0 主题 ZIP 直链](https://raw.githubusercontent.com/1101445525/zeewho-ride-map/main/dist/ride-map-1.0.0.zip)，或在「本地 ZIP 文件」中选择下载好的原包。要持续收到版本信息，请使用订阅源。

## 预览

下图由 ZEEWHO 官方预览工具模拟导航，实机底图取决于客户端提供的高德视图。脚本 API v1 在导航期间提供地图视图，地图缩放由客户端管理。

![开发工具中的模拟导航](themes/ride-map.navigation/preview.png)

## 构建

主题源码位于 `themes/ride-map.navigation/`。准备 Python 3.10 或以上版本，下载官方 [主题 DevKit](https://github.com/zeewho-labs/themes)。在本项目根目录运行：

```sh
python build.py /path/to/themes/devkit/theme_cli.py
```

修改内容后递增 `manifest.json` 的补丁版本，再次运行构建，将源码、新 ZIP 和更新后的 `feed.json` 一起提交到 main。每个发布版本使用独立下载路径，订阅清单包含包大小和 SHA-256。
