---
title: "发送按键"
action: lcn.send_keys
domain: lcn
description: "发送按键，以执行绑定的命令。"
related_actions:
  - lcn.lock_keys
  - lcn.pck
---

此动作向 LCN 模块发送一个或多个按键，模块将运行绑定到这些按键的命令。您需要以按键标识符字符串的形式提供按键，例如 `a1a5d8`。

您可以立即发送按键，也可以延迟发送。若要延迟发送，请设置 **时间** 和 **时间单位**，并使用 `hit` 按键状态。

{% include actions/ui_header.md %}

要从自动化或脚本中发送按键：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LCN: Send keys**。
6. 在 **设备** 字段中选择 LCN 模块或组，并输入要发送的 **按键**。
7. 选择 **保存**。

此动作不支持目标。您需要通过 **设备** 字段选择 LCN 模块或组。

### UI 中的选项

{% options_ui %}
Device:
  description: 要将命令发送到的 LCN 模块或组。
  required: true
Keys:
  description: "要发送的按键，以按键标识符字符串的形式提供，例如 `a1a5d8`。"
  required: true
State:
  description: "发送时的按键状态。可选值：`hit`、`make`、`break`、`dontsend`。默认为 `hit`。延迟发送时仅允许 `hit`。"
  required: false
Time:
  description: 发送延迟。设置后，按键将被延迟发送。
  required: false
Time unit:
  description: 发送延迟的时间单位。默认为秒。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `lcn.send_keys`。一个基本示例如下：

{% example %}
action: |
  action: lcn.send_keys
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    keys: a1a5d8
    state: hit
{% endexample %}

这会立即将按键 `a1`、`a5` 和 `d8` 发送到所选模块。

若要在五秒后发送相同的按键：

{% example %}
action: |
  action: lcn.send_keys
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    keys: a1a5d8
    time: 5
    time_unit: s
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    LCN 模块或组的设备 ID。
  required: true
  type: string
keys:
  description: >
    要发送的按键，以按键标识符字符串的形式提供，例如 `a1a5d8`。
    参见 [按键](/home-assistant/integrations/lcn/#keys)。
  required: true
  type: string
state:
  description: >
    发送时的按键状态。参见 [状态](/home-assistant/integrations/lcn/#states)。如果
    未提供，则假定为 `hit`。延迟发送时仅允许 `hit`。
  required: false
  default: hit
  type: string
time:
  description: >
    发送延迟。设置后，按键将被延迟发送。如果未提供，则
    假定为 0。
  required: false
  default: 0
  type: integer
time_unit:
  description: >
    发送延迟的时间单位。参见
    [变量与单位](/home-assistant/integrations/lcn/#variables-and-units)。如果未
    提供，则假定为秒。
  required: false
  default: s
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
