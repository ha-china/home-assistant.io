---
title: "Supervisor 版本"
description: "关于 supervisor_version 为何将安装标记为不受支持的更多信息。"
---

## 问题所在

仅支持最新版本的 Supervisor。用户可以通过禁用其默认的自动更新行为并手动更新，来控制 Supervisor 的更新时机。
但使用除最新版本之外的任何 Supervisor 版本均不受支持。

## 解决方法

运行以下命令将 Supervisor 更新到最新版本：
```bash
ha supervisor update
```
或者使用以下命令重新启用自动更新：
```bash
ha supervisor options --auto-update
```
