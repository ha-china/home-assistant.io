---
title: "AppArmor 问题"
description: "关于缺少 AppArmor 为何会导致安装被标记为不受支持的更多信息。"
---

## 问题所在

AppArmor 是 Supervisor 处理所有加载项安全事务的方式，如果没有它，Supervisor 将缺少保护您的系统及其内部数据的重要安全机制。

## 解决方法

如果您的主机上未启用 AppArmor，请将 `apparmor=1 security=apparmor` 添加到 Linux 内核启动参数中，然后重新启动您的操作系统。

作为最后的手段，您可能需要使用受支持的操作系统之一重新安装运行 Supervisor 的主机，[请参阅此处的说明](/home-assistant/more-info/unsupported/os)。
