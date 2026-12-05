---
title: "取消配对传感器"
action: guardian.unpair_sensor
domain: guardian
description: "从阀门控制器中移除已配对的传感器。"
related_actions:
  - guardian.pair_sensor
  - guardian.upgrade_firmware
---

**Elexa Guardian: Unpair sensor**（取消配对传感器）动作会从 Guardian 阀门控制器中移除一个已配对的传感器。

当您想从自动化或脚本中移除漏水传感器而不是手动取消配对时，这个功能非常实用，例如当您将传感器移动到另一个位置时。

{% include actions/ui_header.md %}

要从自动化或脚本中取消传感器的配对：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Elexa Guardian: Unpair sensor**。
6. 选择要从中移除传感器的 **Valve controller**，并输入传感器的 **UID**。
7. 选择 **Save**。
此动作不支持目标。在用户界面中，系统不会提示您选择区域、实体或标签。您需要通过 **Valve controller** 选项来选择阀门控制器。
### 用户界面中的选项

{% options_ui %}
Valve controller:
  description: 要从中移除传感器的阀门控制器。
  required: true
UID:
  description: 印在传感器底部的唯一设备 ID。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `guardian.unpair_sensor`。一个基本示例如下：

{% example %}
action: |
  action: guardian.unpair_sensor
  data:
    device_id: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
    uid: "5410EC688BCF"
{% endexample %}

这会将具有给定 UID 的传感器从所选阀门控制器中取消配对。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要从中移除传感器的阀门控制器设备的 ID。
  required: true
  type: string
uid:
  description: >
    印在传感器底部的唯一设备 ID。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
