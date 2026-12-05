---
title: "基于 URL 的标签"
description: "基于 URL 的标签的落地页"
sidebar: false
---

您访问此页面是因为您打开了一个 NFC、二维码或其他基于 URL 的标签，其格式为 `https://www.home-assistant.io/tag/{tag}`。当安装了 Home Assistant 应用时，它将[处理该标签](https://companion.home-assistant.io/docs/integrations/universal-links/)。

## iOS

如果您是在 iOS 上扫描标签后到达此页面，并且已安装 [Home Assistant Companion App](https://companion.home-assistant.io)，您可能需要激活通用链接（Universal Links）：

1. 长按[此链接](https://www.home-assistant.io/tag/example_from_documentation)
2. 选择"在'Home Assistant'中打开"
3. 再次尝试扫描该标签

如果您没有安装该应用，则必须[安装 iOS 应用](https://apps.apple.com/app/home-assistant/id1099568401?mt=8)，这些标签才能正常工作。

## Android

如果您是在 Android 上扫描标签后到达此页面，并且已安装 [Home Assistant Companion App](https://companion.home-assistant.io)，您可能需要更改链接设置。

1. 启动设置并导航到"应用和通知"，如有必要展开"高级"部分
2. 导航到"默认应用"，然后选择"打开链接"
3. 打开"Home Assistant"的设置并选择"清除默认设置"
4. 再次尝试扫描该标签，并选择在 Home Assistant 中打开

如果您没有安装该应用，则必须[安装 Android 应用](https://play.google.com/store/apps/details?id=io.homeassistant.companion.android)，这些标签才能正常工作。
