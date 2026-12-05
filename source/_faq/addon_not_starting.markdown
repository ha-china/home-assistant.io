---
title: "为什么我选择应用的启动按钮时会闪红色？"
description: "闪红色表示应用启动或安装失败。原因在日志中。"
ha_category: Home Assistant
---

启动按钮闪红色表示{% term app %}启动或安装失败。原因在日志中。

前往 {% my supervisor_logs title="**Settings** > **System** > **Logs**" %}，从下拉菜单中选择相关应用，查看其启动失败的原因。常见原因包括端口已被占用、缺少配置，或硬件设备不可用。
