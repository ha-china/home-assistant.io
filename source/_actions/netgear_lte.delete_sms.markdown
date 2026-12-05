---
title: "删除短信"
action: netgear_lte.delete_sms
domain: netgear_lte
description: "从 NETGEEAR LTE 调制解调器收件箱中删除消息。"
related_actions:
  - netgear_lte.connect_lte
  - netgear_lte.disconnect_lte
  - netgear_lte.set_option
---

**NETGEAR LTE: Delete SMS** 动作会根据收件箱 ID，从 NETGEAR LTE 调制解调器的收件箱中删除一条或多条消息。

当您想保持调制解调器收件箱整洁时，这个功能非常实用，例如在自动化处理完收到的消息后将其删除。

{% include actions/ui_header.md %}

要在自动化或脚本中删除消息：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **NETGEAR LTE: Delete SMS**。
6. 输入要删除的消息的 **SMS ID**，或消息 ID 列表。如果您有多个调制解调器，还需输入 **主机**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，您通过 **主机** 字段选择调制解调器，而不是选择区域、设备、实体或标签。当您只配置了一个调制解调器时，可以将其留空。

### 用户界面中的选项

{% options_ui %}
Host:
  description: 要从中删除消息的调制解调器。仅配置了一个调制解调器时可选。
  required: false
SMS ID:
  description: 要删除的消息的单个收件箱 ID，或收件箱 ID 列表。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `netgear_lte.delete_sms`。基本示例如下：

{% example %}
action: |
  action: netgear_lte.delete_sms
  data:
    host: 192.168.5.1
    sms_id:
      - 7
      - 8
{% endexample %}

这将从调制解调器中删除收件箱 ID 为 7 和 8 的消息。

### YAML 中的选项

{% options_yaml %}
host:
  description: >
    要从中删除消息的调制解调器。仅配置了一个调制解调器时可选。
  required: false
  type: string
sms_id:
  description: >
    要删除的消息的单个收件箱 ID，或收件箱 ID 列表。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：处理短信后将其删除

当新短信到达时，先处理它，然后将其从调制解调器收件箱中移除。

- **触发器**：收到手动事件
  - **事件类型**：`netgear_lte_sms`
- **动作**：NETGEAR LTE: Delete SMS

{% details "YAML example for deleting an SMS after processing" %}

{% example %}
automation: |
  alias: "Clean up processed SMS"
  triggers:
    - trigger: event
      event_type: netgear_lte_sms
  actions:
    - action: netgear_lte.delete_sms
      data:
        host: "{{ trigger.event.data.host }}"
        sms_id: "{{ trigger.event.data.sms_id }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
