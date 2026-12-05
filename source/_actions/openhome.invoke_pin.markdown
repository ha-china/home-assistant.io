---
title: "播放固定内容"
action: openhome.invoke_pin
domain: openhome
description: "开始播放 Linn 或 OpenHome 设备上固定的内容。"
---

使用此动作在 Linn 或 OpenHome 设备上开始播放固定内容（pin）。固定内容是您保存在设备上的预设，例如电台或播放列表，因此这是从自动化或脚本快速启动您喜爱内容的方法。

{% include actions/ui_header.md %}

要从自动化或脚本播放固定内容：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要在其上播放固定内容的设备。
6. 在该目标显示的动作中，在 **Linn / OpenHome** 下，选择 **播放固定内容**。
7. 设置您要播放的内容的 **固定内容 ID**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Pin ID:
  description: 要播放的固定内容的 ID。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `openhome.invoke_pin`。一个基本示例如下：

{% example %}
action: |
  action: openhome.invoke_pin
  target:
    entity_id: media_player.linn_bedroom
  data:
    pin: 1
{% endexample %}

这将在卧室的 Linn 设备上开始播放固定内容 1。

### YAML 中的选项

{% options_yaml %}
pin:
  description: >
    要播放的固定内容的 ID，介于 0 到 1000 之间。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 须知

- 固定内容是存储在设备本身上的预设。请在 Linn 或 OpenHome 应用中设置它们，然后在此处通过其 ID 引用。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：按下按钮时播放晨间电台固定内容

当您按下物理按钮时，在厨房设备上启动您喜爱的电台固定内容，轻松开启早晨。

- **触发器**：状态改变
  - **实体**：厨房按钮传感器
  - **到**：On
- **动作**：Linn / OpenHome：播放固定内容
  - **目标**：Linn 厨房媒体播放器
  - **固定内容 ID**：`1`

{% details "晨间电台固定内容的 YAML 示例" %}

{% example %}
automation: |
  alias: "Play morning radio pin"
  triggers:
    - trigger: state
      entity_id: binary_sensor.kitchen_button
      to: "on"
  actions:
    - action: openhome.invoke_pin
      target:
        entity_id: media_player.linn_kitchen
      data:
        pin: 1
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
