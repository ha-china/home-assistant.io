---
title: "虚拟化使用了错误的镜像"
description: "有关虚拟化镜像为何将安装标记为不受支持的更多信息。"
---

## 问题所在

您的 Home Assistant OS 安装似乎运行在虚拟化环境中，但使用的磁盘镜像并不适合在虚拟化环境中运行。

Home Assistant OS 提供了专门支持在虚拟化系统上运行的镜像。这些镜像针对虚拟环境进行了优化，例如安装了客户机工具（guest tools）并启用了半虚拟化（para-virtualization）驱动。

## 解决方法

您需要使用支持在虚拟化系统上运行的镜像重新安装 Home Assistant OS，[请参阅此处的说明](/home-assistant/installation/alternative)。
