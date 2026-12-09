---
title: "设置 LED 模式"
action: opentherm_gw.set_led_mode
domain: opentherm_gw
description: "更改网关上 LED 的功能。"
related_actions:
  - opentherm_gw.set_gpio_mode
---

**OpenTherm Gateway: Set LED mode** 动作会更改 OpenTherm Gateway 上 LED 的功能。有关可用模式及其说明的列表，请参阅 [LED 模式](/home-assistant/integrations/opentherm_gw/#led-modes)。

{% include actions/ui_header.md %}

要从自动化或脚本中设置 LED 模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **OpenTherm Gateway: Set LED mode**。
6. 输入 **Gateway ID**，选择 LED 的 **ID**，并设置 **模式**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Gateway ID:
  description: OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
ID:
  description: "LED 的 ID。为 `A` 到 `F` 之一。"
  required: true
Mode:
  description: "要分配给 LED 的功能。有关这些值的说明，请参阅 [LED 模式](/home-assistant/integrations/opentherm_gw/#led-modes)。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `opentherm_gw.set_led_mode`。一个基本示例如下：

{% example %}
action: |
  action: opentherm_gw.set_led_mode
  data:
    gateway_id: opentherm_gateway
    id: A
    mode: F
{% endexample %}

这会将火焰显示开启功能分配给所选网关上的 LED `A`。

### YAML 中的选项

{% options_yaml %}
gateway_id:
  description: >
    OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
  type: string
id:
  description: >
    LED 的 ID。为 `A` 到 `F` 之一。
  required: true
  type: string
mode:
  description: >
    要分配给 LED 的功能。有关这些值的说明，请参阅
    [LED 模式](/home-assistant/integrations/opentherm_gw/#led-modes)。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
