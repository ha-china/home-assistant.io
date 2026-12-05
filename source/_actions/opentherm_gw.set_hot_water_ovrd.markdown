---
title: "设置生活热水覆盖"
action: opentherm_gw.set_hot_water_ovrd
domain: opentherm_gw
description: "在网关上设置生活热水启用选项。"
related_actions:
  - opentherm_gw.set_hot_water_setpoint
---

**OpenTherm Gateway: Set hot water override**（设置生活热水覆盖）动作会在您的 OpenTherm Gateway 上设置生活热水启用选项。如果锅炉已配置为由室内温控器控制何时保持少量水的预热状态，此动作可以影响该行为。

{% include actions/ui_header.md %}

要在自动化或脚本中设置生活热水覆盖：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OpenTherm Gateway: Set hot water override**。
6. 输入 **Gateway ID** 和 **Domestic hot water override**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Gateway ID:
  description: OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
Domestic hot water override:
  description: "覆盖状态。使用 `0` 或 `1` 将覆盖启用为关闭或开启状态，或使用 `A` 禁用覆盖。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `opentherm_gw.set_hot_water_ovrd`。一个基本示例如下：

{% example %}
action: |
  action: opentherm_gw.set_hot_water_ovrd
  data:
    gateway_id: opentherm_gateway
    dhw_override: "1"
{% endexample %}

这会将生活热水覆盖启用为开启状态。

### YAML 中的选项

{% options_yaml %}
gateway_id:
  description: >
    OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
  type: string
dhw_override:
  description: >
    覆盖状态。使用 `0` 或 `1` 将覆盖启用为关闭或
    开启状态，或使用 `A` 禁用覆盖。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
