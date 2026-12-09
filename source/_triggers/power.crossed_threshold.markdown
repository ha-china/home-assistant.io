---
title: "功率越过阈值"
trigger: power.crossed_threshold
domain: power
description: "当一个或多个功率值越过阈值时触发。"
related_triggers:
  - power.changed
---

**功率越过阈值**（Power crossed threshold）触发器会在功率读数越过您定义的阈值区域（进入或离开）时触发。您可以检测读数何时高于某个数值、低于某个数值、进入某个范围或离开某个范围。

当越过的那一刻很重要时，请使用**功率越过阈值**，例如当电器开始消耗明显功率时、当洗衣机完成洗涤时，或当电路负载进入需要关注的范围时。

当您针对多个实体时，触发器的**触发时机**（Trigger when）选项控制其何时触发。

{% include triggers/ui_header.md %}

要在自动化中使用**功率越过阈值**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当…时**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**（By target）下（参见[目标](#targets)），选择您的功率传感器所在的区域。您也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**功率越过阈值**。
6. 在**阈值类型**下，配置读数必须越过的区域才能触发触发器：
   - 选择**高于**或**低于**并输入一个数值，当读数越过该数值时触发。
   - 选择**在范围内**并输入下限和上限，当读数从外部进入该范围时触发。
   - 选择**在范围外**并输入下限和上限，当读数离开该范围时触发。
   - 对于每个选项，您可以输入固定的功率值、选择传感器或数字实体，或选择用户创建的[数字辅助元素](/home-assistant/integrations/input_number/)作为阈值。
7. 在**触发时机**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标传感器的行为方式。默认为**每个**。
8. 在**至少持续**下，设置读数必须超过阈值多长时间后触发器才触发。保持为零则立即触发。
9. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Threshold type:
  description: |
    控制哪些阈值越过会触发触发器：

    - **高于**（不含边界）：当读数越过并严格高于阈值时触发。读数等于阈值时不视为越过。
    - **低于**（不含边界）：当读数越过并严格低于阈值时触发。读数等于阈值时不视为越过。
    - **在范围内**（含边界）：当读数越过进入该范围时触发。读数等于任一边界时视为在范围内。
    - **在范围外**（不含边界）：当读数越过离开该范围时触发。读数等于任一边界时仍视为在范围内。

    对于每种模式，您可以输入固定的功率值，或引用传感器实体、数字实体，或用户创建的[数字辅助元素](/home-assistant/integrations/input_number/)。
Trigger when:
  description: |
    当针对多个实体时，控制触发器何时触发：

    - **每个**：每当任何目标实体越过阈值时触发。
    - **第一个**：仅在第一次越过时触发。
    - **全部**：仅在所有目标实体都越过阈值后触发。

    这对应于 YAML 中的 `behavior` 字段。默认为**每个**。
  required: false
For at least:
  description: 读数必须超过阈值多长时间后触发器才触发。例如，设置为 `0:05:00` 表示等待 5 分钟后再运行自动化。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**功率越过阈值**称为 `power.crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: power.crossed_threshold
  target:
    entity_id: sensor.washing_machine_power
  options:
    threshold:
      type: below
      value:
        number: 3
        unit_of_measurement: "W"
{% endexample %}

只要洗衣机功率读数越过并低于 3 W，就会触发。

要在读数离开正常工作范围时触发：

{% example %}
trigger: |
  trigger: power.crossed_threshold
  target:
    entity_id: sensor.main_power
  options:
    threshold:
      type: outside
      value_min:
        number: 500
        unit_of_measurement: "W"
      value_max:
        number: 3500
        unit_of_measurement: "W"
{% endexample %}

只要主功率读数越过并离开 500 W 到 3500 W 的范围，就会触发。

要使用用户创建的 {% term helper %} 作为动态阈值（无需编辑自动化即可调整）：

{% example %}
trigger: |
  trigger: power.crossed_threshold
  target:
    entity_id: sensor.ev_charger_power
  options:
    threshold:
      type: above
      value:
        entity: input_number.high_power_alert_threshold
    behavior: first
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    定义触发触发器的阈值越过的映射：

    - `type: above`（不含边界）：设置一个最小值。当读数越过并严格高于 `value` 时触发。读数等于 `value` 时不视为越过。`value` 可以提供 `number` 和 `unit_of_measurement`（用于字面功率值），或 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
    - `type: below`（不含边界）：设置一个最大值。当读数越过并严格低于 `value` 时触发。读数等于 `value` 时不视为越过。`value` 可以提供 `number` 和 `unit_of_measurement`（用于字面功率值），或 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（含边界）：定义一个范围。当读数越过进入该范围时触发。读数等于任一边界时视为在范围内。提供 `value_min` 和 `value_max`，每个都可以提供 `number` 和 `unit_of_measurement`（用于字面功率值），或 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
    - `type: outside`（不含边界）：定义一个范围外区域。当读数越过离开该范围时触发。读数等于任一边界时仍视为在范围内。提供 `value_min` 和 `value_max`，每个都可以提供 `number` 和 `unit_of_measurement`（用于字面功率值），或 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。

    使用字面数字时，请添加 `unit_of_measurement`，并使用支持的功率单位之一。

    支持的单位有 `mW`、`W`、`kW`、`MW`、`GW`、`TW` 和 `BTU/h`。
  required: true
  type: map
behavior:
  description: |
    当针对多个实体时，控制触发器何时触发：

    - `each`（默认）：每当任何目标实体越过阈值时触发。
    - `first`：仅在第一次越过阈值时触发。
    - `all`：仅在所有目标实体都越过阈值后触发。
  required: false
  type: string
  default: each
for:
  description: |
    读数必须超过阈值多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示等待 5 分钟后触发器才运行。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="power sensor" example="sensor.washing_machine_power" %}

{% include triggers/behavior.md %}

## 良好实践

- 当您关心读数越过某个数值或范围边界的那一刻时，请使用**功率越过阈值**。如果您想对每次匹配的读数变化做出反应，请使用[功率变化](/home-assistant/triggers/power.changed/)。
- 支持的阈值可以使用固定值、具有功率设备类别的传感器、具有功率设备类别的数字实体，或来自[数字输入集成](/home-assistant/integrations/input_number/)的用户创建的 {% term helper %}。
- 支持的功率单位有 `mW`、`W`、`kW`、`MW`、`GW`、`TW` 和 `BTU/h`。
- 如果目标实体处于 `unknown` 或 `unavailable` 状态，在它重新报告有效的功率值之前，无法参与触发。
- 此触发器适用于具有功率设备类别的传感器。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：洗衣机完成时发送通知

当洗衣机功率越过并低于 3 W 并保持 5 分钟时，发送通知，让您知道洗涤周期已完成。

- **触发器**：功率越过阈值
  - **目标**：洗衣机功率传感器
  - **阈值类型**：低于 3 W
  - **至少持续**：00:05:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a washing machine finished notification" %}

{% example %}
automation: |
  alias: "Notify when the washing machine finishes"
  triggers:
    - trigger: power.crossed_threshold
      target:
        entity_id: sensor.washing_machine_power
      options:
        threshold:
          type: below
          value:
            number: 3
            unit_of_measurement: "W"
        for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The washing machine cycle is finished."
{% endexample %}

{% enddetails %}

### 自动化：加热器开始消耗高功率时打开警示灯

当空间加热器功率读数越过并高于 1500 W 时，打开警示灯，以便轻松注意到负载。

- **触发器**：功率越过阈值
  - **目标**：空间加热器功率传感器
  - **阈值类型**：高于 1500 W
- **动作**：打开灯
  - **目标**：light.high_load_warning

{% details "YAML example for a high-load heater warning" %}

{% example %}
automation: |
  alias: "Turn on warning light when heater power gets high"
  triggers:
    - trigger: power.crossed_threshold
      target:
        entity_id: sensor.space_heater_power
      options:
        threshold:
          type: above
          value:
            number: 1500
            unit_of_measurement: "W"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.high_load_warning
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
