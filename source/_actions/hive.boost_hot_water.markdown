---
title: "提升热水"
action: hive.boost_hot_water
domain: hive
description: "在设定的时间内开启或关闭 Hive 热水箱的增压功能。"
related_actions:
  - hive.boost_heating_on
  - hive.boost_heating_off
---

**Hive: Boost hotwater** 动作可开启或关闭 Hive 热水箱的增压功能。开启增压后，热水会在你选择的时间内持续运行，然后恢复为原有日程。

{% include actions/ui_header.md %}

要从自动化或脚本中提升热水：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们会在被其他对象调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Hive: Boost hotwater**。
6. 在 **Entity** 下选择热水箱。
7. 选择 **Mode** 和 **Time period**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Entity:
  description: 要提升的 Hive 热水箱。
  required: true
Mode:
  description: 开启还是关闭增压。
  required: true
Time period:
  description: 增压的持续时间，例如 `01:30:00`。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `hive.boost_hot_water`。一个基本示例如下：

{% example %}
action: |
  action: hive.boost_hot_water
  data:
    entity_id: water_heater.hot_water
    on_off: "on"
    time_period: "01:30:00"
{% endexample %}

这会将 `water_heater.hot_water` 提升一个半小时。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: >
    要提升的 Hive 热水箱的实体 ID。
  required: true
  type: string
on_off:
  description: >
    开启还是关闭增压。取值为 `on` 或 `off`。
  required: true
  type: string
time_period:
  description: >
    增压的持续时间，例如 `01:30:00`。
  required: true
  type: string
{% endoptions_yaml %}

此动作不支持目标。请改用 `data` 部分中的 `entity_id` 指定热水箱。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
