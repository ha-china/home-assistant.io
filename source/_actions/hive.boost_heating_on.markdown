---
title: "开启供暖增强"
action: hive.boost_heating_on
domain: hive
description: "将 Hive 供暖区域或散热器阀门增强到目标温度并持续设定的时间。"
related_actions:
  - hive.boost_heating_off
  - hive.boost_hot_water
---

**Hive: 开启供暖增强**（Boost heating on）动作将 Hive 供暖区域设置为增强模式，在目标温度下持续设定的时间。您可以用同样的方式增强整个区域或单个散热器阀门（TRV）。当时间结束后，该区域会恢复到其计划安排。

{% include actions/ui_header.md %}

要从自动化或脚本中增强供暖：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要增强的供暖区域或散热器阀门。
6. 在该目标显示的动作中，在 **Hive** 下，选择 **Boost heating on**。
7. 输入 **Time period**，以及可选的 **Temperature**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Time period:
  description: 增强持续的时长，例如 `01:30:00`。
  required: true
Temperature:
  description: 增强期间保持的目标温度，单位为度。默认为 `25`。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `hive.boost_heating_on`。一个基本示例如下：

{% example %}
action: |
  action: hive.boost_heating_on
  target:
    entity_id: climate.heating
  data:
    time_period: "01:30:00"
    temperature: 20.5
{% endexample %}

这会将 `climate.heating` 增强到 20.5 度，持续一个半小时。

### YAML 中的选项

{% options_yaml %}
time_period:
  description: >
    增强持续的时长，例如 `01:30:00`。
  required: true
  type: string
temperature:
  description: >
    增强期间保持的目标温度，单位为度。
  required: false
  type: float
  default: 25
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
