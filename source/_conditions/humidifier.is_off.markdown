---
title: "加湿器已关闭"
condition: humidifier.is_off
domain: humidifier
description: "测试一个或多个加湿器是否已关闭。"
related_conditions:
  - humidifier.is_on
  - humidifier.is_humidifying
  - humidifier.is_drying
---

**加湿器已关闭**条件在某个加湿器{% term entity %}当前处于关闭状态时通过。你可以用它来防止自动化执行只有在设备已开启时才有意义的动作，也可以在应当运行的加湿器被遗忘关闭时发送提醒。

当你将多个加湿器设为目标时，条件的**条件通过如果**选项控制检查如何组合结果。你可以要求任意一个目标加湿器处于关闭状态，或要求全部加湿器都处于关闭状态。

{% include conditions/ui_header.md %}

要在自动化中使用**加湿器已关闭**：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个已有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择你要检查的内容。在**按目标**下（参见[目标](#targets)），选择你的加湿器所在的区域（例如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**加湿器已关闭**。
6. 在**条件通过如果**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制当目标为多个加湿器时检查的行为方式。
7. 在**至少持续**下，设置加湿器在条件通过前必须已关闭多长时间。将其保留为零即可立即通过。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个加湿器时，控制结果如何组合。选择**任意**，只要至少有一个目标加湿器处于关闭状态即可通过；选择**全部**，只有所有目标加湿器都处于关闭状态时才通过。默认值为**任意**。
For at least:
  description: 加湿器在条件通过前必须连续关闭多长时间。默认值为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**加湿器已关闭**称为 `humidifier.is_off`。一个基本示例如下：

{% example %}
condition: |
  condition: humidifier.is_off
  target:
    entity_id: humidifier.bedroom
{% endexample %}

当卧室加湿器当前处于关闭状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个加湿器时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    加湿器在条件通过前必须连续关闭多长时间。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受的格式列表，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="humidifiers" %}
- 若要以加湿器处于开启状态作为自动化门槛，请改用[加湿器已开启](/home-assistant/conditions/humidifier.is_on/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：如果加湿器仍然关闭，发送就寝提醒

在工作日的 22:30，检查卧室加湿器是否被遗忘关闭。如果是，则发送提醒，以便你在睡前将其开启。

- **触发器**：时间：22:30
- **条件**：时间
  - **星期几**：星期一、星期二、星期三、星期四、星期五
- **条件**：加湿器已关闭
  - **目标**：卧室加湿器
  - **条件通过如果**：任意
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "就寝加湿器提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Bedtime reminder if humidifier is off"
  triggers:
    - trigger: time
      at: "22:30:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
    - condition: humidifier.is_off
      target:
        entity_id: humidifier.bedroom
      options:
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The bedroom humidifier is off.
          Switch it on before you sleep.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
