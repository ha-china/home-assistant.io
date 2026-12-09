---
title: "切换风扇"
action: fan.toggle
domain: fan
description: "切换风扇的开启或关闭状态。"
related_actions:
  - fan.turn_on
  - fan.turn_off
---

当你希望用一个控件在开启和关闭之间切换风扇时，**切换风扇**动作非常有用。当当前状态可能变化，而你希望用一个动作同时处理两种方向时，可以使用它。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你在创建自动化，请在 **当** 部分添加一个触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要控制的风扇。你也可以选择一个区域、楼层、设备或标签。
6. 在该目标显示的动作中，选择 **切换风扇**。
7. 选择 **保存**。

### 用户界面中的选项

除目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `fan.toggle`。一个基本示例如下：

{% example %}
action: |
  action: fan.toggle
  target:
    entity_id: fan.guest_room
{% endexample %}

这会将 `fan.guest_room` 从关闭切换为开启，或从开启切换为关闭。

### YAML 中的选项

除目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 小贴士

- 即使不支持其他风扇功能，`fan.toggle` 也可以与风扇实体（entity）配合使用。
- 由于它会切换当前状态，因此最适合你无需提前知道风扇是开还是关的情况。
- 如果你需要特定的结果，请使用[打开风扇](/home-assistant/actions/fan.turn_on/)或[关闭风扇](/home-assistant/actions/fan.turn_off/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在就寝时间切换客房风扇

如果风扇在夜间通常是关闭的，但有时已经在运行，切换动作可以让一个自动化同时处理这两种情况。

- **触发器**：时间：22:15
- **动作**：切换风扇
  - **目标**：客房风扇

{% details "就寝时间切换的 YAML 示例" %}

{% example %}
automation: |
  alias: "Toggle guest room fan at bedtime"
  triggers:
    - trigger: time
      at: "22:15:00"
  actions:
    - action: fan.toggle
      target:
        entity_id: fan.guest_room
{% endexample %}

{% enddetails %}

### 自动化：当露台灯打开时切换露台风扇

如果你在傍晚使用露台，露台风扇可以通过一个动作跟随露台灯。

- **触发器**：状态改变：露台灯变为开启
- **动作**：切换风扇
  - **目标**：露台风扇

{% details "露台风扇切换的 YAML 示例" %}

{% example %}
automation: |
  alias: "Toggle patio fan with deck light"
  triggers:
    - trigger: state
      entity_id: light.deck
      to: "on"
  actions:
    - action: fan.toggle
      target:
        entity_id: fan.patio
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
