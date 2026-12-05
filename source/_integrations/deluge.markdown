---
description: 如何在 Home Assistant 中集成 Deluge 的说明。
ha_release: 0.57
ha_domain: deluge
---

目前 Home Assistant 中支持以下设备类型：

- [传感器](#sensor)
- [开关](#switch)

## 前提条件

要使用此集成，你需要执行以下操作：

1. 在 Deluge 设置中启用以下选项：守护进程 > 允许远程连接
2. 设置完成后，守护进程有一个名为 localclient 的账户。请参阅[此处](https://dev.deluge-torrent.org/wiki/UserGuide/Authentication)以获取本地客户端的密码，或在认证文件中添加一行你自己的用户名和密码。使用其中的一组凭据来验证集成与守护进程的连接。

{% include integrations/config_flow.md %}

## 传感器

`deluge` 平台允许你在 Home Assistant 内使用 [Deluge](https://deluge-torrent.org/) 监控你的下载，并基于这些信息设置自动化。

## 开关

`deluge` 开关平台允许你在 Home Assistant 内控制你的 [Deluge](https://deluge-torrent.org/) 客户端。该平台使你可以将所有种子切换为暂停，然后再将它们全部取消暂停。
