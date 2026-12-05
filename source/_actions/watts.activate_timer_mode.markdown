---
title: "激活定时器模式"
action: watts.activate_timer_mode
domain: watts
description: "将温控器设置为定时器模式，并指定目标温度和持续时间。"
---

**Watts Vision +: 激活定时器模式**动作将 Watts Vision + 温控器设置为**定时器（Timer）**模式，并指定目标温度和持续时间。定时器到期后，温控器会恢复到之前的模式。

当您想要临时提升温度时可以使用它，例如在淋浴前预热浴室。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Watts Vision +: 激活定时器模式**。
6. 选择您要控制的气候实体。
7. 设置**温度**和**持续时间**。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Temperature:
  description: 定时器激活期间保持的目标温度。
Duration:
  description: 定时器的持续时间，单位为分钟（1–1440）。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `watts.activate_timer_mode`。一个基本示例如下：

{% example %}
action: |
  action: watts.activate_timer_mode
  target:
    entity_id: climate.living_room_thermostat
  data:
    temperature: 21.5
    duration: 90
{% endexample %}

这会将客厅温控器设置为 21.5°C 并持续 90 分钟，然后恢复到之前的模式。

### YAML 中的选项

{% options_yaml %}
temperature:
  description: >
    定时器激活期间保持的目标温度。
  required: true
  type: float
duration:
  description: >
    定时器的持续时间，单位为分钟。接受 1 到 1440 之间的值。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Watts Vision thermostat" example="climate.living_room_thermostat" %}

## 了解更多

- 定时器到期后，温控器会自动恢复到之前的模式。
- 最大持续时间为 1440 分钟（24 小时）。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：早晨淋浴前预热浴室

每个工作日早晨，将浴室温控器提升到舒适温度并持续 30 分钟。

- **触发器**：时间：工作日 06:30
- **动作**：Watts Vision +: 激活定时器模式
   - **目标**：浴室温控器
   - **温度**：23
   - **持续时间**：30

{% details "早晨浴室预热的 YAML 示例" %}

{% example %}
automation: |
  alias: "Morning bathroom warm-up"
  triggers:
    - trigger: time
      at: "06:30:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: watts.activate_timer_mode
      target:
        entity_id: climate.bathroom_thermostat
      data:
        temperature: 23
        duration: 30
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
