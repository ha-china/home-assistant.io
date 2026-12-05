---
title: "更改计时器"
action: timer.change
domain: timer
description: "在正在运行的计时器上增加或减少时间。"
related_actions:
  - timer.start
  - timer.pause
  - timer.cancel
  - timer.finish
---

使用此动作（action）通过增加或减少时间来更改正在运行的计时器。当您想延长或缩短已经在倒计时的计时器时，此功能非常方便，例如在不重新启动的情况下为烹饪计时器增加几分钟。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中更改计时器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要更改的计时器。
6. 在该目标显示的动作中，在 **Timer** 下，选择 **Change timer**。
7. 设置要增加或减少的 **Duration**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Duration:
  description: 要增加到正在运行的计时器或从中减去的时长，以秒数或 `HH:MM:SS` 格式表示。使用负值来减去时间。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `timer.change`。一个基本示例如下所示：

{% example %}
action: |
  action: timer.change
  target:
    entity_id: timer.laundry
  data:
    duration: "00:01:00"
{% endexample %}

要减去时间，请使用负的时长：

{% example %}
action: |
  action: timer.change
  target:
    entity_id: timer.laundry
  data:
    duration: -60
{% endexample %}

### YAML 中的选项

{% options_yaml %}
duration:
  description: 要增加到正在运行的计时器或从中减去的时长，以秒数或 `HH:MM:SS` 格式表示。使用负值来减去时间。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="timer" %}

## 须知

- 如果您将计时器延长到超过其当前时长，时长将增长以匹配新的剩余时间。当计时器完成或被取消时，它会重置为配置的时长。
- 计时器必须正在运行，此动作才能生效。

{% include actions/stuck.md %}

{% include actions/related.md %}
