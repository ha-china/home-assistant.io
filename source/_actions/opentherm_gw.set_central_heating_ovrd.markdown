---
title: "设置中央供暖覆盖"
action: opentherm_gw.set_central_heating_ovrd
domain: opentherm_gw
description: "在网关上设置中央供暖覆盖选项。"
related_actions:
  - opentherm_gw.set_control_setpoint
  - opentherm_gw.set_max_modulation
---

**OpenTherm Gateway: Set central heating override**（设置中央供暖覆盖）动作会在您的 OpenTherm Gateway 上设置中央供暖覆盖选项。当您覆盖控制设定点（使用 **Set control setpoint** 动作并设置非 0 的值）时，网关会自动启用中央供暖覆盖以开始供暖。之后您可以使用此动作来控制中央供暖覆盖的状态。要将中央供暖的控制权交还给温控器，请使用 **Set control setpoint** 动作并将温度值设为 0。

只有当您在编写自己的软件温控器时才需要此功能。

{% warning %}
在考虑编写自己的软件温控器之前，请先阅读 OpenTherm Gateway 设计者提供的[这些信息](http://otgw.tclcode.com/standalone.html)。
{% endwarning %}

{% include actions/ui_header.md %}

要在自动化或脚本中设置中央供暖覆盖：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OpenTherm Gateway: Set central heating override**。
6. 输入 **Gateway ID** 并设置 **Central heating override**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Gateway ID:
  description: OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
Central heating override:
  description: 是启用还是禁用中央供暖覆盖。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `opentherm_gw.set_central_heating_ovrd`。一个基本示例如下：

{% example %}
action: |
  action: opentherm_gw.set_central_heating_ovrd
  data:
    gateway_id: opentherm_gateway
    ch_override: true
{% endexample %}

这将在所选网关上启用中央供暖覆盖。

### YAML 中的选项

{% options_yaml %}
gateway_id:
  description: >
    OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
  type: string
ch_override:
  description: >
    是启用还是禁用中央供暖覆盖。
  required: true
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
