---
title: "设置 PIN"
action: simplisafe.set_pin
domain: simplisafe
description: "设置或更新 SimpliSafe PIN。"
related_actions:
  - simplisafe.remove_pin
  - simplisafe.set_system_properties
---

**SimpliSafe: Set PIN** 动作会向您的 SimpliSafe 系统添加一个新 PIN，或更新现有的 PIN。您可以为 PIN 指定一个标签，以便在 SimpliSafe 应用中轻松识别，同时提供人们用于布防和撤防系统的 PIN 值。

这对于自动授予临时访问权限非常方便，例如在预订开始时创建访客 PIN，并在住宿结束后将其移除。

{% include actions/ui_header.md %}

要从自动化或脚本中设置 PIN：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **SimpliSafe: Set PIN**。
6. 选择 **系统**，然后输入 **标签** 和 **PIN** 值。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
System:
  description: 要设置 PIN 的 SimpliSafe 系统。
  required: true
Label:
  description: 在 SimpliSafe 应用中为此 PIN 显示的标签。
  required: true
PIN:
  description: 要使用的 PIN 值。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `simplisafe.set_pin`。一个基本示例如下：

{% example %}
action: |
  action: simplisafe.set_pin
  data:
    device_id: a1b2c3d4e5f6
    label: "Guest"
    pin: "1256"
{% endexample %}

这会在所选系统上创建或更新一个标签为 `Guest` 的 PIN。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要设置 PIN 的 SimpliSafe 系统。
  required: true
  type: string
label:
  description: >
    在 SimpliSafe 应用中为此 PIN 显示的标签。
  required: true
  type: string
pin:
  description: >
    要使用的 PIN 值。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
