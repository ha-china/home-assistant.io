---
title: "恒温器开始除湿"
trigger: climate.started_drying
domain: climate
description: "当一个或多个恒温器开始除湿时触发。"
related_triggers:
  - climate.started_heating
  - climate.started_cooling
  - climate.hvac_mode_changed
---

**恒温器开始除湿**触发器在恒温器{% term entity %}开始主动除湿后触发。此触发器监测的是 `hvac_action` 属性，而不是 HVAC 模式。恒温器可以被设置为**除湿（Dry）**模式，但如果当前湿度已达到目标值，它可能仍处于空闲状态。只有当恒温器真正开始除湿过程时，触发器才会触发。

使用此触发器可以对主动除湿的开始做出反应，例如关闭窗户以防止更多潮湿空气进入，或打开额外的通风设备以帮助去除湿气。

{% include triggers/ui_header.md %}

要在自动化中使用**恒温器开始除湿**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当（When）**部分，选择**添加触发器**。
4. 选择要监测的对象。在**按目标（By target）**下（参见[目标](#targets)），选择恒温器所在的区域（例如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**恒温器开始除湿**。
6. 在**触发条件（Trigger when）**下（参见[行为](#behavior-with-multiple-targets)），选择**每个（Each）**、**第一个（First）**或**全部（All）**，以控制当目标为多个恒温器时触发器的行为。
7. 在**至少持续（For at least）**下，设置恒温器必须保持除湿状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个恒温器时，控制触发器何时触发：

    - **每个（Each）**（默认）：只要任意一个目标恒温器开始除湿就触发。
    - **第一个（First）**：仅当一组中的第一个开始除湿时触发。
    - **全部（All）**：仅在所有目标恒温器都在除湿后才触发。
  required: false
For at least:
  description: 恒温器必须保持除湿状态多长时间后触发器才触发。默认为零（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**恒温器开始除湿**写作 `climate.started_drying`。一个基本示例如下：

{% example %}
trigger: |
  trigger: climate.started_drying
  target:
    entity_id: climate.living_room
{% endexample %}

每当 `climate.living_room` 开始主动除湿时，此触发器就会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个恒温器时，控制触发器何时触发：

    - `each`（默认）：只要任意一个目标恒温器开始除湿就触发。
    - `first`：仅当第一个恒温器开始除湿时触发。
    - `all`：仅在所有目标恒温器都在除湿后才触发。
  required: false
  type: string
  default: each
for:
  description: |
    恒温器必须保持除湿状态多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:10` 表示仅在恒温器已除湿 10 秒后才触发，这有助于避免短暂的除湿周期导致的误触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 此触发器监测的是 `hvac_action` 属性，而不是 HVAC 模式。气候实体必须正在主动除湿，而不仅仅是被设置为除湿模式。
- 当 `hvac_action` 变为**除湿（Drying）**时，此触发器触发。
- 使用此触发器可以对实际的除湿活动做出反应，而不仅仅是设备被设置为除湿模式。
- 除湿模式通常用于降低湿度，而不会显著改变温度。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当第一个恒温器开始除湿时关闭窗户

当客厅区域的第一个恒温器开始除湿并持续至少 30 秒时，关闭所有电动窗户，以防止更多潮湿空气进入并增加系统负担。短暂的延迟可确保系统已稳定，而在第一个恒温器上触发可避免多次关闭窗户。

- **触发器**：恒温器开始除湿
  - **目标**：客厅区域
  - **触发条件**：第一个（First）
  - **至少持续**：30 秒
- **动作**：关闭卷帘（cover）

{% details "开始除湿时关闭窗户的 YAML 示例" %}

{% example %}
automation: |
  alias: "Close windows when drying"
  triggers:
    - trigger: climate.started_drying
      target:
        area_id: living_room
      options:
        behavior: first
        for: "00:00:30"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_window
{% endexample %}

{% enddetails %}

### 自动化：当所有恒温器都在除湿时打开风扇

当所有具备除湿功能的恒温器都已开始除湿时，打开通风风扇以帮助更快地去除湿气。这会等到每个目标恒温器都在除湿后才启动风扇，以获得最佳效果。

- **触发器**：恒温器开始除湿
  - **目标**：具备除湿功能的恒温器（按标签）
  - **触发条件**：全部（All）
- **动作**：打开风扇

{% details "所有恒温器除湿时运行风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Run fans when all thermostats drying"
  triggers:
    - trigger: climate.started_drying
      target:
        label_id: drying_thermostats
      options:
        behavior: all
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.basement_ventilation
      data:
        percentage: 70
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
