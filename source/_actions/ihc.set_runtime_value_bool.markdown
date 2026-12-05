---
title: "设置运行时布尔值"
action: ihc.set_runtime_value_bool
domain: ihc
description: "在 IHC 控制器上设置布尔运行时值。"
related_actions:
  - ihc.set_runtime_value_int
  - ihc.set_runtime_value_float
  - ihc.pulse
---

**IHC Controller: 设置运行时布尔值** 动作会在 IHC 控制器的资源上设置一个布尔（开/关）运行时值。这使您可以通过资源的 ID 直接写入 IHC 资源，即使该资源未在 Home Assistant 中作为实体公开。

{% include actions/ui_header.md %}

要从自动化或脚本设置布尔运行时值：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您要设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **IHC Controller: 设置运行时布尔值**。
6. 输入资源的 **IHC ID** 和要设置的布尔 **值**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
控制器 ID:
  description: 如果您有多个控制器，这是控制器的索引，从 0 开始。
  required: false
IHC ID:
  description: IHC 资源 ID。
  required: true
值:
  description: 要设置的布尔值。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `ihc.set_runtime_value_bool`。基本示例如下：

{% example %}
action: |
  action: ihc.set_runtime_value_bool
  data:
    ihc_id: 12345
    value: true
{% endexample %}

这会将 ID 为 `12345` 的资源设置为 `true`。

### YAML 中的选项

{% options_yaml %}
controller_id:
  description: >
    如果您有多个控制器，这是控制器的索引，
    从 0 开始。
  required: false
  default: 0
  type: integer
ihc_id:
  description: >
    IHC 资源 ID。
  required: true
  type: integer
value:
  description: >
    要设置的布尔值。
  required: true
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
