---
title: "切换卷帘倾斜"
action: cover.toggle_cover_tilt
domain: cover
description: "切换卷帘倾斜的打开或关闭状态。"
related_actions:
  - cover.open_cover_tilt
  - cover.close_cover_tilt
  - cover.stop_cover_tilt
  - cover.set_cover_tilt_position
---

使用此动作切换卷帘倾斜：如果倾斜处于关闭状态则将其打开，如果处于打开状态则将其关闭。

{% include actions/ui_header.md %}

要在自动化或脚本中切换卷帘倾斜：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要倾斜的卷帘。
6. 在该目标显示的动作中，选择 **切换卷帘倾斜**。
7. 选择 **保存**。

### 用户界面中的选项

除目标外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `cover.toggle_cover_tilt`。一个基本示例如下：

{% example %}
action: |
  action: cover.toggle_cover_tilt
  target:
    entity_id: cover.living_room_blind
{% endexample %}

这会在打开和关闭之间切换 `cover.living_room_blind` 的倾斜状态。

### YAML 中的选项

除目标外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持倾斜的卷帘实体（entity）。
- 有些卷帘有两个关闭的倾斜位置：0 和 100。此动作可以从其中任一位置打开叶片。详情请参阅[倾斜位置](/home-assistant/integrations/cover/#tilt-positions)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过按钮切换卷帘倾斜

每次按下按钮时切换卷帘倾斜。

- **触发器**：状态改变
  - **实体**：切换百叶倾斜辅助元素
- **动作**：切换卷帘倾斜
  - **目标**：客厅百叶

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Toggle the living room blind tilt with a button"
    triggers:
      - trigger: state
        entity_id: input_button.toggle_blind_tilt
    actions:
      - action: cover.toggle_cover_tilt
        target:
          entity_id: cover.living_room_blind
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
