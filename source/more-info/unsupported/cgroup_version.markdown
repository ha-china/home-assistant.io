---
title: "CGroup 版本"
description: "关于为什么 CGroup 版本会导致安装被标记为不受支持的更多信息。"
---

## 问题所在

Supervisor 更倾向于使用 CGroups 版本 2，因为它依赖该版本的功能才能正常工作。

您的系统上似乎没有可用的 CGroups，或者正在使用未知的 CGroups 版本。

## 解决方法

请确保您的操作系统上 CGroups v2 可用并已启用。

在 Home Assistant OS 上您不应该看到此问题，因为所有版本的操作系统都附带受支持的 CGroup 版本。
