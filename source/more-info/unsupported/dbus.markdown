---
title: "D-Bus 问题"
description: "关于缺少 D-Bus 为何会导致安装被标记为不受支持的更多信息。"
---

## 问题

D-Bus 是 Supervisor 与宿主机进行大部分通信的方式，如果没有它，Supervisor 需要执行的许多操作都会失败。

## 解决方法

如果 D-Bus 守护进程未运行，请启动它。

如果这没有帮助，请重启您的操作系统。

作为最后的手段，您需要使用一种受支持的操作系统重新安装运行 Supervisor 的宿主机，[请参阅此处的说明](/home-assistant/more-info/unsupported/os)。
