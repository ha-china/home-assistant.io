---
title: "模板"
trigger: template
domain: homeassistant
description: "当模板从 false 变为 true 时触发。"
related_triggers:
  - state
  - numeric_state
  - time_pattern
---

当没有单一实体能告诉你想要响应的情况时，**模板**触发器就非常有用。你可以编写一个 {% term template %}，将多个实体组合起来或计算出一个值，当该模板从 false 变为 true 时，触发器就会响应。例如，它可以在你的太阳能电池板发电量超过家庭用电量时响应，或者在洗衣机的耗电量降至接近零时响应。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当…时**部分，选择**添加触发器**。
4. 搜索并选择**模板**触发器。
5. 在**值模板**中，输入一个在触发器应当响应时渲染为 `true` 的模板。
   - 例如：`{{ is_state('device_tracker.paulus', 'home') }}`
6. 可选：在**至少持续**中，输入模板必须保持为 true 多长时间后触发器才响应。除了**时长**，你还可以输入一个**模板**。
7. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Value template:
  description: 要检查的模板。当模板从 false 变为 true 时，触发器响应。
  required: true
For at least:
  description: 模板必须保持为 true 多长时间后触发器才响应。默认为 `0` 小时、`00` 分钟、`00` 秒（立即响应）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，使用 `trigger: template`。一个基本示例如下：

{% example %}
trigger: |
  trigger: template
  value_template: "{{ is_state('device_tracker.paulus', 'home') }}"
  for: "00:01:00"
{% endexample %}

当 Paulus 在家满 1 分钟时，此触发器运行。

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `template`。
  required: true
  type: string
value_template:
  description: 要检查的模板。当模板从 false 变为 true 时，触发器响应。
  required: true
  type: template
for:
  description: 模板必须保持为 true 多长时间后触发器才响应。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。你也可以使用一个模板，Home Assistant 会在 `value_template` 变为 true 时渲染它。有关所有可接受格式和模板的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map, template]
  default: "00:00:00"
{% endoptions_yaml %}

此示例为 `for` 使用了一个模板。当 Paulus 在家的分钟数等于 `input_number.minutes` 所设置的值时，触发器响应：

{% example %}
trigger: |
  trigger: template
  value_template: "{{ is_state('device_tracker.paulus', 'home') }}"
  for:
    minutes: "{{ states('input_number.minutes') | int(0) }}"
{% endexample %}

## 需要了解的事项

- 触发器仅在模板从 false 变为 true 时响应。如果 Home Assistant 设置触发器时模板已经为 true，则触发器只有在模板先变为 false 之后才会响应。
- 以下结果被视为 true：`true`、不为 `0` 的数字，以及字符串 `yes`、`on` 和 `enable`。任何其他结果都被视为 false。
- 当模板中的某个实体发生变化时，Home Assistant 会重新渲染该模板。你也可以检查某个属性，例如使用 `{{ is_state_attr('climate.living_room', 'preset_mode', 'away') }}`。
- 使用当前时间的模板，例如使用了 `now()`、`utcnow()`、`today_at`、`relative_time`、`time_since` 或 `time_until` 的模板，会在每分钟开始时重新渲染。详情请参阅[获取当前时间](/home-assistant/docs/templating/dates-and-times/#getting-the-current-time)。不包含实体且未使用上述任何内容的模板只会在 Home Assistant 设置触发器时渲染一次。
- 如果你使用了**至少持续**（`for`），模板必须在整段时间内保持为 true。如果时间未到模板就变为 false，触发器不会响应。请使用渲染为 `true` 或 `false` 的模板：如果结果在保持为 true 期间发生变化，例如从 `5` 变为 `6`，计时器会停止，触发器只有在模板先变为 false 之后才会响应。
- 如果你使用了**至少持续**（`for`），当 Home Assistant 重启或自动化重新加载时，计时器会重置。如果这对你的自动化造成问题，你可以让自动化改为设置一个[日期和时间辅助元素](/home-assistant/integrations/input_datetime/)，然后在[时间触发器](/home-assistant/triggers/time/)中使用该辅助元素。
- 如果模板无法渲染，例如由于模板中存在错误，触发器不会响应，并且 Home Assistant 会记录一条警告。
- 有关此触发器传递给你的条件和动作的数据，例如 `trigger.entity_id`，请参阅[模板触发器](/home-assistant/docs/automation/trigger-data/#template-triggers)。

{% include triggers/try_it.md %}

对于此触发器，请更改模板所使用的某个实体，使模板变为 true。

{% include triggers/more_examples.md %}

### 自动化：利用太阳能盈余运行洗碗机

当太阳能电池板的发电量超过家庭用电量 1.5 kW 并持续 10 分钟时，打开洗碗机。在此示例中，两个传感器都以 kW 为单位报告功率。只有当两个传感器都有值时，模板才会变为 true，因此当其中一个传感器不可用时，洗碗机不会启动。

- **触发器**：模板
  - **值模板**：下方 YAML 示例中的模板
  - **至少持续**：10 分钟
- **动作**：打开开关
  - **目标**：洗碗机（`switch.dishwasher`）

{% details "利用太阳能盈余运行洗碗机的 YAML 示例" %}

{% example %}
automation: |
  alias: "Dishwasher on surplus solar"
  triggers:
    - trigger: template
      value_template: >
        {{
          has_value('sensor.solar_power')
          and has_value('sensor.home_power_use')
          and states('sensor.solar_power') | float
            - states('sensor.home_power_use') | float > 1.5
        }}
      for:
        minutes: 10
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.dishwasher
{% endexample %}

{% enddetails %}

### 自动化：洗衣机洗完时发送通知

当洗衣机的耗电量保持在 5 W 以下但不为 0 W，并持续 3 分钟时，向你的手机发送通知。等待 3 分钟可以避免在洗涤周期中短暂的低功率时刻（例如机器启动或暂停浸泡时）发送通知。

- **触发器**：模板
  - **值模板**：下方 YAML 示例中的模板
  - **至少持续**：3 分钟
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）
  - **消息**：洗衣机已洗完。

{% details "洗衣机洗完时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Washing machine done"
  triggers:
    - trigger: template
      value_template: >
        {{
          states('sensor.washing_machine_power') | float(0) < 5
          and states('sensor.washing_machine_power') | float(0) > 0
        }}
      for:
        minutes: 3
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The washing machine is done."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
