---
title: 移除门铃文本
action: unifiprotect.remove_doorbell_text
domain: unifiprotect
description: "从 UniFi Protect 门铃中移除自定义消息。"
related_actions:
  - unifiprotect.add_doorbell_text
---

通过此动作，您可以从 UniFi Protect 门铃的可用文本列表中移除自定义消息。使用它可以清理您之前添加且不再需要的消息。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **UniFi Protect: Remove doorbell text**。
6. 从您要更改的 UniFi Protect 实例中选择一个设备。
7. 在**自定义消息**字段中，输入您要移除的确切文本。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
UniFi Protect NVR:
  description: 来自您要更改的 UniFi Protect 实例的任意设备。当您有多个 Protect 实例时，这一点很重要。
自定义消息:
  description: 要移除的现有自定义消息。必须与该消息完全匹配。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `unifiprotect.remove_doorbell_text`。一个基本示例如下：

{% example %}
action: |
  action: unifiprotect.remove_doorbell_text
  data:
    device_id: 1234567890abcdef1234567890abcdef
    message: "Come in"
{% endexample %}

这将从该 UniFi Protect 实例的门铃文本选项中移除消息 "Come in"。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 来自您要更改的 UniFi Protect 实例的任意设备的 ID。
  required: true
  type: string
message:
  description: 要移除的现有自定义消息。必须与该消息完全匹配。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 您提供的消息必须与现有的门铃文本完全匹配，否则不会移除任何内容。
- 由于此动作针对整个 UniFi Protect 实例，您只需从该实例中选择任意一个设备即可。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在一天结束时移除临时消息

将此动作与[添加门铃文本](/home-assistant/actions/unifiprotect.add_doorbell_text/)配合使用，在白天显示一条消息，并在晚上将其移除。

- **触发器**：时间
  - **在时间**：`18:00`
- **动作**：UniFi Protect: Remove doorbell text

{% details "按计划移除门铃消息的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remove the morning doorbell message"
  triggers:
    - trigger: time
      at: "18:00:00"
  actions:
    - action: unifiprotect.remove_doorbell_text
      data:
        device_id: 1234567890abcdef1234567890abcdef
        message: "Leave parcels next door"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
