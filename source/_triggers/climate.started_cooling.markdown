---
title: "恒温器开始制冷"
trigger: climate.started_cooling
domain: climate
description: "当一个或多个恒温器开始制冷时触发。"
related_triggers:
  - climate.started_heating
  - climate.started_drying
  - climate.hvac_mode_changed
---

**恒温器开始制冷**触发器在恒温器{% term entity %}开始主动制冷后触发。此触发器监测的是 `hvac_action` 属性，而不是 HVAC 模式。恒温器可以被设置为**制冷**模式，但如果当前温度已达到目标温度，它可能仍处于空闲状态。只有当恒温器真正开始输出冷气时，触发器才会触发。

使用此触发器来响应主动制冷的开始，例如打开风扇来循环冷空气，或关闭窗帘遮挡热量。

当你针对多个恒温器时，**触发时机**选项控制触发器的触发方式。你可以让它在任意一个目标恒温器首次开始制冷时触发，也可以只在所有目标恒温器都已开始制冷后触发，或者在其中任意一个开始制冷时每次都触发。

{% include triggers/ui_header.md %}

要在自动化中使用**恒温器开始制冷**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个已有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择你要监测的对象。在**按目标**下（参见[目标](#targets)），选择恒温器所在的区域（例如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**恒温器开始制冷**。
6. 在**触发时机**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**首个**或**全部**，以控制针对多个恒温器时触发器的行为。
7. 在**至少持续**下，设置恒温器必须保持制冷状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: |
    当针对多个恒温器时，控制触发器的触发时机：

    - **每个**（默认）：任意一个目标恒温器开始制冷时都会触发。
    - **首个**：仅当组中第一个恒温器开始制冷时触发。
    - **全部**：仅在所有目标恒温器都开始制冷后触发。
  required: false
For at least:
  description: 恒温器必须保持制冷状态多长时间后触发器才触发。默认为零（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**恒温器开始制冷**写作 `climate.started_cooling`。一个基本示例如下：

{% example %}
trigger: |
  trigger: climate.started_cooling
  target:
    entity_id: climate.living_room
{% endexample %}

每当 `climate.living_room` 开始主动制冷时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当针对多个恒温器时，控制触发器的触发时机：

    - `each`（默认）：任意一个目标恒温器开始制冷时都会触发。
    - `first`：仅当第一个恒温器开始制冷时触发。
    - `all`：仅在所有目标恒温器都开始制冷后触发。
  required: false
  type: string
  default: each
for:
  description: |
    恒温器必须保持制冷状态多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:10` 表示仅在恒温器已制冷 10 秒后才触发，这有助于避免短暂制冷周期导致的误触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 此触发器监测的是 `hvac_action` 属性，而不是 HVAC 模式。气候实体必须正在主动输出冷气，而不仅仅是被设置为制冷模式。
- 当 `hvac_action` 变为**制冷中**时，此触发器会触发。
- 使用此触发器来响应实际的制冷活动，而不仅仅是设备被设置为制冷模式。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当第一个恒温器开始制冷时关闭百叶窗

当客厅区域的第一个恒温器开始制冷并持续制冷至少 1 分钟时，关闭所有百叶窗以遮挡阳光，帮助空调更高效地工作。延迟可避免在短暂制冷周期期间关闭百叶窗，而在第一个恒温器上触发则可避免重复关闭百叶窗。

- **触发器**：恒温器开始制冷
  - **目标**：客厅区域
  - **触发时机**：首个
  - **至少持续**：1 分钟
- **动作**：关闭遮盖物

{% details "开始制冷时关闭百叶窗的 YAML 示例" %}

{% example %}
automation: |
  alias: "Close blinds when cooling"
  triggers:
    - trigger: climate.started_cooling
      target:
        area_id: living_room
      options:
        behavior: first
        for: "00:01:00"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_blinds
{% endexample %}

{% enddetails %}

### 自动化：当所有恒温器都在制冷时打开风扇

当所有标记为主气候控制的恒温器都开始制冷时，打开吊扇以帮助将冷空气分布到整个房屋。这会等到每个目标恒温器都开始制冷后才启动风扇。

- **触发器**：恒温器开始制冷
  - **目标**：主恒温器（按标签）
  - **触发时机**：全部
- **动作**：打开风扇

{% details "所有恒温器制冷时运行风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Run fans when all thermostats cooling"
  triggers:
    - trigger: climate.started_cooling
      target:
        label_id: main_thermostats
      options:
        behavior: all
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.living_room_ceiling
      data:
        percentage: 50
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
