---
description: 如何在 Home Assistant 中集成 Gree 智能设备的说明。
ha_release: 0.117
ha_domain: gree
---

**Gree** {% term integration %} 集成允许您在 Home Assistant 中控制 [Gree 智能暖通空调设备](https://global.gree.com/)。

目前 Home Assistant 支持以下设备类型：

- [Climate](#climate)
- [Switch](#switch)

{% include integrations/config_flow.md %}

{% important %}
设备必须先使用 Gree+ 应用或设备制造商提供的应用绑定到 WiFi。目前无法通过此集成将设备连接到 WiFi。
{% endimportant %}

## 支持的型号

任何能与 Gree+ 应用配合使用的 Gree 智能设备都应受支持，包括非 Gree 品牌的设备，例如以下厂商销售的某些设备：

- Trane
- Innova
- Cooper & Hunter
- Proklima
- Tadiran
- Heiwa
- Ekokai
- Lessar
- Tosot
- Wilfa

## Climate

`gree` climate 平台将 Gree 暖通空调系统集成到 Home Assistant 中，可控制以下参数的设置：

- [`set_hvac_mode`](/home-assistant/integrations/climate/#action-set-hvac-mode)
- [`target temperature`](/home-assistant/integrations/climate/#action-set-temperature)
- [`turn on/off`](/home-assistant/integrations/climate/#action-turn-on)
- [`fan mode`](/home-assistant/integrations/climate/#action-set-fan-mode)
- [`swing mode`](/home-assistant/integrations/climate/#action-set-swing-mode)
- [`swing horizontal mode`](/home-assistant/integrations/climate/#action-set-swing-horizontal-mode)
- [`set_preset_mode`](/home-assistant/integrations/climate/#action-set-preset-mode)

{% note %}
预设模式 **Away** 代表 Gree 的“8°C 制热模式”。
{% endnote %}

### 摆风模式

垂直和水平气流方向均可独立控制，并支持精细的位置控制。

{% important %}
垂直摆风模式的取值在 Home Assistant 2026.x 中发生了变化。如果您的自动化或脚本使用了旧值（`off`、`vertical`、`horizontal` 或 `both`），则需要将其更新为下面列出的新值。
{% endimportant %}

垂直摆风模式控制上/下气流方向，支持以下位置：

- `default`：设备默认位置
- `full_swing`：全垂直扫风
- `fixed_upper`：固定在上部位置
- `fixed_upper_middle`：固定在中上部位置
- `fixed_middle`：固定在中间位置
- `fixed_lower_middle`：固定在中下部位置
- `fixed_lower`：固定在下部位置
- `swing_upper`：在上部范围内摆动
- `swing_upper_middle`：在中上部范围内摆动
- `swing_middle`：在中间范围内摆动
- `swing_lower_middle`：在中下部范围内摆动
- `swing_lower`：在下部范围内摆动

水平摆风模式控制左/右气流方向，支持以下位置：

- `default`：设备默认位置
- `full_swing`：全水平扫风
- `left`：固定在左侧位置
- `left_center`：固定在左中位置
- `center`：固定在中间位置
- `right_center`：固定在右中位置
- `right`：固定在右侧位置

## Switch

Gree 设备提供多个开关以控制各种功能：

- **面板灯**：打开/关闭前面板灯。
- **静音模式**：启用/禁用静音模式功能。
- **Xtra fan**：启用/禁用额外风扇模式，以帮助去除盘管上的湿气。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
