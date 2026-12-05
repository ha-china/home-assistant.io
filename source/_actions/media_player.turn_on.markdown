---
title: "打开媒体播放器"
action: media_player.turn_on
domain: media_player
description: "打开媒体播放器。"
related_actions:
  - media_player.turn_off
  - media_player.toggle
  - media_player.media_play
---

使用此动作打开媒体播放器，例如电视、音箱或功放。

{% include actions/ui_header.md %}

要从自动化或脚本中打开媒体播放器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要打开的媒体播放器。
6. 在该目标显示的动作中，选择 **打开媒体播放器**。
7. 选择 **保存**。

### 用户界面中的选项

除目标外，此动作没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.turn_on`。基本示例如下：

{% example %}
action: |
  action: media_player.turn_on
  target:
    entity_id: media_player.living_room
{% endexample %}

这将打开 `media_player.living_room`。

### YAML 中的选项

除目标外，此动作没有其他 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持被打开的媒体播放器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：到家时打开电视

当您到家时打开媒体播放器，例如打开您的电视。

- **触发器**：状态改变
  - **实体**：Home owner person
  - **到**：Home
- **动作**：打开媒体播放器
  - **目标**：客厅电视

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Turn on the TV when you get home"
    triggers:
      - trigger: state
        entity_id: person.home_owner
        to: home
    actions:
      - action: media_player.turn_on
        target:
          entity_id: media_player.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
