---
title: "设置风扇最短运行时间"
action: ecobee.set_fan_min_on_time
domain: ecobee
description: "设置风扇每小时运行的最短时间。"
related_actions:
  - ecobee.set_dst_mode
  - ecobee.set_occupancy_modes
---

**ecobee: 设置风扇最短运行时间** 动作用于设置风扇每小时运行的最短时间（以分钟为单位）。

当您希望每小时让空气循环一定的分钟数时，此功能非常实用，例如用于均衡各个房间之间的温度。

{% include actions/ui_header.md %}

要在自动化或脚本中设置风扇最短运行时间：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **ecobee: Set fan minimum on time**。
6. 设置 **Fan minimum on time**。可选：选择要应用到的 **Entity**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Entity:
  description: 要应用此设置的 ecobee 温控器。省略则应用于所有 ecobee 温控器。
  required: false
Fan minimum on time:
  description: 风扇每小时运行的最短分钟数，范围为 0 到 60。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `ecobee.set_fan_min_on_time`。一个基本示例如下：

{% example %}
action: |
  action: ecobee.set_fan_min_on_time
  data:
    entity_id: climate.living_room
    fan_min_on_time: 15
{% endexample %}

这会让 `climate.living_room` 每小时至少运行风扇 15 分钟。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: >
    要应用此设置的 ecobee 温控器或温控器列表。省略则
    应用于所有 ecobee 温控器。
  required: false
  type: string
fan_min_on_time:
  description: 风扇每小时运行的最短分钟数，范围为 0 到 60。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
