---
title: "风扇已开启"
condition: fan.is_on
domain: fan
description: "测试一个或多个风扇是否处于开启状态。"
related_conditions:
  - fan.is_off
---

**风扇已开启**条件适用于仅当风扇已经在运行时自动化才应继续的场景。可使用它来避免重复动作、在通风之后再执行其他操作，或根据房间是否已有空气流通来分支自动化。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下（参见 [目标](#targets)），选择要检查的风扇。你也可以选择区域、楼层、设备或标签。
5. 从该目标显示的条件中，选择 **风扇已开启**。
6. 在 **条件通过如果** 下（参见 [行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置风扇必须已开启多长时间。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当指定多个风扇为目标时，控制是 **任意** 目标风扇必须开启，还是 **全部** 目标风扇必须开启。
  required: false
For at least:
  description: 风扇必须已开启多长时间，条件才通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `fan.is_on`。基本示例如下：

{% example %}
condition: |
  condition: fan.is_on
  target:
    entity_id: fan.office
  options:
    behavior: any
    for: "00:15:00"
{% endexample %}

当 `fan.office` 已开启 15 分钟时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当指定多个风扇为目标时，控制是 `any` 还是 `all` 目标风扇必须开启。
  required: false
  type: string
  default: any
for:
  description: 风扇必须已开启多长时间，条件才通过。接受如 `00:05:00` 表示五分钟的时长字符串。有关所有可接受格式的列表，请参阅 [自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="fans" %}
- 要检查相反状态，请使用 [风扇已关闭](/home-assistant/conditions/fan.is_off/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：当风扇运行时窗户打开则发送提醒

如果卧室风扇运行时窗户打开，你可能希望收到提醒，以便决定是否继续使用风扇。

- **触发器**：状态变化：窗户变为打开
- **条件**：风扇已开启
  - **目标**：卧室风扇
  - **条件通过如果**：任意
  - **至少持续**：00:00:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "窗户与风扇提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Bedroom window opened while fan runs"
  triggers:
    - trigger: state
      entity_id: binary_sensor.bedroom_window
      to: "on"
  conditions:
    - condition: fan.is_on
      target:
        entity_id: fan.bedroom
      options:
        behavior: any
        for: "00:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The bedroom window is open and the fan is still running."
{% endexample %}

{% enddetails %}

### 自动化：仅在办公室风扇已运行后才降下百叶窗

如果办公室已经热到风扇开启的程度，你可以在阳光变强时也降下百叶窗。

- **触发器**：状态变化
  - **实体**：太阳
  - **变为**：在地平线上方
- **条件**：风扇已开启
- **目标**：办公室风扇
- **条件通过如果**：任意
- **至少持续**：00:10:00
- **动作**：关闭窗帘

{% details "办公室遮阳例程的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lower office blinds when fan is already running"
  triggers:
    - trigger: state
      entity_id: sun.sun
      to: above_horizon
  conditions:
    - condition: fan.is_on
      target:
        entity_id: fan.office
      options:
        behavior: any
        for: "00:10:00"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.office_blinds
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
