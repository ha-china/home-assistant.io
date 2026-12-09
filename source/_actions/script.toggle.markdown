---
title: "切换脚本"
action: script.toggle
domain: script
description: "如果脚本未在运行则启动它，否则停止它。"
related_actions:
  - script.turn_on
  - script.turn_off
---

使用此动作在脚本的运行和停止状态之间切换。如果脚本未在运行，则启动它。如果正在运行，则停止它。

与[打开脚本](/home-assistant/actions/script.turn_on/)一样，此动作不会等待脚本运行完成。

它最适合那些会一直运行直到被某些东西停止的脚本，例如循环切换彩虹颜色的脚本。这样的脚本不会自行结束，因此一次切换既能启动效果，也能结束它。

{% include actions/ui_header.md %}

要从自动化或脚本中切换脚本：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。它们在被其他东西调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择您想要切换的脚本。
6. 在该目标显示的动作中，在**脚本**下，选择**切换脚本**。
7. 选择**保存**。

### UI 中的选项

除目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `script.toggle`。一个基本示例如下：

{% example %}
action: |
  action: script.toggle
  target:
    entity_id: script.rainbow_lights
{% endexample %}

如果 `script.rainbow_lights` 未在运行，这将启动它；如果正在运行，则停止它。由于该脚本会一直循环切换颜色直到被某些东西停止，因此同一个动作可以开启和关闭该效果。

### YAML 中的选项

除目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 良好实践

- 此动作非常适合那些会重复运行直到您停止它们的脚本，一个控件即可启动和结束效果。
- 短脚本会在您能够切换关闭之前自行完成，因此切换它的行为与[打开脚本](/home-assistant/actions/script.turn_on/)相同。
- 如果您需要特定的结果，请改用[打开脚本](/home-assistant/actions/script.turn_on/)或[关闭脚本](/home-assistant/actions/script.turn_off/)。
- 与[打开脚本](/home-assistant/actions/script.turn_on/)不同，此动作无法向脚本传递变量。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：使用一个按钮启动和停止彩虹灯

让一个按钮启动彩虹效果，并在下一次按下时结束它。脚本会自行持续循环切换颜色，因此无需其他东西来关闭它。

- **触发器**：接收到事件
  - **目标**：客厅按钮
  - **事件类型**：单击
- **动作**：脚本：切换脚本
  - **目标**：彩虹灯

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Toggle the rainbow lights with the living room button"
    triggers:
      - trigger: event.received
        target:
          entity_id: event.living_room_button
        options:
          event_type:
            - single_press
    actions:
      - action: script.toggle
        target:
          entity_id: script.rainbow_lights
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
