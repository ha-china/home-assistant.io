---
title: "0.40.2 与损坏的依赖"
description: "由于依赖安装中的一个 bug，一些旧版本可能会进入损坏状态。"
date: 2017-03-22 08:04:05 +0000
date_formatted: "March 22, 2017"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

TL; DR：我们刚刚发布了 0.40.2 版本，其中包含一个与依赖安装相关的修复。

最近几天，一些用户报告他们的 Home Assistant 安装无法启动，http 组件出现错误：

```txt
ImportError: No module named 'aiohttp.file_sender'
```

问题在于 Home Assistant 没有处理这种情况：某个依赖想要安装一个比 Home Assistant 所兼容版本更新的 Home Assistant 核心依赖。目前，我们已确定以下两个组件可能导致此问题：

  - AppleTV（0.38+）
  - Android IP Webcam（0.40+）

此问题已在 0.40.2 中解决。如果您正在使用受影响的版本且暂时无法升级到最新版本，一个临时的解决方法是删除 `<config dir>/deps` 目录，并停止使用上述集成（integration）。对于 AppleTV，您还必须禁用 discovery 组件，以防止它被自动检测到。
