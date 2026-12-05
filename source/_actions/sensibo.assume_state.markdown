---
title: "假定状态"
action: sensibo.assume_state
domain: sensibo
description: "告诉 Sensibo 暖通空调（HVAC）设备当前是开启还是关闭状态，而不会向其发送命令。"
related_actions:
  - sensibo.full_state
---

暖通空调（HVAC）设备通常还会通过物理遥控器或其他方式控制，这可能导致 Sensibo 与设备状态不同步。使用此动作告诉 Sensibo 该 HVAC 设备当前是开启还是关闭，而不会向实际设备发送控制命令。

{% include actions/ui_header.md %}

要从自动化或脚本中假定状态：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择 Sensibo 空调设备。
6. 在该目标显示的动作中，在 **Sensibo** 下，选择 **Assume state**。
7. 选择设备是 **on** 还是 **off**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
State:
  description: HVAC 设备是开启还是关闭。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `sensibo.assume_state`。一个基本示例如下：

{% example %}
action: |
  action: sensibo.assume_state
  target:
    entity_id: climate.living_room
  data:
    state: "on"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
state:
  description: HVAC 设备是开启还是关闭。可选择 on 或 off。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## 需要了解

- 此动作仅更新 Sensibo 所认为的设备状态，并不会开启或关闭 HVAC 设备。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
