---
title: "启动计时器"
action: timer.start
domain: timer
description: "启动一个计时器，或以新的时长重新启动它。"
related_actions:
  - timer.pause
  - timer.cancel
  - timer.finish
  - timer.change
---

使用此动作来启动一个计时器，或以新的时长重新启动它。如果您不提供时长，计时器将以其配置的值重新启动，或者已暂停的计时器将以剩余时间继续。这是您用来开始倒计时的动作，例如启动烹饪计时器，或恢复之前暂停的计时器。

{% include actions/ui_header.md %}

要从自动化或脚本中启动计时器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要启动的计时器。
6. 在该目标显示的动作中，在 **Timer** 下，选择 **Start timer**。
7. 可选地，设置一个 **Duration**，即计时器在结束前应倒计时的时长。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Duration:
  description: 计时器在结束前倒计时的时长，以秒数或 `HH:MM:SS` 格式表示。如果省略，计时器将使用其配置的时长，或已暂停计时器的剩余时间。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `timer.start`。一个基本示例如下：

{% example %}
action: |
  action: timer.start
  target:
    entity_id: timer.laundry
  data:
    duration: "00:05:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
duration:
  description: 计时器在结束前倒计时的时长，以秒数或 `HH:MM:SS` 格式表示。如果省略，计时器将使用其配置的时长，或已暂停计时器的剩余时间。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="timer" %}

## 值得了解

- 要恢复已暂停的计时器，请不带时长再次启动它。它将以剩余时间继续。
- 当您以新的时长启动一个正在运行的计时器时，该时长将一直生效，直到计时器结束或被取消，之后它会重置为其配置的值。

{% include actions/stuck.md %}

{% include actions/related.md %}
