---
title: 添加门铃文本
action: unifiprotect.add_doorbell_text
domain: unifiprotect
description: "添加一条可显示在 UniFi Protect 门铃上的自定义消息。"
related_actions:
  - unifiprotect.remove_doorbell_text
---

通过此动作，您可以向 UniFi Protect 门铃的可用文本列表中添加自定义消息。添加后，您可以在门铃上选择该消息，访客便能在屏幕上看到它。

消息长度必须少于 30 个字符。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **UniFi Protect: 添加门铃文本**。
6. 从您要更改的 UniFi Protect 实例中选择一个设备。
7. 在**自定义消息**字段中，输入要添加的文本。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
UniFi Protect NVR:
  description: 来自您要更改的 UniFi Protect 实例的任意设备。当您有多个 Protect 实例时，此项很重要。
自定义消息:
  description: 要添加的自定义消息。长度必须少于 30 个字符。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `unifiprotect.add_doorbell_text`。一个基本示例如下：

{% example %}
action: |
  action: unifiprotect.add_doorbell_text
  data:
    device_id: 1234567890abcdef1234567890abcdef
    message: "Come in"
{% endexample %}

这会将消息 "Come in" 添加到该 UniFi Protect 实例的门铃文本选项中。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 来自您要更改的 UniFi Protect 实例的任意设备的 ID。
  required: true
  type: string
message:
  description: 要添加的自定义消息。长度必须少于 30 个字符。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 该消息会被添加到可用文本列表中。您仍需单独选择在门铃上显示哪条消息。
- 由于此动作作用于整个 UniFi Protect 实例，您只需从该实例中选择任意一个设备即可。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：上班出门时显示欢迎消息

在早上添加一条友好的门铃消息，以便您外出时快递员能看到它。

- **触发器**：时间
  - **时间**：`08:00`
- **动作**：UniFi Protect: 添加门铃文本

{% details "按计划添加门铃消息的 YAML 示例" %}

{% example %}
automation: |
  alias: "Add a morning doorbell message"
  triggers:
    - trigger: time
      at: "08:00:00"
  actions:
    - action: unifiprotect.add_doorbell_text
      data:
        device_id: 1234567890abcdef1234567890abcdef
        message: "Leave parcels next door"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
