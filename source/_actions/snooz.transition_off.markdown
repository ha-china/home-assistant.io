---
title: "渐弱关闭"
action: snooz.transition_off
domain: snooz
description: "逐渐降低 Snooz 设备的音量，然后将其关闭。"
related_actions:
  - snooz.transition_on
---

使用此动作让 Snooz 白噪音机在一段时间内逐渐降低到最低音量，然后关闭。这是一种让声音缓缓消逝的温和方式，例如在早晨醒来后使用。

{% include actions/ui_header.md %}

要在自动化或脚本中将 Snooz 设备渐弱关闭：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的区域、楼层、设备、标签或实体。
6. 在该目标显示的动作中，在 **Snooz** 下，选择 **渐弱关闭**。
7. 可选：设置 **渐变时长**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Transition duration:
  description: "在关闭前渐弱到最低音量所需的时间，范围为 1 到 300 秒。默认值为 20 秒。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `snooz.transition_off`。一个基本示例如下：

{% example %}
action: |
  action: snooz.transition_off
  target:
    entity_id: fan.snooz_bedroom
  data:
    duration: 120
{% endexample %}

这会让 `fan.snooz_bedroom` 在两分钟内逐渐降低音量，然后将其关闭。

### YAML 中的选项

{% options_yaml %}
duration:
  description: "在关闭前渐弱到最低音量所需的时间，范围为 1 到 300 秒。"
  required: false
  type: integer
  default: 20
{% endoptions_yaml %}

{% include actions/targets.md domain="fan" %}

## 了解更多

- 一旦渐变完成且设备断电，音量会恢复到渐变开始前的值。下次打开设备时，它会回到该音量。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：早晨渐弱关闭噪音

使用此自动化在您的起床时间后让白噪音缓缓消逝。

- **触发器**：时间：07:00
- **动作**：Snooz：渐弱关闭
  - **目标**：卧室 Snooz
  - **渐变时长**：`120` 秒

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Fade the bedroom Snooz out in the morning"
    triggers:
      - trigger: time
        at: "07:00:00"
    actions:
      - action: snooz.transition_off
        target:
          entity_id: fan.snooz_bedroom
        data:
          duration: 120
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
