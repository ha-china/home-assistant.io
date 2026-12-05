---
title: "设置室外温度"
action: opentherm_gw.set_outside_temperature
domain: opentherm_gw
description: "向恒温器提供室外温度。"
related_actions:
  - opentherm_gw.set_setback_temperature
---

**OpenTherm Gateway: Set outside temperature**（设置室外温度）动作会向您的恒温器提供室外温度。如果您的恒温器无法显示室外温度，且不支持室外温度补偿（OTC），则此操作无效。并非所有恒温器都能显示完整支持的范围。

{% include actions/ui_header.md %}

要在自动化或脚本中设置室外温度：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OpenTherm Gateway: Set outside temperature**。
6. 输入 **Gateway ID** 和 **Temperature**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Gateway ID:
  description: OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
Temperature:
  description: "要提供给恒温器的温度。接受 -40.0 到 64.0 之间的值，但并非所有恒温器都能显示完整范围。任何高于 64.0 的值都会清除之前配置的值（建议：99）。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `opentherm_gw.set_outside_temperature`。一个基本示例如下：

{% example %}
action: |
  action: opentherm_gw.set_outside_temperature
  data:
    gateway_id: opentherm_gateway
    temperature: 12.5
{% endexample %}

这会向恒温器提供 12.5 度的室外温度。

### YAML 中的选项

{% options_yaml %}
gateway_id:
  description: >
    OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
  type: string
temperature:
  description: >
    要提供给恒温器的温度。接受 -40.0 到 64.0 之间的值，
    但并非所有恒温器都能显示完整范围。任何高于 64.0 的值
    都会清除之前配置的值（建议：99）。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
