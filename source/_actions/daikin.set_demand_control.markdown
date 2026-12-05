---
title: "设置需求控制"
action: daikin.set_demand_control
domain: daikin
since: "2026.11"
description: "将设备的最大功率限制为其标称功率的百分比。"
---

使用此动作将设备的最大功率限制为其标称功率的百分比，例如在电价高峰时段降低功耗。并非所有 Daikin 设备都支持需求控制。在不支持的设备上，该动作会返回错误。此动作仅适用于支持需求控制的设备。

{% include actions/ui_header.md %}

要从自动化或脚本中设置需求控制：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在 **按类型** 下，选择 **Daikin AC** {% term integration %} 下的 **设置需求控制** {% term action %}。
6. 选择 **设备**，设置 **启用**，并根据需要配置 **最大功率** 和 **模式**。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Device:
  description: 要限制的 Daikin {% term device %}
  required: true
Enable:
  description: 是否应启用需求控制。
  required: true
Maximum power:
  description: 最大功率，以设备标称功率的百分比表示，范围为 40 到 100。默认为 100。仅在 **启用** 打开且 **模式** 为 **手动** 时使用。
  required: false
Mode:
  description: "需求控制模式。选择 **手动** 或 **自动**。默认为 **手动**。在 **自动** 模式下，设备自行管理限制，**最大功率** 不会生效。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `daikin.set_demand_control`。一个基本示例如下：

{% example %}
action: |
  action: daikin.set_demand_control
  data:
    device_id: 17159993ce512ff1794b6c1abc6f3df3
    en_demand: true
    max_pow: 40
{% endexample %}

这会将 {% term device %} `17159993ce512ff1794b6c1abc6f3df3` 的需求控制设置为标称功率的 40%。获取设备 ID 最简单的方法是先在 UI 中创建该动作，然后在动作上选择 **菜单** {% icon "mdi:dots-vertical" %} > **以 YAML 编辑**。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要限制的 Daikin {% term device %}
  required: true
  type: string
en_demand:
  description: 是否应启用需求控制。
  required: true
  type: boolean
max_pow:
  description: 最大功率，以设备标称功率的百分比表示，范围为 40 到 100。仅在 `en_demand` 为 `true` 且 `mode` 为 `manual` 时使用。
  type: integer
  required: false
  default: 100
mode:
  description: "需求控制模式。选择 `manual` 或 `auto`。在 `auto` 模式下，设备自行管理限制，`max_pow` 不会生效。"
  type: string
  required: false
  default: manual

{% endoptions_yaml %}

## 了解更多

- 此动作适用于 Daikin 气候设备。
- 如果多台室内机连接到一台室外机，室外机会自动选择限制最宽松的需求设置。例如，如果一台室内机设置为 80% 的容量限制，另一台设置为 50% 的容量限制，室外机将以最大 80% 的容量运行。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在高电价时段限制设备的最大功率

此示例假设 `binary_sensor.electricity_high_rate` 已存在，并在高电价时段开启。请将其替换为您的电价集成提供的实体，或您单独创建的实体。

- **触发器**：状态
  - **实体**：高电价信号（`binary_sensor.electricity_high_rate`）
  - **到**：开或关
- **动作**：如果-则
  - **如果**：高电价信号为开
  - **则**：设置需求控制
    - **设备**：Daikin 设备
    - **启用**：开
    - **最大功率**：40%
  - **否则**：设置需求控制
    - **设备**：Daikin 设备
    - **启用**：关

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Limit maximum AC power during high-rate periods"
    triggers:
      - trigger: state
        entity_id: binary_sensor.electricity_high_rate
        to:
          - "on"
          - "off"
    actions:
      - if:
          - condition: state
            entity_id: binary_sensor.electricity_high_rate
            state: "on"
        then:
          - action: daikin.set_demand_control
            data:
              device_id: "17159993ce512ff1794b6c1abc6f3df3"
              en_demand: true
              max_pow: 40
        else:
          - action: daikin.set_demand_control
            data:
              device_id: "17159993ce512ff1794b6c1abc6f3df3"
              en_demand: false
{% endexample %}

{% enddetails %}

### 自动化：在夜间限制设备的最大功率

- **触发器**：状态
  - **实体**：太阳（`sun.sun`）
  - **到**：地平线以下或地平线以上
- **动作**：如果-则
  - **如果**：太阳位于地平线以下
  - **则**：设置需求控制
    - **设备**：Daikin 设备
    - **启用**：开
    - **最大功率**：60%
  - **否则**：设置需求控制
    - **设备**：Daikin 设备
    - **启用**：关

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Limit the maximum power of the unit during the night"
    triggers:
      - trigger: state
        entity_id: sun.sun
        to:
          - "below_horizon"
          - "above_horizon"
    actions:
      - if:
          - condition: state
            entity_id: sun.sun
            state: "below_horizon"
        then:
          - action: daikin.set_demand_control
            data:
              device_id: "17159993ce512ff1794b6c1abc6f3df3"
              en_demand: true
              max_pow: 60
        else:
          - action: daikin.set_demand_control
            data:
              device_id: "17159993ce512ff1794b6c1abc6f3df3"
              en_demand: false
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
