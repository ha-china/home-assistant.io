---
title: "渐开"
action: snooz.transition_on
domain: snooz
description: "在设定的时长内逐渐改变 Snooz 设备的音量。"
related_actions:
  - snooz.transition_off
---

使用此动作可以让 Snooz 白噪音机在一段时间内逐渐达到目标音量，而不是瞬间跳到该音量。如果设备处于关闭状态，渐变将从最低音量开始。这是一种让声音柔和淡入的方式，例如在准备入睡时使用。

{% include actions/ui_header.md %}

要通过自动化或脚本将 Snooz 设备渐开：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的区域、楼层、设备、标签或实体。
6. 在该目标显示的动作中，在 **Snooz** 下，选择 **渐开**。
7. 可选：设置 **目标音量** 和 **渐变时长**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Target volume:
  description: "要渐变到的音量级别，范围为 1 到 100 百分比。如果留空，则使用设备上已设置的音量。"
Transition duration:
  description: "达到目标音量所需的时间，范围为 1 到 300 秒。默认为 20 秒。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `snooz.transition_on`。一个基本示例如下：

{% example %}
action: |
  action: snooz.transition_on
  target:
    entity_id: fan.snooz_bedroom
  data:
    volume: 33
    duration: 120
{% endexample %}

这会让 `fan.snooz_bedroom` 在两分钟内逐渐升至 33% 的音量。

### YAML 中的选项

{% options_yaml %}
volume:
  description: "要渐变到的音量级别，范围为 1 到 100 百分比。如果未指定，则使用设备上已设置的音量。"
  required: false
  type: integer
duration:
  description: "达到目标音量所需的时间，范围为 1 到 300 秒。"
  required: false
  type: integer
  default: 20
{% endoptions_yaml %}

{% include actions/targets.md domain="fan" %}

## 了解更多

- 如果渐变开始时设备处于关闭状态，它将从最低音量开始并升至目标音量。
- 音量映射到 Snooz 实体的风扇速度百分比。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：就寝时淡入噪音

使用此自动化在就寝时将白噪音缓慢提升到舒适的音量。

- **触发器**：时间：22:00
- **动作**：Snooz：渐开
  - **目标**：卧室 Snooz
  - **目标音量**：`33`%
  - **渐变时长**：`120` 秒

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Fade the bedroom Snooz in at bedtime"
    triggers:
      - trigger: time
        at: "22:00:00"
    actions:
      - action: snooz.transition_on
        target:
          entity_id: fan.snooz_bedroom
        data:
          volume: 33
          duration: 120
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
