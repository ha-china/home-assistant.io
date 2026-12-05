---
title: "清除定时器"
action: sonos.clear_sleep_timer
domain: sonos
description: "清除 Sonos 扬声器上的睡眠定时器。"
related_actions:
  - sonos.set_sleep_timer
---

使用此动作清除 Sonos 扬声器上已设置的睡眠定时器（如果已设置）。这会取消即将进行的淡出，使扬声器继续播放。

{% include actions/ui_header.md %}

要从自动化或脚本中清除 Sonos 睡眠定时器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要清除定时器的 Sonos 扬声器。
6. 在该目标显示的动作中，在 **Sonos** 下，选择 **Clear timer**。
7. 选择 **Save**。

### 界面中的选项

此动作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `sonos.clear_sleep_timer`。一个基本示例如下：

{% example %}
action: |
  action: sonos.clear_sleep_timer
  target:
    entity_id: media_player.bedroom
{% endexample %}

{% include actions/targets.md domain="media_player" %}

## 注意事项

- 为一个组清除定时器时，请以主扬声器（coordinator speaker）为目标。

{% include actions/stuck.md %}

{% include actions/related.md %}
