---
title: "热水器已开启"
trigger: water_heater.turned_on
domain: water_heater
description: "当一个或多个热水器开启时触发，无论其运行模式如何。"
related_triggers:
  - water_heater.turned_off
  - water_heater.operation_mode_changed
---

**热水器已开启**（Water heater turned on）触发器在热水器{% term entity %}从关闭变为开启时触发。它不取决于热水器开启后使用哪种运行模式。当你想在热水加热重新激活时立即做出反应（例如启动循环泵或恢复正常计划）时，可以使用它。

当你针对多个热水器时，**触发时机**（Trigger when）选项控制自动化是为每台开启的热水器运行、仅为第一台运行，还是仅在所有目标热水器都开启后运行。

{% include triggers/ui_header.md %}

要在自动化中使用**热水器已开启**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**（When）部分，选择**添加触发器**。
4. 选择你要监控的对象。在**按目标**（By target）下（参见[目标](#targets)），选择热水器所在的区域，或选择设备、特定实体、楼层或标签。
5. 从该目标显示的触发器中，选择**热水器已开启**。
6. 在**触发时机**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
7. 在**至少持续**下，输入触发器触发前热水器必须保持开启的时长。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: |
    当针对多个热水器时，控制触发器何时触发：

    - **每个**（默认）：每当任何目标热水器开启时触发。
    - **第一个**：仅在第一个目标热水器开启时触发。
    - **全部**：仅在所有目标热水器都开启后触发。
  required: false
For at least:
  description: 触发器触发前热水器必须保持开启的时长。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**热水器已开启**表示为 `water_heater.turned_on`。一个基本示例如下：

{% example %}
trigger: |
  trigger: water_heater.turned_on
  target:
    entity_id: water_heater.utility_room
{% endexample %}

当 `water_heater.utility_room` 开启时触发。

要等待所有目标热水器都开启：

{% example %}
trigger: |
  trigger: water_heater.turned_on
  target:
    label_id: basement_water_heaters
  options:
    behavior: all
    for: "00:05:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当针对多个热水器时，控制触发器何时触发：

    - `each`（默认）：每当任何目标热水器开启时触发。
    - `first`：仅在第一个目标热水器开启时触发。
    - `all`：仅在所有目标热水器都开启后触发。
  required: false
  type: string
  default: each
for:
  description: >
    触发器触发前热水器必须保持开启的时长。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示等待 5 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 此触发器在热水器从关闭变为开启时触发，无论它恢复到 `eco`、`electric`、`heat_pump` 还是其他支持的模式。
- 如果你只需要对特定运行模式做出反应，请使用[热水器运行模式已更改](/home-assistant/triggers/water_heater.operation_mode_changed/)。
- `unavailable` 和 `unknown` 不算作此触发器的开启状态。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：热水器开启时启动循环

当热水器开启时，启动循环泵，以便附近的用水点更快获得热水。

- **触发器**：热水器已开启
  - **目标**：设备间热水器
- **动作**：开启开关

{% details "启动循环泵的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start recirculation when the water heater turns on"
  triggers:
    - trigger: water_heater.turned_on
      target:
        entity_id: water_heater.utility_room
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.hot_water_recirculation
{% endexample %}

{% enddetails %}

### 自动化：所有地下室热水器恢复开启时恢复正常运行模式

当所有目标热水器恢复开启并持续 5 分钟后，将它们切换到你的正常运行模式。

- **触发器**：热水器已开启
  - **目标**：地下室热水器
  - **触发时机**：全部
  - **至少持续**：00:05:00
- **动作**：设置热水器运行模式

{% details "恢复正常模式的 YAML 示例" %}

{% example %}
automation: |
  alias: "Restore water heater mode after startup"
  triggers:
    - trigger: water_heater.turned_on
      target:
        label_id: basement_water_heaters
      options:
        behavior: all
        for: "00:05:00"
  actions:
    - action: water_heater.set_operation_mode
      target:
        label_id: basement_water_heaters
      data:
        operation_mode: heat_pump
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
