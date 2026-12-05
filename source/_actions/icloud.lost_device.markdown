---
title: "丢失设备"
action: icloud.lost_device
domain: icloud
description: "将 Apple 设备置于丢失模式。"
related_actions:
  - icloud.play_sound
  - icloud.display_message
  - icloud.update
---

**Apple iCloud: 丢失设备** 动作会将兼容的 Apple 设备置于丢失模式。该设备会显示一条消息和一个电话号码，以便拾到设备的人能够联系到您。

当设备丢失时，若您希望将其锁定并显示联系方式，此动作非常有用。

{% include actions/ui_header.md %}

要从自动化或脚本中将设备置于丢失模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Apple iCloud: 丢失设备**。
6. 输入 **账户**、**设备名称**、要拨打的 **号码** 以及要显示的 **消息**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
账户:
  description: 设备所属的 Apple 账户用户名（电子邮件）。
  required: true
设备名称:
  description: 要设置为丢失的 Apple 设备名称，与“查找”中显示的名称一致。
  required: true
号码:
  description: 从丢失设备拨打的电话号码。请包含国家/地区代码。例如，+33450020100。
  required: true
消息:
  description: 在丢失设备上显示的消息。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `icloud.lost_device`。一个基本示例如下：

{% example %}
action: |
  action: icloud.lost_device
  data:
    account: "steve@apple.com"
    device_name: "Bob's iPhone"
    number: "+33450020100"
    message: "Please call me to return this phone."
{% endexample %}

这会将设备置于丢失模式，并显示给定的消息和电话号码。

### YAML 中的选项

{% options_yaml %}
account:
  description: >
    设备所属的 Apple 账户用户名（电子邮件）。
  required: true
  type: string
device_name:
  description: >
    要设置为丢失的 Apple 设备名称，与“查找”中显示的名称一致。
  required: true
  type: string
number:
  description: >
    从丢失设备拨打的电话号码。请包含国家/地区代码。例如，+33450020100。
  required: true
  type: string
message:
  description: >
    在丢失设备上显示的消息。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：平板电脑离开家时将其设为丢失

当设备已有一段时间不在家时，将其置于丢失模式并显示您的联系信息。

- **触发器**：状态改变
  - **实体**：家庭 iPad 设备跟踪器
  - **到**：离家
  - **持续至少**：`01:00:00`
- **动作**：Apple iCloud: 丢失设备

{% details "将设备设为丢失的 YAML 示例" %}

{% example %}
automation: |
  alias: "Mark tablet as lost"
  triggers:
    - trigger: state
      entity_id: device_tracker.family_ipad
      to: "not_home"
      for:
        hours: 1
  actions:
    - action: icloud.lost_device
      data:
        account: "steve@apple.com"
        device_name: "Family iPad"
        number: "+33450020100"
        message: "Please call me to return this iPad."
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
