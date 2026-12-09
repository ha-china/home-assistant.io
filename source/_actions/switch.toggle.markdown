---
title: "切换开关"
action: switch.toggle
domain: switch
description: "将开关在开和关之间切换。"
related_actions:
  - switch.turn_on
  - switch.turn_off
---

使用此操作可以在开和关之间切换开关。当你想要一个能同时处理两个方向的操作时，它非常方便，例如用一个按钮控制风扇加热器，无论它当前处于什么状态。

{% include actions/ui_header.md %}

要从自动化或脚本中切换开关：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择你想要切换的开关。你也可以选择一个区域、楼层、设备或标签。
6. 从该目标显示的操作中，选择 **Toggle switch**。
7. 选择 **Save**。

### 用户界面中的选项

除了目标之外，此操作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `switch.toggle`。一个基本示例如下：

{% example %}
action: |
  action: switch.toggle
  target:
    entity_id: switch.desk_lamp_plug
{% endexample %}

这会将 `switch.desk_lamp_plug` 从关切换为开，或从开切换为关。

### YAML 中的选项

除了目标之外，此操作没有其他附加的 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 由于此操作会切换当前状态，当你不需要预先知道开关是开还是关时，可以使用它。
- 如果你同时针对多个开关，每个开关都会被单独切换。原本处于开启状态的开关会关闭，原本处于关闭状态的开关会开启。
- 如果你需要特定的结果，请改用[打开开关](/home-assistant/actions/switch.turn_on/)或[关闭开关](/home-assistant/actions/switch.turn_off/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：使用墙壁按钮切换智能插座

让物理按钮控制智能插座，无论插座当前处于什么状态。

- **触发器**：接收到事件
  - **目标**：Office button
  - **事件类型**：Single press
- **动作**：切换开关
  - **目标**：Desk lamp plug

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Toggle the desk lamp plug with the wall button"
    triggers:
      - trigger: event.received
        target:
          entity_id: event.office_button
        options:
          event_type:
            - single_press
    actions:
      - action: switch.toggle
        target:
          entity_id: switch.desk_lamp_plug
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
