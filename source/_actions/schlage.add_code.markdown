---
title: "添加 PIN 码"
action: schlage.add_code
domain: schlage
description: "向 Schlage 门锁添加 PIN 码。"
related_actions:
  - schlage.delete_code
  - schlage.get_codes
---

使用此操作向 Schlage 门锁添加新的 PIN 码，例如为访客或家庭成员提供他们自己的专属码。您可以创建永久 PIN 码，也可以创建仅在特定时间段内有效的临时 PIN 码。

{% include actions/ui_header.md %}

要从自动化或脚本中添加 PIN 码：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择 Schlage 门锁。
6. 在该目标显示的动作中，在 **Schlage** 下，选择 **添加 PIN 码**。
7. 输入 **PIN 名称** 和 **PIN 码**。
8. 要创建临时 PIN 码，请输入 **开始时间** 和 **结束时间**。若要创建永久 PIN 码，请将两者都留空。
9. 选择 **保存**。

### 界面中的选项

{% options_ui %}
PIN name:
  description: PIN 码的名称。在门锁上必须唯一，不区分大小写。
PIN code:
  description: 要添加的 PIN 码。在门锁上必须唯一，且长度为 4 到 8 位数字。
Notify when PIN is used:
  description: 使用此 PIN 码时是否发送 Schlage 原生通知。默认开启。
  required: false
Start time:
  description: 此 PIN 码的生效时间。提供开始时间会使 PIN 码变为临时 PIN 码；开始时间和结束时间都必须提供。
  required: false
End time:
  description: 此 PIN 码的失效时间。必须与开始时间一起提供；两者都留空则创建永久 PIN 码。
  required: false
{% endoptions_ui %}

### 临时 PIN 码与永久 PIN 码

当您添加不带开始或结束时间的 PIN 码时，它将成为永久 PIN 码，直到您删除它之前一直有效。如果您同时提供开始时间和结束时间，该 PIN 码将成为临时 PIN 码，仅在该时间段内有效。

您必须同时提供两个时间，或者将两者都留空。如果只提供其中一个，您会收到错误：`Start and end times are required together. Provide both to create a temporary PIN, or neither for a permanent one.`

开始时间必须早于结束时间。如果开始时间等于或晚于结束时间，您会收到错误：`Start time must be before end time.`

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `schlage.add_code`。一个基本示例如下：

{% example %}
action: |
  action: schlage.add_code
  target:
    entity_id: lock.front_door
  data:
    name: Example Person
    code: "3333"
{% endexample %}

要在 YAML 中添加临时 PIN 码：

{% example %}
action: |
  action: schlage.add_code
  target:
    entity_id: lock.front_door
  data:
    name: Guest
    code: "1234"
    start_datetime: "2026-09-01T15:00:00"
    end_datetime: "2026-09-01T16:00:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
name:
  description: PIN 码的名称。在门锁上必须唯一，不区分大小写。
  required: true
  type: string
code:
  description: 要添加的 PIN 码。在门锁上必须唯一，且长度为 4 到 8 位数字。
  required: true
  type: string
notify_on_use:
  description: 使用此 PIN 码时是否发送 Schlage 原生通知。
  required: false
  type: boolean
  default: true
start_datetime:
  description: 此 PIN 码的生效时间。提供开始时间会使 PIN 码变为临时 PIN 码；开始时间和结束时间都必须提供。
  required: false
  type: datetime
end_datetime:
  description: 此 PIN 码的失效时间。必须与开始时间一起提供；两者都留空则创建永久 PIN 码。
  required: false
  type: datetime
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 须知

- 只有管理员才能运行此操作。自动化仍然可以运行它，但由非管理员用户启动的脚本则不行。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
