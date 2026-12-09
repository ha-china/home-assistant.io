---
title: "设置对话响应"
action: set_conversation_response
domain: built_in
description: "设置当某句话启动自动化时，Assist 说什么或显示什么。"
---

使用此动作可以设置当语音命令或某句话启动自动化时，Assist 说什么或显示什么。配合[句子触发器](/home-assistant/triggers/conversation/)使用，它可以回答自定义命令。

{% include actions/ui_header.md %}

在自动化中设置响应：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}，打开带有句子触发器的自动化。
2. 在**然后执行**部分，选择**添加动作**。
3. 搜索并选择**设置对话响应**。
4. 在**设置对话响应**中，输入响应内容。你可以使用模板，例如包含某个实体的状态。
5. 选择**保存**。

### 界面中的选项

{% options_ui %}
Set conversation response:
  description: Assist 说什么或显示什么。可以是模板。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，使用 `set_conversation_response` 并提供响应内容。响应可以是模板：

{% example %}
action: |
  - variables:
      my_var: "123"
  - set_conversation_response: "{{ 'Testing ' ~ my_var }}"
{% endexample %}

此示例将响应 "Testing 123"。

要清除之前步骤设置的响应，请将其设为空：

{% example %}
action: |
  set_conversation_response:
{% endexample %}

### YAML 中的选项

{% options_yaml %}
set_conversation_response:
  description: Assist 说什么或显示什么。可以是模板。要清除之前步骤设置的响应，请将其留空。
  required: true
  type: template
{% endoptions_yaml %}

## 了解更多

- Assist 会在自动化完成时使用该响应。如果自动化多次设置响应，则使用最后一次设置的。
- 如果自动化不是从对话启动的，例如由时间触发器启动，则不会使用该响应。
- 请在自动化本身中设置响应。如果自动化运行脚本，脚本设置的响应不会传递给 Assist。要使用脚本中的数据，请让脚本通过 **Stop** [返回响应](/home-assistant/building-blocks/stop/#examples)，然后在自动化的**设置对话响应**中使用该数据。

{% include actions/more_examples.md %}

### 自动化：回答车库门是否打开

当你询问 Assist “车库门开了吗？”时，此自动化会以车库门的当前状态进行回答，例如“车库门是关闭的。”

- **触发器**：句子
  - **句子**：`Is the garage door open`
- **动作**：设置对话响应
  - **设置对话响应**：`The garage door is {{ states('cover.garage_door') }}.`

{% details "YAML example" %}

{% example %}
automation: |
  alias: "Answer whether the garage door is open"
  triggers:
    - trigger: conversation
      command: "Is the garage door open"
  actions:
    - set_conversation_response: >
        The garage door is {{ states('cover.garage_door') }}.
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}
