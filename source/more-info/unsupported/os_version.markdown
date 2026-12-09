---
title: "Home Assistant Operating System 版本"
description: "有关 Home Assistant Operating System 版本为何将安装标记为不受支持的更多信息。"
---

## 问题

Supervisor 将早于最近 4 个主要版本的 Home Assistant Operating System 视为不受支持。我们通常建议始终更新到最新的 Home Assistant Operating System。

在不受支持的 Home Assistant OS 上，Supervisor 会停止刷新其更新信息。这意味着你将不再收到任何组件的更新，包括 Home Assistant Core 或应用（以前称为加载项（add-on））的更新。

## 解决方法

由于你已经有一段时间没有更新系统了，我们建议在更新系统之前先[创建备份](/home-assistant/common-tasks/general/backups/)。请确保下载该备份或将其存储在远程位置。

要解决此问题，请更新你的 Home Assistant Operating System 版本。前往 {% my updates title="**System** > **Updates**" %} 更新操作系统。如果你没有看到更新，可能是你之前跳过了它。要查看之前跳过的更新，请选择三个点 {% icon "mdi:dots-vertical" %} 启用已跳过的更新。如果没有出现新的 OS 更新，你可能需要使用 [CLI 更新到最新的 OS 版本 {{site.data.version_data.hassos['ova']}}](/home-assistant/common-tasks/os/#to-update-the-home-assistant-operating-system)。

如果你的系统明显过时，可能需要多次更新才能达到最新版本。
