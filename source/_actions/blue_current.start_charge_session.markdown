---
title: "开始充电会话"
action: blue_current.start_charge_session
domain: blue_current
description: "在 Blue Current 充电桩上启动一个新的充电会话。"
---

使用此动作在您的某个 Blue Current 充电桩上启动一个新的充电会话。您可以选择提供一张充电卡 ID，以使用特定卡片启动会话。

这在自动化中非常实用，例如，当更便宜的夜间电价开始时，自动为您的汽车充电。

{% include actions/ui_header.md %}

要从自动化或脚本中启动充电会话：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Blue Current: Start charge session**。
6. 选择要在其上启动会话的 **Device**。可选地，设置 **Charging card ID**。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要在其上启动会话的 Blue Current 充电桩。
  required: true
Charging card ID:
  description: 用于启动会话的充电卡 ID。未提供时不使用充电卡。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `blue_current.start_charge_session`。一个基本示例如下：

{% example %}
action: |
  action: blue_current.start_charge_session
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
{% endexample %}

这将在所选充电桩上启动一个不使用充电卡的充电会话。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要在其上启动会话的 Blue Current 充电桩。
  required: true
  type: string
charging_card_id:
  description: >
    用于启动会话的充电卡 ID。未提供时，
    不使用充电卡。
  required: false
  type: string
{% endoptions_yaml %}

## 需要了解的信息

- 当您不提供充电卡 ID 时，会话将在不使用充电卡的情况下启动。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：夜间电价开始时开始充电

当更便宜的夜间电价开始时，在您的充电桩上启动一个充电会话。

- **Trigger**: State changed
  - **Entity**: Night tariff sensor
  - **To**: On
- **Action**: Blue Current: Start charge session

{% details "YAML example for starting a charge session at night" %}

{% example %}
automation: |
  alias: "Start charging at night rate"
  triggers:
    - trigger: state
      entity_id: binary_sensor.night_tariff
      to: "on"
  actions:
    - action: blue_current.start_charge_session
      data:
        device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
