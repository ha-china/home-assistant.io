---
title: "设置定时器"
action: sonos.set_sleep_timer
domain: sonos
description: "设置一个睡眠定时器，让 Sonos 扬声器音量逐渐淡出。"
related_actions:
  - sonos.clear_sleep_timer
---

使用此动作设置一个睡眠定时器，在设定的时间后，将 Sonos 扬声器的音量逐渐降低至零并关闭。这非常适合伴着音乐入睡，而不会让音乐整夜播放。如果将时间设置为 `0`，扬声器会立即开始降低音量。

{% include actions/ui_header.md %}

要在自动化或脚本中设置 Sonos 睡眠定时器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要为其设置定时器的 Sonos 扬声器。您也可以选择区域、设备或标签。
6. 在该目标显示的动作中，在 **Sonos** 下，选择 **设置定时器**。
7. 以秒为单位设置 **睡眠时间**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Sleep time:
  description: 扬声器在开始降低音量之前等待的秒数。不能超过 7200 秒（2 小时）。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `sonos.set_sleep_timer`。一个基本示例如下：

{% example %}
action: |
  action: sonos.set_sleep_timer
  target:
    entity_id: media_player.bedroom
  data:
    sleep_time: 1800
{% endexample %}

### YAML 中的选项

{% options_yaml %}
sleep_time:
  description: 扬声器在开始降低音量之前等待的秒数。不能超过 7200 秒（2 小时）。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/stuck.md %}

{% include actions/related.md %}
