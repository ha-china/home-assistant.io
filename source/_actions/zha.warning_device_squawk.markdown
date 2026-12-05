---
title: "警报设备鸣叫"
action: zha.warning_device_squawk
domain: zha
description: "在 Zigbee 警报设备上发出一声短促的声音和闪光脉冲。"
related_actions:
  - zha.warning_device_warn
---

使用此动作可以让 Zigbee 警报设备（例如警笛）发出一种称为鸣叫（squawk）的短促脉冲。鸣叫是一声快速的蜂鸣和闪光，常用于确认系统已布防或撤防。您可以通过设备的 IEEE 地址来识别设备。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要在自动化或脚本中让警报设备鸣叫：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Zigbee Home Automation: Warning device squawk**。
6. 设置设备，以及可选的鸣叫模式、频闪和音量等级。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
IEEE:
  description: 警报设备的 IEEE 地址。
Mode:
  description: 鸣叫模式，用于设置设备发出的声音类型。默认为 0。
  required: false
Strobe:
  description: 设备在鸣叫期间是否同时闪烁频闪灯。使用 1 表示闪烁，0 表示仅发声。默认为 1。
  required: false
Level:
  description: 鸣叫的音量大小，从 0（低）到 3（高）。默认为 2。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `zha.warning_device_squawk`。一个基本示例如下：

{% example %}
action: |
  action: zha.warning_device_squawk
  data:
    ieee: "00:0d:6f:00:05:7d:2d:34"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
ieee:
  description: 警报设备的 IEEE 地址。
  required: true
  type: string
mode:
  description: 鸣叫模式，用于设置设备发出的声音类型，取值范围为 0 到 1。默认为 0。
  required: false
  type: integer
strobe:
  description: 设备在鸣叫期间是否同时闪烁频闪灯。使用 1 表示闪烁，0 表示仅发声。默认为 1。
  required: false
  type: integer
level:
  description: 鸣叫的音量大小，从 0（低）到 3（高）。默认为 2。
  required: false
  type: integer
{% endoptions_yaml %}

## 了解更多

- 当设备已经在运行活动警报时，鸣叫不会产生任何效果。
- 每种模式对应的具体声音取决于设备本身。

{% include actions/stuck.md %}

{% include actions/related.md %}
