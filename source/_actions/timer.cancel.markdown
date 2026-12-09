---
title: "取消计时器"
action: timer.cancel
domain: timer
description: "取消正在运行或已暂停的计时器，且不触发完成事件。"
related_actions:
  - timer.start
  - timer.pause
  - timer.finish
  - timer.change
---

使用此动作取消正在运行或已暂停的计时器。计时器会重置为其上次的初始值，并且不会触发计时器完成事件。当你想停止倒计时、但不触发计时器原本要启动的内容时，这个动作非常实用。

{% include actions/ui_header.md %}

要从自动化或脚本中取消计时器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择你要取消的计时器。
6. 在该目标显示的动作中，在 **Timer** 下，选择 **Cancel timer**。
7. 选择 **Save**。

### 界面中的选项

此动作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `timer.cancel`。一个基本示例如下：

{% example %}
action: |
  action: timer.cancel
  target:
    entity_id: timer.laundry
{% endexample %}

{% include actions/targets.md domain="timer" %}

## 注意事项

- 取消操作不会触发 `timer.finished` 事件。若要提前结束计时器并触发该事件，请改用 [Finish timer](/home-assistant/actions/timer.finish/) 动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
