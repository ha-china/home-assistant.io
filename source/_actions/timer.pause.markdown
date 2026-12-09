---
title: "暂停计时器"
action: timer.pause
domain: timer
description: "暂停正在运行的计时器，并保留剩余时间。"
related_actions:
  - timer.start
  - timer.cancel
  - timer.finish
  - timer.change
---

使用此动作暂停正在运行的计时器。剩余时间会被保留，以便稍后继续。当您需要短暂中断倒计时时，这非常方便，例如在两组训练之间暂停锻炼计时器。

{% include actions/ui_header.md %}

要从自动化或脚本中暂停计时器：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要暂停的计时器。
6. 在该目标显示的动作中，在 **Timer** 下，选择 **Pause timer**。
7. 选择 **Save**。

### 用户界面中的选项

此动作没有选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `timer.pause`。一个基本示例如下：

{% example %}
action: |
  action: timer.pause
  target:
    entity_id: timer.laundry
{% endexample %}

{% include actions/targets.md domain="timer" %}

## 须知

- 要继续已暂停的计时器，请使用不带时长的[启动计时器（Start timer）](/home-assistant/actions/timer.start/)动作。它将从剩余的时间继续。

{% include actions/stuck.md %}

{% include actions/related.md %}
