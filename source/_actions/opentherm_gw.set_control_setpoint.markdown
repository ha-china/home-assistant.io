---
title: "设置控制设定点"
action: opentherm_gw.set_control_setpoint
domain: opentherm_gw
description: "在网关上设置中央供暖控制设定点覆盖。"
related_actions:
  - opentherm_gw.set_central_heating_ovrd
  - opentherm_gw.set_max_modulation
---

**OpenTherm Gateway: Set control setpoint** 动作会在您的 OpenTherm Gateway 上设置中央供暖控制设定点覆盖。通常情况下，恒温器会计算并控制锅炉的中央供暖设定点。将此值设置为 0 以外的任何值都会启用覆盖，并让 OpenTherm Gateway 控制此设置。在覆盖生效期间，网关还会请求您的锅炉激活中央供暖回路。有关您的锅炉支持的设定点范围，请参阅 `slave_ch_max_setp` 和 `slave_ch_min_setp` 传感器。由于长时间保持此设置启用可能带来严重后果，因此当 Home Assistant 关闭或重启时，覆盖会被禁用。

只有当您在编写自己的软件恒温器时才需要此功能。

{% caution %}
不当使用此动作可能会使您的中央供暖系统持续保持运行，导致房屋过热以及燃气或电力消耗大幅增加。
{% endcaution %}

{% warning %}
在考虑编写自己的软件恒温器之前，请先阅读 OpenTherm Gateway 设计者提供的[此信息](http://otgw.tclcode.com/standalone.html)。
{% endwarning %}

{% include actions/ui_header.md %}

要从自动化或脚本中设置控制设定点：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OpenTherm Gateway: Set control setpoint**。
6. 输入 **Gateway ID** 和 **Temperature**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Gateway ID:
  description: OpenTherm Gateway 的 ID，与配置期间指定的相同。
  required: true
Temperature:
  description: 要在网关上设置的中央供暖设定点（0 到 90）。并非所有锅炉都支持此完整范围。值为 0 时禁用覆盖。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `opentherm_gw.set_control_setpoint`。一个基本示例如下：

{% example %}
action: |
  action: opentherm_gw.set_control_setpoint
  data:
    gateway_id: opentherm_gateway
    temperature: 60
{% endexample %}

这会在所选网关上将中央供暖控制设定点设置为 60 度。

### YAML 中的选项

{% options_yaml %}
gateway_id:
  description: >
    OpenTherm Gateway 的 ID，与配置期间指定的相同。
  required: true
  type: string
temperature:
  description: >
    要在网关上设置的中央供暖设定点（0 到 90）。并非
    所有锅炉都支持此完整范围。值为 0 时禁用
    覆盖。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
