---
title: "设置运行时整数值"
action: ihc.set_runtime_value_int
domain: ihc
description: "在 IHC 控制器上设置整数运行时值。"
related_actions:
  - ihc.set_runtime_value_bool
  - ihc.set_runtime_value_float
  - ihc.pulse
---

**IHC 控制器：设置运行时整数值** 动作会在 IHC 控制器的资源上设置一个整数运行时值。借助它，你可以按 ID 直接写入 IHC 资源，即使该资源并未作为 Home Assistant 中的实体（entity）公开。

{% include actions/ui_header.md %}

要从自动化或脚本中设置整数运行时值：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **IHC 控制器：设置运行时整数值**。
6. 输入资源的 **IHC ID** 以及要设置的整数 **值**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Controller ID:
  description: 如果你有多个控制器，这是你的控制器索引，从 0 开始。
  required: false
IHC ID:
  description: IHC 资源 ID。
  required: true
Value:
  description: 要设置的整数值。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作引用为 `ihc.set_runtime_value_int`。一个基本示例如下：

{% example %}
action: |
  action: ihc.set_runtime_value_int
  data:
    ihc_id: 12345
    value: 42
{% endexample %}

这会将 ID 为 `12345` 的资源设置为 `42`。

### YAML 中的选项

{% options_yaml %}
controller_id:
  description: >
    如果你有多个控制器，这是你的控制器索引，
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
    要设置的整数值。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
