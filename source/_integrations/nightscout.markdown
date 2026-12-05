---
description: 有关如何将您的 Nightscout CGM 数据集成到 Home Assistant 的说明。
ha_release: 0.115
ha_domain: nightscout
---

**Nightscout** {% term integration %} 集成（integration）允许您在 Home Assistant 中查看来自 [Nightscout](https://nightscout.github.io/) 的 CGM 数据。

{% include integrations/config_flow.md %}

如果您的 Nightscout 实例需要身份验证才能访问 API，您还需要在配置表单中输入 API 密钥。

### 传感器

如果您有一个正在运行的传感器会话，并且已启用 Nightscout 集成，您应该会看到一个 `sensor.blood_glucose` 实体（entity）。

图标会发生变化，以指示血糖读数的方向或趋势。
状态（state）是来自 Nightscout 的最新读数，您可以在传感器的属性中查看有关该读数的其他信息。

### 血糖阈值传感器

如果您的 Nightscout 服务器报告其配置的血糖阈值，该集成还会创建以下诊断传感器：

- **紧急高值阈值**：您的 Nightscout 站点的 `BG_HIGH` 设置。
- **目标范围上限**：您的 Nightscout 站点的 `BG_TARGET_TOP` 设置。
- **目标范围下限**：您的 Nightscout 站点的 `BG_TARGET_BOTTOM` 设置。
- **紧急低值阈值**：您的 Nightscout 站点的 `BG_LOW` 设置。

Nightscout 始终以 mg/dL 报告这些阈值，即使您的站点显示的是 mmol/L。您可以在实体设置中更改测量单位。

### 数据更新

该集成每分钟从 Nightscout 获取最新的血糖读数。服务器状态（包括血糖阈值）每小时刷新一次。

### 自动化示例

```yaml
- alias: "overnight_low_kitchen_lights"
  description: Turn on the lights in the kitchen if my blood sugar drops low overnight
  triggers:
  - trigger: numeric_state
    entity_id: sensor.blood_glucose
    below: "65" 
  conditions:
    - condition: time
      after: "22:00:00"
      before: "06:00:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.kitchen
```
