---
title: "设置最大调制"
action: opentherm_gw.set_max_modulation
domain: opentherm_gw
description: "覆盖网关上的最大相对调制级别。"
related_actions:
  - opentherm_gw.set_control_setpoint
  - opentherm_gw.set_central_heating_ovrd
---

**OpenTherm Gateway: Set max modulation**（设置最大调制）动作会覆盖您的 OpenTherm Gateway 上的最大相对调制级别。通常情况下，恒温器控制锅炉的最大调制级别。将此值设置为 -1 以外的任何值都会启用覆盖，并让 OpenTherm Gateway 控制此设置。由于保持此设置启用可能带来潜在后果，因此当 Home Assistant 关闭或重启时，覆盖会被禁用。

只有当您在编写自己的软件恒温器时才需要此功能。

{% warning %}
不当使用此动作可能会影响您的中央供暖系统的性能。
{% endwarning %}

{% warning %}
在考虑编写自己的软件恒温器之前，请阅读 OpenTherm Gateway 设计者提供的[此信息](http://otgw.tclcode.com/standalone.html)。
{% endwarning %}

{% include actions/ui_header.md %}

要从自动化或脚本中设置最大调制：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OpenTherm Gateway: Set max modulation**。
6. 输入 **Gateway ID** 和 **Level**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Gateway ID:
  description: OpenTherm Gateway 的 ID，在配置期间指定。
  required: true
Level:
  description: "要在网关上设置的最大调制级别（-1 到 100）。使用 -1 可清除覆盖并重新转发来自恒温器的值。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `opentherm_gw.set_max_modulation`。一个基本示例如下所示：

{% example %}
action: |
  action: opentherm_gw.set_max_modulation
  data:
    gateway_id: opentherm_gateway
    level: 50
{% endexample %}

这会将所选网关上的最大调制级别限制为 50%。

### YAML 中的选项

{% options_yaml %}
gateway_id:
  description: >
    OpenTherm Gateway 的 ID，在配置期间指定。
  required: true
  type: string
level:
  description: >
    要在网关上设置的最大调制级别（-1 到 100）。使用
    -1 可清除覆盖并重新转发来自恒温器的值。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
