---
title: "设置 GPIO 模式"
action: opentherm_gw.set_gpio_mode
domain: opentherm_gw
description: "更改网关 GPIO 引脚的功能。"
related_actions:
  - opentherm_gw.set_led_mode
  - opentherm_gw.set_setback_temperature
---

**设置 GPIO 模式**（Set GPIO mode）动作会更改 OpenTherm Gateway 上 GPIO 引脚的功能。有关可用模式的说明，请参阅 [GPIO 模式](/home-assistant/integrations/opentherm_gw/#gpio-modes)。

{% include actions/ui_header.md %}

要从自动化或脚本中设置 GPIO 模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OpenTherm Gateway: Set GPIO mode**。
6. 输入 **Gateway ID**，选择 GPIO **ID**，并设置 **Mode**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Gateway ID:
  description: OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
ID:
  description: "GPIO 引脚的 ID。为 `A` 或 `B` 之一。"
  required: true
Mode:
  description: "要在 GPIO 引脚上设置的模式。两个引脚均接受 0 到 6 的值，而 7 仅接受用于 GPIO `B`。有关这些值的说明，请参阅 [GPIO 模式](/home-assistant/integrations/opentherm_gw/#gpio-modes)。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `opentherm_gw.set_gpio_mode`。一个基本示例如下：

{% example %}
action: |
  action: opentherm_gw.set_gpio_mode
  data:
    gateway_id: opentherm_gateway
    id: A
    mode: 5
{% endexample %}

这会将所选网关上的 GPIO 引脚 `A` 设置为 home 功能。

### YAML 中的选项

{% options_yaml %}
gateway_id:
  description: >
    OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
  type: string
id:
  description: >
    GPIO 引脚的 ID。为 `A` 或 `B` 之一。
  required: true
  type: string
mode:
  description: >
    要在 GPIO 引脚上设置的模式。两个引脚均接受 0 到 6 的值，
    而 7 仅接受用于 GPIO `B`。有关这些值的说明，请参阅
    [GPIO 模式](/home-assistant/integrations/opentherm_gw/#gpio-modes)。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
