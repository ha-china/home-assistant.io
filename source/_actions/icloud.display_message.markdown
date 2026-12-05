---
title: "显示消息"
action: icloud.display_message
domain: icloud
description: "在 Apple 设备上显示一条消息。"
related_actions:
  - icloud.play_sound
  - icloud.lost_device
  - icloud.update
---

**Apple iCloud：显示消息** 动作会在你的某台 Apple 设备上显示一条消息。它还可以同时播放声音。

这对于向设备发送一条留言很有用，例如在丢失的设备上留下说明，或提醒持有该设备的人。

{% include actions/ui_header.md %}

要从自动化或脚本中显示消息：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Apple iCloud：显示消息**。
6. 输入 **账户**、**设备名称** 以及要显示的 **消息**。可选地，启用 **声音**。
7. 选择 **保存**。

此动作不支持目标。在界面中，系统不会提示你选择区域、设备、实体或标签。

### 界面中的选项

{% options_ui %}
Account:
  description: 该设备所属的 Apple 账户用户名（电子邮件）。
  required: true
Device name:
  description: 要显示消息的 Apple 设备名称，与“查找”中显示的一致。
  required: true
Message:
  description: 要显示的消息内容。
  required: true
Sound:
  description: 显示消息时播放声音。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `icloud.display_message`。一个基本示例如下：

{% example %}
action: |
  action: icloud.display_message
  data:
    account: "steve@apple.com"
    device_name: "Bob's iPhone"
    message: "Time to head home!"
    sound: true
{% endexample %}

这会在设备上显示消息并播放声音。

### YAML 中的选项

{% options_yaml %}
account:
  description: >
    该设备所属的 Apple 账户用户名（电子邮件）。
  required: true
  type: string
device_name:
  description: >
    要显示消息的 Apple 设备名称，与“查找”中显示的
    一致。
  required: true
  type: string
message:
  description: >
    要显示的消息内容。
  required: true
  type: string
sound:
  description: >
    显示消息时播放声音。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：提醒家庭成员回家吃晚饭

当晚饭时间到来时，在某位家庭成员的手机上显示一条消息。

- **触发器**：时间
  - **时间**：`18:00`
- **动作**：Apple iCloud：显示消息

{% details "显示晚饭提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Dinner reminder"
  triggers:
    - trigger: time
      at: "18:00:00"
  actions:
    - action: icloud.display_message
      data:
        account: "steve@apple.com"
        device_name: "Bob's iPhone"
        message: "Dinner is ready!"
        sound: true
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
