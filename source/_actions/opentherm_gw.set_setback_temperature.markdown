---
title: "设置回差温度"
action: opentherm_gw.set_setback_temperature
domain: opentherm_gw
description: "配置与 GPIO home 和 away 模式配合使用的回差温度。"
related_actions:
  - opentherm_gw.set_gpio_mode
  - opentherm_gw.set_outside_temperature
---

**OpenTherm Gateway: Set setback temperature**（设置回差温度）动作用于在您的 OpenTherm Gateway 上配置回差温度。该值与 GPIO `home` (5) 和 `away` (6) 模式配合使用。

{% include actions/ui_header.md %}

要在自动化或脚本中设置回差温度：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OpenTherm Gateway: Set setback temperature**。
6. 输入 **Gateway ID** 和 **Temperature**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Gateway ID:
  description: OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
Temperature:
  description: 要在网关上配置的回差温度（0 到 30）。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `opentherm_gw.set_setback_temperature`。一个基本示例如下：

{% example %}
action: |
  action: opentherm_gw.set_setback_temperature
  data:
    gateway_id: opentherm_gateway
    temperature: 16
{% endexample %}

这会将所选网关的回差温度设置为 16 度。

### YAML 中的选项

{% options_yaml %}
gateway_id:
  description: >
    OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
  type: string
temperature:
  description: >
    要在网关上配置的回差温度（0 到 30）。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
