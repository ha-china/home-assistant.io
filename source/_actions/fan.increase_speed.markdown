---
title: "提高风扇转速"
action: fan.increase_speed
domain: fan
description: "提高风扇的转速。"
related_actions:
  - fan.decrease_speed
  - fan.set_percentage
---

当你想要更多风量但不想指定确切的最终值时，**提高风扇转速**操作就非常有用。可以用它让风扇按一步或你选择的百分比向上调整。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此操作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果你在创建自动化，请在**当**部分添加触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择你要控制的对象。在**按目标**下（参见[目标](#targets)），选择你要控制的风扇。你也可以选择一个区域、楼层、设备或标签。
6. 在该目标显示的动作中，选择**提高风扇转速**。
7. 可选：在**增量**下，设置转速应提高多少。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Increment:
  description: 转速应提高多少，以百分比表示。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `fan.increase_speed`。一个基本示例如下：

{% example %}
action: |
  action: fan.increase_speed
  target:
    entity_id: fan.office
  data:
    percentage_step: 10
{% endexample %}

这会将 `fan.office` 的转速提高 10%。

### YAML 中的选项

{% options_yaml %}
percentage_step:
  description: 转速应提高多少，以百分比表示。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此操作仅适用于支持转速控制的风扇。
- 如果将**增量**留空，集成将决定步长。
- 若要设置确切的转速，请使用[设置风扇转速](/home-assistant/actions/fan.set_percentage/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在中午提高办公室风扇转速

如果房间在一天中逐渐变暖，你可以稍微提高风扇转速，而不必直接切换到全功率。

- **触发器**：时间：12:00
- **动作**：提高风扇转速
  - **目标**：办公室风扇
  - **增量**：`10`%

{% details "中午提速的 YAML 示例" %}

{% example %}
automation: |
  alias: "Increase office fan at midday"
  triggers:
    - trigger: time
      at: "12:00:00"
  actions:
    - action: fan.increase_speed
      target:
        entity_id: fan.office
      data:
        percentage_step: 10
{% endexample %}

{% enddetails %}

### 自动化：开始烹饪后给厨房风扇更大的提升

当开始烹饪时，你可能希望更快地提高风扇转速。

- **触发器**：状态改变：炉灶抽油烟机灯变为开启
- **动作**：提高风扇转速
  - **目标**：厨房风扇
  - **增量**：`20`%

{% details "厨房风量提升的 YAML 示例" %}

{% example %}
automation: |
  alias: "Increase kitchen fan when cooking starts"
  triggers:
    - trigger: state
      entity_id: light.stove_hood
      to: "on"
  actions:
    - action: fan.increase_speed
      target:
        entity_id: fan.kitchen
      data:
        percentage_step: 20
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
