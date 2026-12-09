---
title: "LED"
action: lcn.led
domain: lcn
description: "设置 LED 状态。"
related_actions:
  - lcn.relays
  - lcn.pck
---

此动作用于设置 LCN 模块上某个 LED 的状态。您可以打开或关闭 LED，也可以让它闪烁或闪动，非常适合用于状态指示。

{% include actions/ui_header.md %}

要从自动化或脚本中设置 LED 的状态：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **LCN: LED**。
6. 在 **Device** 字段中选择 LCN 模块或分组，选择 **LED** 端口，然后选择 **State**。
7. 选择 **Save**。

此动作不支持目标（target）。您需要通过 **Device** 字段来选择 LCN 模块或分组。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要接收命令的 LCN 模块或分组。
  required: true
LED:
  description: "模块的 LED 端口，从 `led1` 到 `led12`。"
  required: true
State:
  description: "要设置的 LED 状态。可选值：`on`、`off`、`blink`、`flicker`。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `lcn.led`。一个基本示例如下：

{% example %}
action: |
  action: lcn.led
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    led: led6
    state: blink
{% endexample %}

这会使所选模块的 LED 6 闪烁。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    LCN 模块或分组的设备 ID。
  required: true
  type: string
led:
  description: >
    模块的 LED 端口，从 `led1` 到 `led12`。
  required: true
  type: string
state:
  description: >
    要设置的 LED 状态。参见 [States](/home-assistant/integrations/lcn/#states)。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
