---
title: "燃气已解除"
condition: air_quality.is_gas_cleared
domain: air_quality
description: "测试一个或多个燃气传感器是否已解除警报。"
related_conditions:
  - air_quality.is_gas_detected
---

当有一个或多个燃气传感器不再检测到燃气时，**燃气已解除**条件通过。在燃气事件发生后，您需要确保空气真正安全，才能让自动化重新打开切断阀或发送解除警报通知。此条件就是这样的安全保障，防止您的自动化在其他房间仍有读数时过早采取行动。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择您要检查的内容。在**按目标**下（参见[目标](#targets)），选择燃气传感器所在的区域（例如厨房或车库）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择**燃气已解除**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制针对多个传感器时检查的行为方式。
7. 选择**保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当针对多个传感器时，控制结果的组合方式。选择**任意**表示只要至少一个目标传感器已解除即通过，或选择**全部**表示只有当所有目标传感器都已解除时才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `air_quality.is_gas_cleared`。一个基本示例如下：

{% example %}
condition: |
  condition: air_quality.is_gas_cleared
  target:
    entity_id: binary_sensor.kitchen_gas
{% endexample %}

当厨房燃气传感器不再检测到燃气时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当针对多个传感器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: true
  type: string
  default: any
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="gas detector" example="binary_sensor.kitchen_gas" %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="sensors" %}
- 要检查当前是否检测到燃气，请使用[检测到燃气](/home-assistant/conditions/air_quality.is_gas_detected/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：只有当所有传感器都解除后才静音警报

在燃气事件发生后，如果燃气仍残留于其他房间，过早按下按钮使警报静音是有风险的。此自动化在您按下静音按钮时触发，但条件要求家中_每一个_燃气传感器都显示已解除，警笛才会真正关闭。如果任何传感器仍检测到燃气，警报将继续鸣响。

- **触发器**：状态改变：静音警报按钮被按下
- **条件**：燃气已解除
  - **目标**：所有燃气传感器（厨房、地下室）
  - **条件通过条件**：全部
- **动作**：关闭警笛
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for silencing the alarm only after full all-clear" %}

{% example %}
automation: |
  alias: "Silence alarm only after full gas all-clear"
  triggers:
    - trigger: state
      entity_id: input_button.silence_alarm
  conditions:
    - condition: air_quality.is_gas_cleared
      target:
        entity_id:
          - binary_sensor.kitchen_gas
          - binary_sensor.basement_gas
      options:
        behavior: all
  actions:
    - action: siren.turn_off
      target:
        entity_id: siren.house_alarm
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Gas all-clear"
        message: >
          Every gas sensor reads clear.
          The alarm has been silenced.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
