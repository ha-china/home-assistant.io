---
title: 触发警报 webhook
action: unifiprotect.trigger_alarm_webhook
domain: unifiprotect
description: "触发一个 UniFi Protect 警报管理器（Alarm Manager）的 webhook 触发器。"
---

通过此动作，您可以触发 UniFi Protect 警报管理器（Alarm Manager）中的 webhook 触发器，从而运行使用该触发器的警报。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **触发警报 webhook**。
6. 填写各字段，然后选择 **保存**。

### UI 中的选项

{% options_ui %}
NVR:
  description: 要发送 webhook 的 UniFi Protect NVR。
  required: true
Trigger ID:
  description: webhook 触发器的 ID，如警报管理器中所示。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `unifiprotect.trigger_alarm_webhook`。一个基本示例如下：

{% example %}
action: |
  action: unifiprotect.trigger_alarm_webhook
  data:
    config_entry_id: 1234567890abcdef1234567890abcdef
    trigger_id: 0b6c5a2e-9d3f-4c1a-8e7b-2f4d6a8c1e3b
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: UniFi Protect NVR 的配置条目 ID。
  required: true
  type: string
trigger_id:
  description: webhook 触发器的 ID，如警报管理器中所示。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 只有管理员才能使用此动作。
- 与其他 UniFi Protect 动作不同，此动作在仅 API 密钥模式下也可用。
- UniFi Protect 并不总是拒绝未知的触发器 ID，因此拼写错误可能会静默失败。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：房屋布防为离家模式时启动 Protect 警报

当 Home Assistant 警报布防为离家模式时触发警报管理器触发器，例如让所有摄像头开始录像。

- **触发器**：状态改变：家庭警报变为 _离家布防_
- **动作**：触发警报 webhook

{% details "离家布防时触发触发器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start Protect alarm when armed away"
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home_alarm
      to: "armed_away"
  actions:
    - action: unifiprotect.trigger_alarm_webhook
      data:
        config_entry_id: 1234567890abcdef1234567890abcdef
        trigger_id: 0b6c5a2e-9d3f-4c1a-8e7b-2f4d6a8c1e3b
{% endexample %}

{% enddetails %}

### 自动化：夜间开门时发出提示音

夜间前门打开时触发警报管理器触发器，例如在提示音设备上播放声音。

- **触发器**：状态改变：前门变为 _打开_
- **条件**：时间：22:00 之后，06:00 之前
- **动作**：触发警报 webhook

{% details "夜间开门时触发触发器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Chime when the front door opens at night"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  conditions:
    - condition: time
      after: "22:00:00"
      before: "06:00:00"
  actions:
    - action: unifiprotect.trigger_alarm_webhook
      data:
        config_entry_id: 1234567890abcdef1234567890abcdef
        trigger_id: 7d1e4b9a-2c6f-4a8e-b3d5-9f0a1c2e4b6d
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
