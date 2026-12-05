---
title: "传输"
action: roon.transfer
domain: roon
description: "将播放从一个 Roon 播放器传输到另一个。"
---

使用此操作可以将播放从一个 Roon 播放器移动到另一个。你所指定的播放器是源，而你所提供的传输 ID 是目标。

这在自动化中非常实用，例如让音乐跟随你在家里移动，将音乐传输到你走进的房间里的播放器。

{% include actions/ui_header.md %}

要通过自动化或脚本传输播放：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择你想要从中传输播放的源播放器。
6. 在该目标显示的操作中，在 **RoonLabs music player** 下，选择 **Transfer**。
7. 将 **Transfer ID** 设置为目标播放器。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Transfer ID:
  description: 要将播放传输到的目标播放器。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `roon.transfer`。一个基本示例如下：

{% example %}
action: |
  action: roon.transfer
  target:
    entity_id: media_player.living_room
  data:
    transfer_id: media_player.kitchen
{% endexample %}

这会将播放从 `media_player.living_room` 传输到 `media_player.kitchen`。

### YAML 中的选项

{% options_yaml %}
transfer_id:
  description: >
    要将播放传输到的目标播放器。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 须知

- 目标是源播放器，而传输 ID 是目标播放器。
- 两个播放器都必须是 Roon 媒体播放器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：晚上将音乐移动到厨房

在晚上，将客厅中正在播放的内容移动到厨房播放器。

- **触发器**：时间
  - **时间**：`18:00`
- **动作**：RoonLabs music player: Transfer
  - **目标**：客厅播放器
  - **传输 ID**：厨房媒体播放器

{% details "YAML example for moving music in the evening" %}

{% example %}
automation: |
  alias: "Move Roon music to the kitchen"
  triggers:
    - trigger: time
      at: "18:00:00"
  actions:
    - action: roon.transfer
      target:
        entity_id: media_player.living_room
      data:
        transfer_id: media_player.kitchen
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
