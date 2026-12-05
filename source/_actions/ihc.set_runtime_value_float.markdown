---
title: "设置浮点运行值"
action: ihc.set_runtime_value_float
domain: ihc
description: "在 IHC 控制器上设置一个浮点运行值。"
related_actions:
  - ihc.set_runtime_value_bool
  - ihc.set_runtime_value_int
  - ihc.pulse
---

**IHC Controller: Set runtime value float**（IHC 控制器：设置浮点运行值）动作会在 IHC 控制器的某个资源上设置一个十进制运行值。这使你可以直接通过 ID 写入 IHC 资源，即使该资源并未在 Home Assistant 中作为实体（entity）暴露出来。

{% include actions/ui_header.md %}

要在自动化或脚本中设置浮点运行值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **IHC Controller: Set runtime value float**。
6. 输入资源的 **IHC ID** 以及要设置的浮点 **Value**。
7. 选择 **Save**。

此动作不支持目标（target）。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Controller ID:
  description: 如果你有多个控制器，这是你的控制器的索引，从 0 开始。
  required: false
IHC ID:
  description: IHC 资源 ID。
  required: true
Value:
  description: 要设置的浮点值。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ihc.set_runtime_value_float`。一个基本示例如下：

{% example %}
action: |
  action: ihc.set_runtime_value_float
  data:
    ihc_id: 12345
    value: 21.5
{% endexample %}

这会将 ID 为 `12345` 的资源设置为 `21.5`。

### YAML 中的选项

{% options_yaml %}
controller_id:
  description: >
    如果你有多个控制器，这是你的控制器的索引，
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
    要设置的浮点值。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
