---
title: "将媒体播放器移出分组"
action: media_player.unjoin
domain: media_player
description: "将媒体播放器从分组中移除。"
related_actions:
  - media_player.join
---

使用此操作可以将媒体播放器从播放器分组中移除。此操作仅适用于支持播放器分组的平台。

{% include actions/ui_header.md %}

要在自动化或脚本中将媒体播放器移出分组：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要从其分组中移除的媒体播放器。
6. 在该目标显示的动作中，选择 **将媒体播放器移出分组**。
7. 选择 **保存**。

### 界面中的选项

除目标外，此操作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `media_player.unjoin`。基本示例如下：

{% example %}
action: |
  action: media_player.unjoin
  target:
    entity_id: media_player.kitchen
{% endexample %}

这会将 `media_player.kitchen` 从其所在的任何分组中移除。

### YAML 中的选项

除目标外，此操作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此操作仅适用于支持播放器分组的多房间音频系统。要将播放器组合在一起，请使用[组合媒体播放器](/home-assistant/actions/media_player.join/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：晚餐时将厨房音箱移出分组

在设定的时间将媒体播放器移出分组，例如在厨房播放不同的音频。

- **触发器**：时间：18:00
- **动作**：将媒体播放器移出分组
  - **目标**：厨房音箱

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Remove the kitchen speaker from the group at dinner"
    triggers:
      - trigger: time
        at: "18:00:00"
    actions:
      - action: media_player.unjoin
        target:
          entity_id: media_player.kitchen
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
