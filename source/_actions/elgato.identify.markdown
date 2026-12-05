---
title: "识别"
action: elgato.identify
domain: elgato
description: "让 Elgato Light 短暂闪烁，以便识别它或将其用作视觉通知。"
---

使用此操作可让 Elgato Light 短暂闪烁。它最初是为了让你确认正在与哪盏灯交互，但也可以很好地用作视觉通知，例如在门铃被按下时让灯闪烁。

{% include actions/ui_header.md %}

要从自动化或脚本中识别一盏灯：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们会在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你想要控制的区域、楼层、设备、标签或实体。
6. 在该目标显示的动作中，于 **Elgato Light** 下选择 **识别**。
7. 选择 **保存**。

### 界面中的选项

此操作除目标外没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此操作引用为 `elgato.identify`。一个基本示例如下：

{% example %}
action: |
  action: elgato.identify
  target:
    entity_id: light.elgato_key_light
{% endexample %}

这会让 `light.elgato_key_light` 闪烁。

### YAML 中的选项

此操作除目标外没有其他 YAML 选项。

{% include actions/targets.md domain="light" %}

## 须知

- 此操作仅适用于 Elgato Light 实体。
- 如果灯实体为 `unavailable`，则该操作无法运行，直到该实体再次可用。
- 识别操作不接受额外字段。你只需选择目标。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：门铃视觉通知

当门铃被按下时，让 Elgato Light 短暂闪烁。

- **触发器**：状态变化
  - **实体**：门铃传感器
  - **变为**：开
- **动作**：Elgato Light：识别
  - **目标**：Elgato Key Light

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Visual doorbell notification"
    triggers:
      - trigger: state
        entity_id: binary_sensor.doorbell
        to: "on"
    actions:
      - action: elgato.identify
        target:
          entity_id: light.elgato_key_light
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
