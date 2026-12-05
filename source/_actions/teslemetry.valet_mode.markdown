---
title: "设置代客泊车模式"
action: teslemetry.valet_mode
domain: teslemetry
description: "为车辆开启或关闭代客泊车模式。"
related_actions:
  - teslemetry.speed_limit
  - teslemetry.navigation_gps_request
---

**Teslemetry: Set valet mode**（设置代客泊车模式）动作为您的 Tesla 车辆开启或关闭代客泊车模式。代客泊车模式会限制车辆的速度和功率，锁上手套箱和前备箱，并隐藏个人数据，让您可以放心地把钥匙交给泊车员。

您可以用它在特定情况下自动开启代客泊车模式，例如当车辆到达餐厅或酒店时，并在您返回时将其关闭。

{% include actions/ui_header.md %}

要在自动化或脚本中设置代客泊车模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Teslemetry: Set valet mode**。
6. 选择要控制的 **车辆**。
7. 打开 **启用** 以激活代客泊车模式，或关闭以停用它。
8. 输入 4 位 **PIN 码**。
9. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Vehicle:
  description: 要控制的车辆。
Enable:
  description: 开启或关闭代客泊车模式。
PIN:
  description: 用于启用或停用代客泊车模式的 4 位代码。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `teslemetry.valet_mode`。一个基本示例如下：

{% example %}
action: |
  action: teslemetry.valet_mode
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    enable: true
    pin: 1234
{% endexample %}

这将激活代客泊车模式，并使用 PIN 码 `1234` 进行保护。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要控制的车辆的 ID。
  required: true
  type: string
enable:
  description: >
    开启或关闭代客泊车模式。
  required: true
  type: boolean
pin:
  description: >
    用于启用或停用代客泊车模式的 4 位代码（1000 到 9999）。
  required: true
  type: integer
{% endoptions_yaml %}

## 请注意

- PIN 码必须是介于 1000 和 9999 之间的 4 位数字。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
