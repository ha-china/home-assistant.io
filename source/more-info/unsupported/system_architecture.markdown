---
title: "系统架构"
description: "有关系统架构（System Architecture）为何将安装标记为不受支持的更多信息。"
---

## 问题

Supervisor 将 `i386`、`armhf` 和 `armv7`（均为 32 位系统架构）视为不受支持。Home Assistant 已于 2025 年 5 月宣布停止支持这些架构（详见[这篇博客文章](/home-assistant/blog/2025/05/22/deprecating-core-and-supervised-installation-methods-and-32-bit-systems/)）。
在这些系统架构上，Supervisor 将停止刷新其更新信息。这意味着你将不再收到任何组件的更新，包括 Home Assistant Core 或应用（app，以前称为加载项）的更新。

## 解决方案

你可以继续按现状使用系统，但建议将你的 Home Assistant 安装迁移到受支持的硬件上。这可以确保你继续收到软件更新，包括安全更新。

1. 要迁移到受支持的架构，请[创建完整备份](/home-assistant/common-tasks/general/backups/)并下载。
2. 在受支持的 64 位硬件上安装 Home Assistant OS。
   - 使用[入门引导期间的从备份恢复功能](/home-assistant/getting-started/onboarding/)（选项 2）。
   - 如果你使用的是 Raspberry Pi 3 或 Raspberry Pi 4，可以安装 64 位版本的 Home Assistant OS。
      - 有关详细说明，请参阅 [Raspberry Pi 安装文档](/home-assistant/installation/raspberrypi/)。
