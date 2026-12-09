---
description: 将 Möhlenhoff Alpha 2 温度控制系统集成到 Home Assistant 的说明。
ha_release: 2022.3
ha_domain: moehlenhoff_alpha2
---

**Möhlenhoff Alpha 2** {% term integration %} 集成允许您控制 [Möhlenhoff Alpha 2](https://dev.moehlenhoff.de/en/products/room-by-room-control/oem-alpha-2-system)

温度控制系统。

## 前提条件

请确保基站已开启并连接到您的本地网络。


{% include integrations/config_flow.md %}

## 恒温器（Climate）

恒温器（climate）平台提供当前温度和目标温度信息、HVAC 模式和预设模式。

系统会为每个区域创建一个恒温器实体（entity）。实体名称取自 Alpha 2 基站中定义的供暖区域名称。

状态每 60 秒从基站轮询一次。

在 Home Assistant 中更改温度后，您的房间控制单元可能需要长达 10 分钟才能显示这些更改。

### 动作

此集成支持以下动作（参见 [Climate](/home-assistant/integrations/climate/)）。

- [`set_temperature`](/home-assistant/integrations/climate/#action-set-temperature)
- [`set_hvac_mode`](/home-assistant/integrations/climate/#action-set-hvac-mode)
  - `heat` 为制热模式
  - `cool` 为制冷模式
- [`set_preset_mode`](/home-assistant/integrations/climate/#action-set-preset-mode)
  - `auto` 启用基于日程的运行方式
  - `day` 启用白天模式
  - `night` 启用夜间模式
