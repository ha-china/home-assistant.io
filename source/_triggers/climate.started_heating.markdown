---
title: "恒温器开始制热"
trigger: climate.started_heating
domain: climate
description: "当一个或多个恒温器开始制热时触发。"
related_triggers:
  - climate.started_cooling
  - climate.started_drying
  - climate.hvac_mode_changed
---

**恒温器开始制热**触发器在恒温器{% term entity %}开始主动制热后触发。此触发器监测的是 `hvac_action` 属性，而不是 HVAC 模式。恒温器可以被设置为**制热**模式，但如果当前温度已达到目标温度，它可能仍处于空闲状态。只有当恒温器真正开始产生热量时，触发器才会触发。

使用此触发器可以对主动制热的开始做出反应，例如打开风扇来分配暖空气，或关闭窗帘以保持热量。

{% include triggers/ui_header.md %}

要在自动化中使用**恒温器开始制热**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择恒温器所在的区域（例如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**恒温器开始制热**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制当目标为多个恒温器时触发器的行为。
7. 在**至少持续**下，设置恒温器必须保持制热状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个恒温器时，控制触发器何时触发：

    - **每个**（默认）：任何一个目标恒温器开始制热时都会触发。
    - **第一个**：仅当一组中的第一个开始制热时触发。
    - **全部**：仅在所有目标恒温器都在制热后才触发。
  required: false
For at least:
  description: 恒温器必须保持制热状态多长时间后触发器才触发。默认为零（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**恒温器开始制热**写作 `climate.started_heating`。一个基本示例如下：

{% example %}
trigger: |
  trigger: climate.started_heating
  target:
    entity_id: climate.living_room
{% endexample %}

每当 `climate.living_room` 开始主动制热时，此触发器都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个恒温器时，控制触发器何时触发：

    - `each`（默认）：任何一个目标恒温器开始制热时都会触发。
    - `first`：仅当第一个恒温器开始制热时触发。
    - `all`：仅在所有目标恒温器都在制热后才触发。
  required: false
  type: string
  default: each
for:
  description: |
    恒温器必须保持制热状态多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:10` 表示仅在恒温器已制热 10 秒后才触发，这有助于避免短暂制热周期导致的误触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 背景知识

- 此触发器监测的是 `hvac_action` 属性，而不是 HVAC 模式。气候实体必须正在主动产生热量，而不仅仅是被设置为制热模式。
- 当 `hvac_action` 变为**制热中**时，此触发器会触发。
- 使用此触发器可以对实际的制热活动做出反应，而不仅仅是设备被设置为制热模式。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当第一个恒温器开始制热时关闭窗帘

当客厅区域的第一个恒温器开始制热并持续制热至少 2 分钟时，关闭所有窗帘以帮助保持热量并提高效率。延迟可防止窗帘在短暂制热周期内关闭，而以第一个恒温器为触发条件可避免多次关闭窗帘。

- **触发器**：恒温器开始制热
  - **目标**：客厅区域
  - **触发条件**：第一个
  - **至少持续**：2 分钟
- **动作**：关闭窗帘（cover）

{% details "YAML example for closing blinds when heating starts" %}

{% example %}
automation: |
  alias: "Close blinds when heating"
  triggers:
    - trigger: climate.started_heating
      target:
        area_id: living_room
      options:
        behavior: first
        for: "00:02:00"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_blinds
{% endexample %}

{% enddetails %}

### 自动化：当所有恒温器都在制热时打开风扇

当卧室区域的所有恒温器都开始制热时，以低速打开吊扇，帮助将暖空气分配到整个房间。等待所有恒温器制热可确保整个区域都在被加热后再启动空气循环。

- **触发器**：恒温器开始制热
  - **目标**：卧室区域
  - **触发条件**：全部
- **动作**：打开风扇

{% details "YAML example for running fans when all thermostats heat" %}

{% example %}
automation: |
  alias: "Run fans when all thermostats heating"
  triggers:
    - trigger: climate.started_heating
      target:
        area_id: bedroom
      options:
        behavior: all
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bedroom_ceiling
      data:
        percentage: 30
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
