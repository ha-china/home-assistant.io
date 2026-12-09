---
title: "完成计时器"
action: timer.finish
domain: timer
description: "提前结束正在运行或已暂停的计时器。"
related_actions:
  - timer.start
  - timer.pause
  - timer.cancel
  - timer.change
---

使用此操作可以提前结束正在运行或已暂停的计时器。计时器会立即结束并触发其完成事件，就像倒计时归零时一样。当您想立即触发计时器的结果时，例如跳过倒计时的剩余部分，这会非常方便。

{% include actions/ui_header.md %}

要从自动化或脚本中完成计时器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要完成的计时器。
6. 在该目标显示的动作中，在 **Timer** 下，选择 **Finish timer**。
7. 选择 **Save**。

### 界面中的选项

此操作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `timer.finish`。一个基本示例如下：

{% example %}
action: |
  action: timer.finish
  target:
    entity_id: timer.laundry
{% endexample %}

{% include actions/targets.md domain="timer" %}

## 了解更多

- 完成操作会触发 `timer.finished` 事件。若要在不触发该事件的情况下停止计时器，请改用[取消计时器（Cancel timer）](/home-assistant/actions/timer.cancel/)操作。

{% include actions/stuck.md %}

{% include actions/related.md %}
