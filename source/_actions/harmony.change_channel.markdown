---
title: "切换频道"
action: harmony.change_channel
domain: harmony
description: "向 Harmony Hub 发送切换频道命令。"
related_actions:
  - harmony.sync
---

使用此操作向您的 Harmony Hub 发送切换频道命令。您需要提供想要切换到的频道号。

{% include actions/ui_header.md %}

要从自动化或脚本中切换频道：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的设备。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要控制的 Harmony 遥控器。
6. 在该目标显示的动作中，在 **Logitech Harmony Hub** 下，选择 **Change channel**。
7. 输入您想要切换到的 **Channel**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Channel:
  description: 要切换到的频道号。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `harmony.change_channel`。一个基本示例如下：

{% example %}
action: |
  action: harmony.change_channel
  target:
    entity_id: remote.tv_room
  data:
    channel: 200
{% endexample %}

这会将 `remote.tv_room` 的频道切换到 `200`。

### YAML 中的选项

{% options_yaml %}
channel:
  description: 要切换到的频道号。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="remote" %}

## 谨记

- Harmony Hub 必须正在运行一个控制您想要切换频道的设备的活动（activity），例如“观看电视”活动。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每晚切换到新闻频道

在固定时间调到您的新闻频道。

- **触发器**：时间
  - **At time**：`18:00`
- **动作**：Logitech Harmony Hub：Change channel
  - **目标**：TV room remote
  - **Channel**：`200`

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Switch to the news channel each evening"
    triggers:
      - trigger: time
        at: "18:00:00"
    actions:
      - action: harmony.change_channel
        target:
          entity_id: remote.tv_room
        data:
          channel: 200
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
