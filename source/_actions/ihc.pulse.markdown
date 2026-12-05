---
title: "脉冲"
action: ihc.pulse
domain: ihc
description: "在 IHC 控制器上对一个输入发送脉冲。"
related_actions:
  - ihc.set_runtime_value_bool
  - ihc.set_runtime_value_int
  - ihc.set_runtime_value_float
---

**IHC 控制器：脉冲**动作会向 IHC 控制器上的一个资源发送一个短脉冲。该资源会被打开，然后在 400 毫秒后再次关闭，这对于触发需要瞬时信号的输入非常方便。

{% include actions/ui_header.md %}

要从自动化或脚本中发送脉冲：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **IHC Controller: Pulse**。
6. 输入要发送脉冲的资源的 **IHC ID**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Controller ID:
  description: 如果您有多个控制器，这是您的控制器的索引，从 0 开始。
  required: false
IHC ID:
  description: IHC 资源 ID。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ihc.pulse`。一个基本示例如下：

{% example %}
action: |
  action: ihc.pulse
  data:
    ihc_id: 12345
{% endexample %}

这会向 ID 为 `12345` 的资源发送一个脉冲。

### YAML 中的选项

{% options_yaml %}
controller_id:
  description: >
    如果您有多个控制器，这是您的控制器的索引，
    从 0 开始。
  required: false
  default: 0
  type: integer
ihc_id:
  description: >
    IHC 资源 ID。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
