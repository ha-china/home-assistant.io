---
title: "设置速度限制"
action: teslemetry.speed_limit
domain: teslemetry
description: "开启或关闭车辆的速度限制。"
related_actions:
  - teslemetry.valet_mode
  - teslemetry.navigation_gps_request
---

**Teslemetry: 设置速度限制**动作可为您的 Tesla 车辆开启或关闭速度限制模式（Speed Limit Mode）。启用后，它会限制车辆的最高速度。该设置受 4 位 PIN 码保护。

您可以在某些情况下用它来限制车辆的速度，例如当较年轻或较新的驾驶员借用车辆时。

{% include actions/ui_header.md %}

要在自动化或脚本中设置速度限制：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Teslemetry: 设置速度限制**。
6. 选择要控制的 **车辆**。
7. 打开 **启用** 以激活速度限制，或关闭以停用它。
8. 输入 4 位 **PIN** 码。
9. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Vehicle:
  description: 要控制的车辆。
Enable:
  description: 开启或关闭速度限制。
PIN:
  description: 用于启用或禁用速度限制的 4 位代码。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `teslemetry.speed_limit`。一个基本示例如下：

{% example %}
action: |
  action: teslemetry.speed_limit
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    enable: true
    pin: 1234
{% endexample %}

这将激活速度限制，并使用 PIN 码 `1234` 对其进行保护。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要控制的车辆的 ID。
  required: true
  type: string
enable:
  description: >
    开启或关闭速度限制。
  required: true
  type: boolean
pin:
  description: >
    用于启用或禁用速度限制的 4 位代码（1000 到 9999）。
  required: true
  type: integer
{% endoptions_yaml %}

## 了解更多

- PIN 码必须是介于 1000 和 9999 之间的 4 位数字。
- 要关闭速度限制，您必须提供开启它时所使用的相同 PIN 码。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
