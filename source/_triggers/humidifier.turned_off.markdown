---
title: "加湿器已关闭"
trigger: humidifier.turned_off
domain: humidifier
description: "在一个或多个加湿器关闭时触发。"
related_triggers:
  - humidifier.turned_on
  - humidifier.started_humidifying
  - humidifier.started_drying
---

**加湿器已关闭**触发器在加湿器{% term entity %}关闭后触发。使用它可以在设备关机的瞬间做出反应，无论是手动关闭、按计划关闭，还是因为达到目标湿度后设备自动断电。

当你针对多个加湿器时，**触发时机**选项控制触发器何时触发。你可以让它在任意一个目标加湿器首次关闭时触发，仅在所有目标加湿器都已关闭后触发，或者在它们中任意一个关闭的每次都触发。

{% include triggers/ui_header.md %}

要在自动化中使用**加湿器已关闭**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择你要监控的对象。在**按目标**下（参见[目标](#targets)），选择加湿器所在的区域（比如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**加湿器已关闭**。
6. 在**触发时机**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**首个**或**全部**，以控制针对多个加湿器时触发器的行为。
7. 在**至少持续**下，设置加湿器必须保持关闭多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当针对多个加湿器时，控制触发器何时触发：

    - **每个**（默认）：任意一个目标加湿器关闭时都会触发。
    - **首个**：仅当一组中的第一个关闭时触发。
    - **全部**：仅在所有目标加湿器都关闭后触发。
  required: false
For at least:
  description: 加湿器必须保持关闭多长时间后触发器才触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**加湿器已关闭**写作 `humidifier.turned_off`。一个基本示例如下：

{% example %}
trigger: |
  trigger: humidifier.turned_off
  target:
    entity_id: humidifier.bedroom
{% endexample %}

每当 `humidifier.bedroom` 从开启状态转换为关闭状态时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当针对多个加湿器时，控制触发器何时触发：

    - `each`（默认）：任意一个目标加湿器关闭时都会触发。
    - `first`：仅当一组中的第一个关闭时触发。
    - `all`：仅在所有目标加湿器都关闭后触发。
  required: false
  type: string
  default: each
for:
  description: |
    加湿器必须保持关闭多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示仅在加湿器保持关闭 5 分钟后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 触发器仅在加湿器从已知的有效状态转换时触发。从**不可用**或**未知**状态转换为关闭不计入。
- 要对相反的转换做出反应，请使用[加湿器已开启](/home-assistant/triggers/humidifier.turned_on/)。
- 将**加湿器已关闭**与 `all` 行为结合使用，可以仅在某个区域中的所有加湿器都停止后才执行操作。例如，当家中所有加湿器都关闭时发送一条通知。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：卧室加湿器意外关闭时发送提醒

如果卧室加湿器在夜间关闭，发送通知以便你检查是水用完了还是被误关了。

- **触发器**：加湿器已关闭
  - **目标**：卧室加湿器
  - **触发时机**：每个
  - **至少持续**：00:00:00
- **条件**：时间在 22:00 到 07:00 之间
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "夜间加湿器关闭提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Alert when bedroom humidifier turns off at night"
  triggers:
    - trigger: humidifier.turned_off
      target:
        entity_id: humidifier.bedroom
      options:
        behavior: each
        for: "00:00:00"
  conditions:
    - condition: time
      after: "22:00:00"
      before: "07:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Bedroom humidifier turned off."
{% endexample %}

{% enddetails %}

### 自动化：最后一个加湿器停止时关闭风扇

当家中所有加湿器都关闭时，同时关闭通风风扇，因为已经没有需要支持的对象了。

- **触发器**：加湿器已关闭
  - **目标**：所有加湿器（按标签）
  - **触发时机**：全部
  - **至少持续**：00:00:00
- **动作**：关闭风扇
  - **目标**：通风

{% details "所有加湿器停止时关闭风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off fan when all humidifiers off"
  triggers:
    - trigger: humidifier.turned_off
      target:
        label_id: all_humidifiers
      options:
        behavior: all
        for: "00:00:00"
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.ventilation
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
