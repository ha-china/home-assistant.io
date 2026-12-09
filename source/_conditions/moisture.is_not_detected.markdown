---
title: "未检测到水汽"
condition: moisture.is_not_detected
domain: moisture
description: "测试一个或多个水汽传感器是否未检测到水汽。"
related_conditions:
  - moisture.is_detected
  - moisture.is_value
---

当其中一个或多个水汽二进制传感器处于干燥状态时，**未检测到水汽**条件通过。使用它可以在干燥条件下控制自动化的执行，例如仅当周围的漏水传感器干燥时才运行洗碗机，或者仅在该区域解除警报后才重置警报。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **Moisture is not detected**。
5. 在 **Targets** 下（参见[目标（Targets）](#targets)），选择一个或多个漏水传感器、设备、区域（area）、楼层或标签。
6. 如果选择了多个目标，在 **Condition passes if** 下，选择 **Any** 或 **All**。
7. 在 **For at least** 下，你可以设置传感器必须保持干燥多长时间条件才通过。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个水汽传感器时，控制结果的组合方式。选择 **Any** 表示只要至少一个目标传感器干燥即通过，或选择 **All** 表示只有所有传感器都干燥才通过。
For at least:
  description: 传感器必须保持干燥多长时间条件才通过。默认值为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `moisture.is_not_detected`。一个基本示例如下：

{% example %}
condition: |
  condition: moisture.is_not_detected
  target:
    entity_id: binary_sensor.dishwasher_leak
{% endexample %}

当洗碗机旁边的漏水传感器当前处于干燥状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个水汽传感器时，控制结果的组合方式：

    - `any`（默认）：只要至少一个目标传感器干燥即通过。
    - `all`：只有所有目标传感器都干燥才通过。
  required: false
  type: string
  default: any
for:
  description: 传感器必须保持干燥多长时间条件才通过。接受 `HH:MM:SS` 格式的时间字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="moisture detector" example="binary_sensor.kitchen_leak" %}

{% include conditions/behavior.md %}

## 了解更多

- 此条件适用于具有 **moisture** 设备类别的二进制传感器，例如水浸传感器。
{% include conditions/unavailable_targets.md entities="sensors" %}
- 要检查相反的状态，请使用[检测到水汽](/home-assistant/conditions/moisture.is_detected/)。
- 对于基于百分比的水汽读数（例如土壤湿度探头），请改用[水汽等级](/home-assistant/conditions/moisture.is_value/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在没有漏水时启动洗碗机

当每天 22:00 的洗碗机启动时间到达时，只有当旁边的漏水传感器已保持干燥至少 10 分钟时才启动洗碗机。

- **触发器**：时间：22:00
- **条件**：未检测到水汽
  - **目标**：洗碗机漏水传感器
  - **For at least**：00:10:00
- **动作**：打开开关
  - **目标**：洗碗机智能插头

{% details "YAML example for a safe dishwasher start" %}

{% example %}
automation: |
  alias: "Start dishwasher only if dry"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: moisture.is_not_detected
      target:
        entity_id: binary_sensor.dishwasher_leak
      options:
        for: "00:10:00"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.dishwasher
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
