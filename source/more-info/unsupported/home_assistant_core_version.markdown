---
title: "Home Assistant Core 版本"
description: "有关为什么 Home Assistant Core 版本会导致安装被标记为不受支持的更多信息。"
---

## 问题所在

Supervisor 将超过 24 个月（约 24 个版本）未更新的 Home Assistant Core 版本视为不受支持。
强烈建议将 Home Assistant Core 保持更新到最新版本。
至少应在 6 个月（6 个发布周期）内进行更新，以确保不会错过
自动的 YAML 集成迁移。将基于 YAML 的集成转换为现代基于 UI 的配置的迁移代码，
仅在其被弃用后的 6 个月内可用，对应 6 个 Home Assistant Core 版本。

在使用不受支持的 Home Assistant Core 版本的安装上，
Supervisor 将停止刷新其更新信息。这意味着您将不再收到任何组件的更新，
包括 Home Assistant Core 或应用（app，以前称为加载项（add-on））的更新。

## 解决方法

1. 由于您已经有一段时间没有更新系统，建议在更新系统之前
   [创建备份](/home-assistant/common-tasks/general/backups/)。
    - 请确保下载该备份或将其存储在远程位置。

2. 更新您的 Home Assistant Core 版本。
    - 前往 {% my updates title="**System** > **Updates**" %} 更新 Home Assistant Core。
    - 如果您没有看到更新，可能是您之前跳过了它。要查看
      之前跳过的更新，请选择三个点 {% icon "mdi:dots-vertical" %}
      并启用已跳过的更新。

    - 如果您落后很多个版本，并且有需要迁移的基于 YAML 的集成，请每次更新不超过 6 个版本
      （例如，从 Home Assistant Core 2024.2 更新到 2024.8，再更新到 2025.2）。
      - 这可以确保自动迁移在每次更新期间正常运行。
      - 您可以使用 Home Assistant CLI 更新到[特定的 Home Assistant Core 版本](/home-assistant/common-tasks/os/#home-assistant-versions)。
