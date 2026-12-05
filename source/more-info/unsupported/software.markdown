---
title: "不受支持的软件"
description: "有关为什么运行不受支持的软件会将安装标记为不受支持的更多信息。"
---

## 问题所在

如 [ADR-0014](https://github.com/home-assistant/architecture/blob/master/adr/0014-home-assistant-supervised.md) 中所述，除 Home Assistant 生态系统之外的任何额外软件都不会被安装。这包括但不限于在同一主机上运行的独立容器。

某些容器还会与 Supervisor 的运行产生冲突，如果您运行了这些容器，您的系统也将被标记为不健康。这些容器会在 Supervisor 日志中显示为错误。

## 解决方法

移除您在主机上安装的任何额外软件（包括独立容器），然后重启 Supervisor。
