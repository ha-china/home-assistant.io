---
title: "关闭灯"
action: light.turn_off
domain: light
description: "关闭一盏灯。可选择通过过渡效果使其渐暗，或在熄灭前让其短暂闪烁。"
related_actions:
  - light.turn_on
  - light.toggle
---

**关闭灯**（Turn off light）动作会关闭一盏灯。你可以立即将其关闭，添加过渡效果使其平滑渐暗，或让它在熄灭前短暂闪烁。

此动作适用于 Home Assistant 中的任何灯 {% term entity %}，无论是单个灯泡、一组灯，还是智能灯具。如果灯已经处于关闭状态，调用此动作不会有任何效果。

{% include actions/ui_header.md %}

要在自动化或脚本中关闭一盏灯：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 来新建一个。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Turn off light**。
6. 在 **Targets** 下，选择你想要关闭的对象：
    - 要关闭特定的灯，请选择该实体。
    - 要关闭某个房间内的所有灯，请选择一个区域。
    - 要关闭某个楼层的所有灯，请选择一个楼层。
    - 要关闭共享某个标签的灯，请选择一个标签。
7. _可选_：设置 **Transition**。
8. _可选_：要让灯闪烁，请打开 **Additional options** 并设置 **Flash**。
   - 仅当所选灯支持闪烁时，才会显示 **Flash**。
9. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Transition:
  description: 灯渐暗所需的时长（以秒为单位）。使用此选项可实现平滑渐暗，而不是立即关闭。
  required: false
Flash:
  description: 位于 **Additional options** 下。让灯在关闭前短暂闪烁，可选短闪或长闪。可用作视觉通知。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `light.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: light.turn_off
  target:
    entity_id: light.kitchen
{% endexample %}

这会关闭 `light.kitchen`。

### YAML 中的选项

{% options_yaml %}
transition:
  description: >
    灯渐暗所需的时长（以秒为单位）。使用此选项可平滑调暗，而不是立即关闭。
  type: integer
flash:
  description: >
    让灯在关闭前短暂闪烁。接受 `short` 或 `long`。
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- **关闭灯**动作适用于任何灯 {% term entity %}，例如灯泡、灯组、灯具或灯带。
- 如果灯已经处于关闭状态，调用此动作不会有任何效果。
- 并非所有灯都支持过渡效果或闪烁。Home Assistant 会静默跳过设备无法处理的选项。
- 要撤销此动作，请使用 [打开灯](/home-assistant/actions/light.turn_on/)。要通过一次调用在开和关之间切换灯的状态，请使用 [切换灯](/home-assistant/actions/light.toggle/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 动作：电影之夜结束时轻柔渐暗

让卧室的灯在五秒内渐暗，这比瞬间熄灭更适合作为电影的收尾方式。

- **动作**：关闭灯
  - **目标**：卧室的灯
  - **过渡**：`5` 秒

{% details "YAML example for a gentle fade-out" %}

{% example %}
action: |
  action: light.turn_off
  target:
    entity_id: light.bedroom
  data:
    transition: 5
{% endexample %}

{% enddetails %}

### 动作：关闭某个楼层上的所有灯

以楼层而非特定实体为目标，Home Assistant 会将其解析为该楼层上的所有灯。

- **动作**：关闭灯
  - **目标**：一楼

{% details "YAML example for turning off every light on a floor" %}

{% example %}
action: |
  action: light.turn_off
  target:
    floor_id: ground_floor
{% endexample %}

{% enddetails %}

### 自动化：日出时关闭门廊灯

太阳升起时自动关闭门廊灯。在你已经上床睡觉或出门上班后，不再浪费电力。

- **触发器**：日出
- **动作**：关闭灯
  - **目标**：门廊灯

{% details "YAML example for a sunrise porch light off" %}

{% example %}
automation: |
  alias: "Porch light off at sunrise"
  triggers:
    - trigger: sun.sunrise
  actions:
    - action: light.turn_off
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

### 自动化：家中无人时关闭所有灯

当最后一个人离开家时，关闭家中所有的灯。这是一种无需费心即可节能的简单方法。

- **触发器**：地理位�置区域占用已清空
  - **地理位�置区域**：Home (`zone.home`)
- **动作**：关闭灯
  - **目标**：所有灯（按标签）

{% details "YAML example for turning off all lights when nobody is home" %}

{% example %}
automation: |
  alias: "Lights off when everyone leaves"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: light.turn_off
      target:
        label_id: all_lights
{% endexample %}

{% enddetails %}

### 自动化：睡前渐暗

在晚上 11 点，让客厅里的所有灯在十秒内渐暗。这比拨动开关更能平静地结束一天。

- **触发器**：时间：23:00
- **动作**：关闭灯
  - **目标**：客厅
  - **过渡**：`10` 秒

{% details "YAML example for a bedtime fade-out" %}

{% example %}
automation: |
  alias: "Bedtime fade-out"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: light.turn_off
      target:
        area_id: living_room
      data:
        transition: 10
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
