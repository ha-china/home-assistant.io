---
title: "设置风扇定时器"
action: nest.set_fan_timer
domain: nest
description: "将 Nest 温控器的风扇设置为运行特定时长。"
related_actions:
  - climate.set_fan_mode
---

**Google Nest: 设置风扇定时器** 动作会将风扇设置为运行特定时长。SDM API 支持的最长时长为 12 小时。

{% include actions/ui_header.md %}

要在自动化或脚本中设置风扇定时器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Google Nest: 设置风扇定时器**。
6. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您的温控器所在的区域。您也可以选择一个设备或特定实体。
7. 设置风扇运行的时长。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Duration:
  description: "风扇应运行的时长。支持的最长时长为 12 小时。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `nest.set_fan_timer`。一个基本示例如下：

{% example %}
action: |
  action: nest.set_fan_timer
  target:
    entity_id: climate.upstairs
  data:
    duration:
      minutes: 15
{% endexample %}

这会将楼上的温控器风扇设置为运行 15 分钟。

### YAML 中的选项

{% options_yaml %}
duration:
  description: >
    风扇应运行多长时间。接受带有 `hours`、`minutes` 和 `seconds` 键的 Home Assistant 时长对象，或 ISO 8601 时长字符串，例如 `"00:15:00"`。最大值为 12 小时（SDM API 的限制）。
  required: true
  type: time
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Nest thermostat" example="climate.upstairs" %}

## 了解更多

- SDM API 支持的最长时长为 12 小时。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：CO2 水平过高时通风

当 CO2 传感器超过阈值时，运行风扇引入新鲜空气，直到水平恢复正常。

- **触发器**：数值状态超过阈值：CO2 传感器高于 1000 ppm
- **动作**：Google Nest: 设置风扇定时器
  - **目标**：客厅温控器
  - **时长**：`00:30:00`

{% details "YAML example for CO2-triggered ventilation" %}

{% example %}
automation: |
  alias: "Run fan when CO2 is high"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.living_room_co2
      above: 1000
  actions:
    - action: nest.set_fan_timer
      target:
        entity_id: climate.living_room
      data:
        duration:
          minutes: 30
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
