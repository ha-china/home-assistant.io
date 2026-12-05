---
description: 在 Home Assistant 中设置 Bond Bridge 的说明。
ha_release: 0.113
ha_domain: bond
---

**Bond** {% term integration %} 集成允许您通过 [Bond Bridge](https://bondhome.io/) 控制家电设备。它可以复制您的射频（RF）遥控器。

支持的设备（请参阅下方的“要求”部分）：

- 吊扇
- 窗帘
- 壁炉

## 已测试的 Bond 设备

以下设备已在 Home Assistant 中测试并确认可以正常工作：

- Bond Bridge v1 (snowbird)
- Bond Bridge v2 (zermatt)
- Bond Bridge Pro (zermatt-pro)
- Smart By Bond Fans (breck)

## 前提条件

要在您的安装中使用 Bond 控制的设备，请从集成页面添加您的 Bond 主机地址和访问令牌（access token）。有关如何获取访问令牌的说明，请参阅 [Bond Local API](http://docs-local.appbond.com/#section/Getting-Started/Get-Device-Information) 文档，其中包含如何获取[设备的 IP 地址](http://docs-local.appbond.com/#section/Getting-Started/Finding-the-Bond-IP)的部分，您需要该 IP 地址才能获取访问令牌。

{% include integrations/config_flow.md %}

## 要求

此集成支持固件版本为 v2.10.x 及以上的 Bond 网桥。
固件版本为 v2.9.x 及以下的 Bond 网桥将**无法**正常工作。请在添加此集成之前，先通过 Bond 应用升级您的固件。

## BPUP 支持（推送更新）

推送更新需要固件版本 2.10.8 或更新版本。对于低于 .8 的 2.10.x 版本，集成将回退到轮询方式。

{% include integrations/actions.md %}
