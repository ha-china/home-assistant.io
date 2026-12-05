---
title: "设置生活热水设定温度"
action: opentherm_gw.set_hot_water_setpoint
domain: opentherm_gw
description: "在网关上设置生活热水设定温度。"
related_actions:
  - opentherm_gw.set_hot_water_ovrd
---

**OpenTherm Gateway: Set hot water setpoint**（设置生活热水设定温度）动作会在您的 OpenTherm Gateway 上设置生活热水设定温度。并非所有锅炉都支持此功能。

{% include actions/ui_header.md %}

要在自动化或脚本中设置生活热水设定温度：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OpenTherm Gateway: Set hot water setpoint**。
6. 输入 **Gateway ID** 和 **Temperature**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Gateway ID:
  description: OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
Temperature:
  description: "要在网关上设置的生活热水设定温度（0 到 90）。并非所有锅炉都支持此完整范围。请查看 `slave_dhw_min_setp` 和 `slave_dhw_max_setp` 传感器，以了解您的锅炉支持的范围。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `opentherm_gw.set_hot_water_setpoint`。一个基本示例如下：

{% example %}
action: |
  action: opentherm_gw.set_hot_water_setpoint
  data:
    gateway_id: opentherm_gateway
    temperature: 55
{% endexample %}

这会将所选网关上的生活热水设定温度设置为 55 度。

### YAML 中的选项

{% options_yaml %}
gateway_id:
  description: >
    OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
  type: string
temperature:
  description: >
    要在网关上设置的生活热水设定温度（0 到 90）。
    并非所有锅炉都支持此完整范围。请查看
    `slave_dhw_min_setp` 和 `slave_dhw_max_setp` 传感器，以了解
    您的锅炉支持的范围。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
