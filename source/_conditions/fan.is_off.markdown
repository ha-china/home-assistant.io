---
title: "风扇已关闭"
condition: fan.is_off
domain: fan
description: "测试一个或多个风扇是否已关闭。"
related_conditions:
  - fan.is_on
---

**风扇已关闭**条件适用于自动化仅当风扇未运行时才应继续的场景。使用它可以避免重复发送停止命令、防止夜间产生不必要的噪音，或仅在风扇当前处于关闭状态时才启动风扇。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择你要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择你要检查的风扇。你也可以选择区域、楼层、设备或标签。
5. 从该目标显示的条件中，选择 **风扇已关闭**。
6. 在 **条件通过如果** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置风扇必须已关闭多长时间。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当定位多个风扇时，控制是 **任意** 目标风扇必须关闭，还是 **全部** 目标风扇必须关闭。
  required: false
For at least:
  description: 风扇必须已关闭多长时间，条件才会通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件引用为 `fan.is_off`。基本示例如下：

{% example %}
condition: |
  condition: fan.is_off
  target:
    entity_id: fan.living_room
  options:
    behavior: any
    for: "00:30:00"
{% endexample %}

当 `fan.living_room` 已关闭 30 分钟时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当定位多个风扇时，控制是 `any` 还是 `all` 目标风扇必须关闭。
  required: false
  type: string
  default: any
for:
  description: 风扇必须已关闭多长时间，条件才会通过。接受时长字符串，如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="fans" %}
- 要检查相反的状态，请使用[风扇已开启](/home-assistant/conditions/fan.is_on/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在卧室风扇当前关闭时启动它

这样可避免在就寝自动化运行时重复发送相同的命令。

- **触发器**：时间：22:00
- **条件**：风扇已关闭
- **目标**：卧室风扇
- **条件通过如果**：任意
- **至少持续**：00:00:00
- **动作**：开启风扇

{% details "就寝时启动风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start bedroom fan at bedtime if needed"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: fan.is_off
      target:
        entity_id: fan.bedroom
      options:
        behavior: any
        for: "00:00:00"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bedroom
{% endexample %}

{% enddetails %}

### 自动化：仅在风扇已关闭后才关闭露台门

如果你在晚上使用全屋风扇，你可能希望仅在风扇已关闭一段时间后才关闭露台门。

- **触发器**：时间：23:00
- **条件**：风扇已关闭
- **目标**：客厅风扇
- **条件通过如果**：任意
- **至少持续**：00:15:00
- **动作**：关闭窗帘

{% details "关闭露台门窗帘的 YAML 示例" %}

{% example %}
automation: |
  alias: "Close patio cover after fan stops"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: fan.is_off
      target:
        entity_id: fan.living_room
      options:
        behavior: any
        for: "00:15:00"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.patio_door
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
