---
title: "警告设备开始警报"
action: zha.warning_device_warn
domain: zha
description: "在 Zigbee 警告设备上启动警笛和频闪警报。"
related_actions:
  - zha.warning_device_squawk
---

使用此动作在 Zigbee 警告设备（例如警笛）上启动完整警报。设备会以声音向周围区域发出警报，并可选择在设定时长内闪烁频闪灯。您通过设备的 IEEE 地址来识别设备。一个常见用途是当您外出时，运动传感器检测到有人时鸣响警笛。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要从自动化或脚本中启动警报：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Zigbee Home Automation: Warning device starts alert**。
6. 设置设备，以及可选的模式、频闪、音量级别、时长和频闪细节。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
IEEE:
  description: 警告设备的 IEEE 地址。
Mode:
  description: 警告模式，用于设置警报声音的类型，取值 0 到 6。默认为 3。
  required: false
Strobe:
  description: 设备在警报期间是否同时闪烁频闪灯。使用 1 表示闪烁，0 表示仅声音。默认为 1。
  required: false
Level:
  description: 警笛的音量，取值 0（低）到 3（高）。默认为 2。
  required: false
Duration:
  description: 警报持续的时长（以秒为单位）。默认为 5 秒。
  required: false
Duty cycle:
  description: 每秒内频闪灯保持点亮的时间比例，取值 0 到 100，步长为 10。例如，40 表示点亮 0.4 秒、熄灭 0.6 秒。默认为 0。
  required: false
Intensity:
  description: 频闪灯的亮度，取值 0（低）到 3（高）。默认为 2。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `zha.warning_device_warn`。一个基本示例如下：

{% example %}
action: |
  action: zha.warning_device_warn
  data:
    ieee: "00:0d:6f:00:05:7d:2d:34"
    duration: 10
{% endexample %}

这会让警笛鸣响 10 秒。

### YAML 中的选项

{% options_yaml %}
ieee:
  description: 警告设备的 IEEE 地址。
  required: true
  type: string
mode:
  description: 警告模式，用于设置警报声音的类型，取值 0 到 6。默认为 3。
  required: false
  type: integer
strobe:
  description: 设备在警报期间是否同时闪烁频闪灯。使用 1 表示闪烁，0 表示仅声音。默认为 1。
  required: false
  type: integer
level:
  description: 警笛的音量，取值 0（低）到 3（高）。默认为 2。
  required: false
  type: integer
duration:
  description: 警报持续的时长（以秒为单位）。默认为 5 秒。
  required: false
  type: integer
duty_cycle:
  description: 每秒内频闪灯保持点亮的时间比例，取值 0 到 100，步长为 10。默认为 0。
  required: false
  type: integer
intensity:
  description: 频闪灯的亮度，取值 0（低）到 3（高）。默认为 2。
  required: false
  type: integer
{% endoptions_yaml %}

## 谨记

- 如果模式和频闪都设置为 0，则时长将被忽略，且不会发生任何事情。
- 每种模式的具体声音取决于设备。

{% include actions/more_examples.md %}

### 自动化：外出时检测到运动则鸣响警笛

当运动传感器开启且家中无人时，鸣响警笛 30 秒。

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Sound the siren on motion while away"
    triggers:
      - trigger: state
        entity_id: binary_sensor.hallway_motion
        to: "on"
    conditions:
      - condition: zone.occupancy_is_not_detected
        options:
          zone: zone.home
    actions:
      - action: zha.warning_device_warn
        data:
          ieee: "00:0d:6f:00:05:7d:2d:34"
          duration: 30
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
