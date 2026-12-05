---
description: 如何在 Home Assistant 中设置温控设备的说明。
ha_release: 0.19
ha_domain: climate
---

**Climate（气候）** {% term integration %} 允许您控制和监控 HVAC（供暖、通风和空调）设备及恒温器。

{% include integrations/building_block_integration.md %}

## 气候状态

根据具体的气候设备及其功能，气候实体可以具有以下状态。每一项都会显示您在 Home Assistant 界面中看到的标签，后面是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **关闭**（`off`）：设备已关闭。
- **制热**（`heat`）：设备已设置为加热至目标温度。
- **制冷**（`cool`）：设备已设置为冷却至目标温度。
- **制热/制冷**（`heat_cool`）：设备已设置为在目标温度范围内制热/制冷。
- **自动**（`auto`）：设备已设置为按计划、学习行为或 AI 运行。
- **干燥**（`dry`）：设备已设置为干燥/除湿模式。
- **仅送风**（`fan_only`）：设备仅开启风扇。未进行加热或制冷。
- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 属性

气候实体具有以下属性。
具体显示哪些属性取决于设备支持的功能。
状态属性显示设备当前正在执行的操作。能力属性描述设备可以执行的操作。

### 状态属性

- `hvac_action`：设备当前正在执行的操作。取值为 `cooling`、`defrosting`、`drying`、`fan`、`heating`、`idle`、`off` 或 `preheating` 之一。仅在集成报告时显示。
- `current_temperature`：实体报告的当前温度。它可能来自设备或单独的传感器。
- `temperature`：目标温度。仅在设备支持单一目标温度时可用。
- `target_temp_low`：目标温度下限。仅在设备支持目标温度范围时可用。
- `target_temp_high`：目标温度上限。仅在设备支持目标温度范围时可用。
- `current_humidity`：设备测得的当前湿度。仅在设备报告时显示。
- `humidity`：目标湿度。仅在设备支持目标湿度时可用。
- `fan_mode`：当前风扇设置。内置值为 `on`、`off`、`auto`、`low`、`medium`、`high`、`top`、`middle`、`focus` 和 `diffuse`，集成也可以添加自己的值。仅在设备支持风扇模式时可用。
- `preset_mode`：当前激活的预设。内置值为 `none`、`eco`、`away`、`boost`、`comfort`、`home`、`sleep` 和 `activity`，集成也可以添加自己的值。仅在设备支持预设时可用。
- `swing_mode`：当前摆风设置。仅在设备支持摆风时可用。
- `swing_horizontal_mode`：当前水平摆风设置。仅在设备支持水平摆风时可用。

### 能力属性

- `temperature_unit`：所有温度属性使用的单位，由您的 Home Assistant 单位系统设置。
- `min_temp`：您可以设置的最低目标温度。
- `max_temp`：您可以设置的最高目标温度。
- `target_temp_step`：目标温度的步长。仅在集成提供时显示。
- `min_humidity`：您可以设置的最低目标湿度。仅在设备支持目标湿度时可用。
- `max_humidity`：您可以设置的最高目标湿度。仅在设备支持目标湿度时可用。
- `target_humidity_step`：目标湿度的步长。仅在设备支持目标湿度且集成提供时可用。
- `hvac_modes`：设备支持的模式。这些是 [气候状态](#climate-states) 中列出的状态，但不包括 `unavailable` 和 `unknown`。
- `fan_modes`：设备支持的风扇设置。仅在设备支持风扇模式时可用。
- `preset_modes`：设备支持的预设。仅在设备支持预设时可用。
- `swing_modes`：设备支持的摆风设置。仅在设备支持摆风时可用。
- `swing_horizontal_modes`：设备支持的水平摆风设置。仅在设备支持水平摆风时可用。

{% include integrations/triggers_conditions_actions.md %}
