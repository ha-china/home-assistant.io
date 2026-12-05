---
title: "关闭媒体播放器"
action: media_player.turn_off
domain: media_player
description: "关闭媒体播放器。"
related_actions:
  - media_player.turn_on
  - media_player.toggle
  - media_player.media_stop
---

使用此动作关闭媒体播放器，例如电视、扬声器或接收器。

{% include actions/ui_header.md %}

要从自动化或脚本中关闭媒体播放器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要关闭的媒体播放器。
6. 从该目标显示的动作中，选择 **Turn off media player**。
7. 选择 **Save**。

### 界面中的选项

此动作除了目标之外没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: media_player.turn_off
  target:
    entity_id: media_player.living_room
{% endexample %}

这将关闭 `media_player.living_room`。

### YAML 中的选项

此动作除了目标之外没有其他 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅支持可被关闭的媒体播放器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：所有人离开时关闭电视

当家中无人时关闭媒体播放器，例如确保电视不会一直开着。

- **触发器**：状态已更改
  - **实体**：Home 地理位置区域
  - **To**：0
- **动作**：Turn off media player
  - **目标**：客厅电视

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Turn off the TV when everyone leaves"
    triggers:
      - trigger: state
        entity_id: zone.home
        to: "0"
    actions:
      - action: media_player.turn_off
        target:
          entity_id: media_player.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
