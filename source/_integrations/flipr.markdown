---
description: 关于如何在 Home Assistant 中集成您的 Flipr 设备的说明。
ha_release: 2021.8
ha_domain: flipr
---

Go flipr 公司生产智能泳池监测和管理设备。Flipr 和 Flipr Hub 设备通过 Wi-Fi 和 SigFox 将数据发布到云端。
本{% term integration %}让您可以在 Home Assistant 中访问您的 Flipr 所测量的信息，其数据与厂商智能手机应用中的数据相同。
本{% term integration %}还让您可以访问 Flipr Hub，以控制您的泳池设备，如水泵、加热器和灯光。

目前 Home Assistant 支持以下设备类型：

- [Flipr](#flipr)
- [Hub](#hub)

## 前提条件

您需要使用该设备的独立应用来注册用户名和密码。

- [Google](https://play.google.com/store/apps/details?id=com.goflipr.flipr)
- [Apple](https://apps.apple.com/app/id1225898851)

{% include integrations/config_flow.md %}

## Flipr

Flipr 定期将 pH、氯含量或温度等数据发送到云服务器，以监测您的泳池。

目前 Home Assistant 通过**传感器（sensor）**和**二进制传感器（binary_sensor）**支持以下信息：

## 实体

### 传感器

- **Chlorine**：氯含量水平
- **pH**：水的 pH 值
- **Water temperature**：水温
- **Red OX**：水的氧化还原电位，单位为 mV
- **Last measure date**：flipr 上次测量的日期
- **Battery level**：flipr 的电池电量百分比

### 二进制传感器

- **pH Status**：指示 pH 值是正常、过低还是过高
- **Chlorine status**：指示氯含量是正常、过低还是过高

## Hub

Hub 让您可以从 Home Assistant 控制您的设备（如水泵、加热器和灯光），以及您能想到的所有自动化。

- **打开/关闭** Hub 内部的开关，并自动将 Hub 设置为手动模式。
- **选择** Hub 的模式：自动（auto）、计划（planning）或手动（manual）。

## 动作

云端数据每 15 分钟轮询一次。如果您想强制刷新数据，可以使用 `homeassistant.update_entity` 动作。

## 提示

建议您使用以下传感器创建自己的卡片，其中 \[fliprid\] 是您的 flipr 的 id：

- `sensor.flipr_[fliprid]_chlorine`
- `sensor.flipr_[fliprid]_ph`
- `sensor.flipr_[fliprid]_red_ox`
- `sensor.flipr_[fliprid]_water_temp`
- `sensor.flipr_[fliprid]_last_measured`
- `sensor.flipr_[fliprid]_battery_level`

将 `binary_sensor.flipr_[fliprid]_ph_status` 和 `binary_sensor.flipr_[fliprid]_chlorine_status` 保留为徽章（badge）。
