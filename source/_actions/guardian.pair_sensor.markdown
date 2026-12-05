---
title: "配对传感器"
action: guardian.pair_sensor
domain: guardian
description: "将新的已配对传感器添加到阀门控制器。"
related_actions:
  - guardian.unpair_sensor
  - guardian.upgrade_firmware
---

**Elexa Guardian: 配对传感器** 动作会将新的已配对传感器添加到 Guardian 阀门控制器。

当您想通过自动化或脚本添加漏水传感器，而不是手动配对时，此功能非常实用，例如在安装新传感器时作为设置流程的一部分。

{% include actions/ui_header.md %}

要通过自动化或脚本配对传感器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Elexa Guardian: 配对传感器**。
6. 选择要添加传感器的 **阀门控制器**，并输入传感器的 **UID**。
7. 选择 **保存**。
此动作不支持目标。在用户界面中，系统不会提示您选择区域、实体或标签。您需要通过 **阀门控制器** 选项来选择阀门控制器。
### 用户界面中的选项

{% options_ui %}
Valve controller:
  description: 要添加传感器的阀门控制器。
  required: true
UID:
  description: 印在传感器底部的唯一设备 ID。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `guardian.pair_sensor`。一个基本示例如下：

{% example %}
action: |
  action: guardian.pair_sensor
  data:
    device_id: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
    uid: "5410EC688BCF"
{% endexample %}

这会将具有给定 UID 的传感器与所选的阀门控制器配对。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要添加传感器的阀门控制器设备的 ID。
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
