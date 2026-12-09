---
title: "加湿器正在加湿"
condition: humidifier.is_humidifying
domain: humidifier
description: "测试一个或多个加湿器是否正在加湿。"
related_conditions:
  - humidifier.is_on
  - humidifier.is_drying
  - humidifier.is_mode
---

当加湿器{% term entity %}正在主动向空气中增加水分时，**加湿器正在加湿**条件通过。已开启的加湿器不一定持续运行。当达到目标湿度后它会暂停，只有当空气再次变干时才会恢复。使用**加湿器正在加湿**来确认设备处于活跃的加湿循环中，而不仅仅是已通电并处于空闲状态。

当您针对多个加湿器时，条件的**条件通过条件**选项控制检查结果的组合方式。您可以要求任意一个目标加湿器正在加湿，也可以要求所有加湿器都在加湿。

{% include conditions/ui_header.md %}

要在自动化中使用**加湿器正在加湿**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择您要检查的内容。在**按目标**下（参见[目标](#targets)），选择您的加湿器所在的区域（例如卧室或客厅）。您也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**加湿器正在加湿**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制针对多个加湿器时检查的行为方式。
7. 在**至少持续**下，设置加湿器必须已持续加湿多长时间条件才通过。保持为零则立即通过。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当针对多个加湿器时，控制结果的组合方式。选择**任意**表示只要至少一个目标加湿器正在加湿即通过，或选择**全部**表示只有所有目标加湿器都在加湿时才通过。默认为**任意**。
For at least:
  description: 加湿器必须已持续加湿多长时间条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**加湿器正在加湿**表示为 `humidifier.is_humidifying`。一个基本示例如下：

{% example %}
condition: |
  condition: humidifier.is_humidifying
  target:
    entity_id: humidifier.bedroom
{% endexample %}

当卧室加湿器正在主动向空气中增加水分时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当针对多个加湿器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    加湿器必须已持续加湿多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 谨记

- 如果加湿器已达到目标湿度并处于空闲状态，它可能已开启但并未加湿。如果您只关心设备是否通电，请使用[加湿器已开启](/home-assistant/conditions/humidifier.is_on/)。
{% include conditions/unavailable_targets.md entities="humidifiers" %}
- 此条件仅适用于处于加湿循环中的设备。对于正在主动去除水分的除湿机，请改用[加湿器正在除湿](/home-assistant/conditions/humidifier.is_drying/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在加湿器活跃时运行空气净化器

当确认卧室加湿器处于活跃的加湿循环中时，同时打开空气净化器。这使两个设备在活跃循环期间一起运行，而不会在加湿器空闲时运行净化器。

- **触发器**：时间模式
  - **分钟**：`/5`
- **条件**：加湿器正在加湿
  - **目标**：卧室加湿器
- **动作**：打开风扇
  - **目标**：卧室净化器

{% details "与加湿器同时运行净化器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Run purifier while humidifier is active"
  triggers:
    - trigger: time_pattern
      minutes: "/5"
  conditions:
    - condition: humidifier.is_humidifying
      target:
        entity_id: humidifier.bedroom
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bedroom_purifier
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
