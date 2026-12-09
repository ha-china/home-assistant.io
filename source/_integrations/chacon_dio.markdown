---
description: 有关如何在 Home Assistant 中集成 Chacon Dio 设备的说明。
ha_release: 2024.8
ha_domain: chacon_dio
---

[Chacon Dio 设备](https://chacon.com/) 是可通过 RF 433 MHz 或 Wi-Fi 控制的联网家居设备。
此{% term integration %}让你能够使用 Wi-Fi 连接，使 Home Assistant 可以列出你的 Chacon Dio 设备并与其实时交互，方式与厂商的智能手机应用程序相同。

目前 Home Assistant 中支持以下设备类型：

- [Cover](#cover)
- [Switch](#switch)

## 先决条件

你需要使用此设备的独立应用程序来注册用户名和密码。

- [Google](https://play.google.com/store/apps/details?id=com.chacon.dioone)
- [Apple](https://apps.apple.com/app/id1493503504)

{% include integrations/config_flow.md %}

## Cover

Cover 平台将 Chacon Dio 设备集成到 Home Assistant 中，以管理 Cover（例如 REV-SHUTTER 型号），从而可以控制以下内容：

- 获取 Cover 的**状态**（是否已连接、位置和当前运动状态）
- **打开/关闭/停止** Cover
- **设置 Cover 的位置**（0-100%）

## Switch

Switch 平台将 Chacon Dio 设备集成到 Home Assistant 中，以管理 Switch（例如 REV-SWITCH 型号），从而可以控制以下内容：

- 获取 Switch 的**状态**（是否已连接以及开/关状态）
- **打开/关闭** Switch

## 动作

在极少数情况下，例如 Wi-Fi 中断时，你可能需要手动更新设备的状态。你可以使用 `homeassistant.update_entity` 动作来手动刷新设备状态。

## 提示

你可以使用 [group 集成](/home-assistant/integrations/group) 将实体分组，正如应用程序所建议的那样（例如一楼的 Cover）。
你可以使用任何 Cover 卡片来以特定方式显示 Cover。
