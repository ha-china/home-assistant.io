---
title: "关闭自动化"
action: automation.turn_off
domain: automation
description: "禁用一个自动化。"
related_actions:
  - automation.turn_on
  - automation.toggle
---

使用此动作来禁用一个自动化。当它处于关闭状态时，该自动化不再监听其 {% term triggers %}，也不会运行。

默认情况下，该自动化当前正在运行的任何动作也会被停止。你可以通过关闭**停止动作**来让它们继续运行。

{% include actions/ui_header.md %}

要从自动化或脚本中禁用一个自动化：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果你正在设置一个新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他东西调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择你想要控制的对象。在**按目标**下（参见[目标](#targets)），选择你想要禁用的自动化。
6. 在该目标显示的动作中，选择**关闭自动化**。
7. _可选_：如果你希望已经在运行的动作执行完毕，请关闭**停止动作**。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Stop actions:
  description: 当前正在运行的动作是否被停止。默认开启。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `automation.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: automation.turn_off
  target:
    entity_id: automation.away_lighting
{% endexample %}

这会禁用 `automation.away_lighting` 自动化，并停止它正在运行的任何内容。

要让正在运行的动作执行完毕，请将 `stop_actions` 设置为 `false`：

{% example %}
action: |
  action: automation.turn_off
  target:
    entity_id: automation.away_lighting
  data:
    stop_actions: false
{% endexample %}

### YAML 中的选项

{% options_yaml %}
stop_actions:
  description: 当前正在运行的动作是否被停止。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/targets.md %}

## 值得了解

- 已禁用的自动化仍会显示在你的自动化列表中，其设置也会保留。它只是不会运行。
- 停止正在运行的动作并不会撤销该自动化已经完成的事情。
- 如果只想暂时禁用一个自动化，可以在另一个自动化中将此动作与[打开自动化](/home-assistant/actions/automation.turn_on/)配合使用。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：看电影时暂停感应灯

禁用感应照明自动化，让灯光在观影期间保持原样。

- **触发器**：媒体播放器开始播放
  - **目标**：客厅
- **动作**：自动化：关闭自动化
  - **目标**：感应灯

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Pause the motion lights during a movie"
    triggers:
      - trigger: media_player.started_playing
        target:
          entity_id: media_player.living_room
    actions:
      - action: automation.turn_off
        target:
          entity_id: automation.motion_lights
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
