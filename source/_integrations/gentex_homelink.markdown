---
description: 有关如何将 HomeLink 设备与 Home Assistant 配合使用的说明。
ha_release: 2026.1
ha_domain: gentex_homelink
---

**HomeLink** {% term integration %} 集成允许您将 [HomeLink](https://homelink.com) 设备集成到 Home Assistant 中。HomeLink 应用让 [HomeLink](https://homelink.com) 用户能够舒适地在车内触发各种基于云的家居自动化平台中的智能家居例程。当您到家时，只需按一下 HomeLink 按钮，即可调节恒温器、打开灯光、撤防安防系统、解锁房门，并开始播放您喜爱的音乐。

## 前提条件

HomeLink 仅兼容可通过 HomeLink 应用访问的 HomeLink 设备。要与 Home Assistant 集成，请先做好以下准备：

{% include integrations/config_flow.md %}

在设置过程中，您将被重定向到 HomeLink 登录页面进行登录。在您授权 Home Assistant 后，您的 HomeLink 设备将自动添加。您可以在自动化中将它们的按钮用作设备触发器（device trigger）。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
