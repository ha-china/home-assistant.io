---
title: "调度电池功率"
action: teslemetry.dispatch_battery_power
domain: teslemetry
description: "以设定的功率在设定的时间内对 Powerwall 进行充电或放电。"
related_actions:
  - teslemetry.resume_battery_operation
  - teslemetry.time_of_use
---

**Teslemetry: Dispatch battery power**（调度电池功率）动作以设定的功率在设定的时间内对 Tesla 能源站点的 Powerwall 进行充电或放电。如果该能源站点已[配对为本地控制](/home-assistant/integrations/teslemetry/#local-powerwall-control)，则会首先通过本地网络直接发送到您的 Powerwall，当无法连接到您的 Powerwall 时再通过 Teslemetry 发送。否则，将通过 Teslemetry 发送。

您可以用它来在一段时间内直接控制电池，例如在需求响应事件期间向电网放电，或在电价为负时从电网充电。

{% include actions/ui_header.md %}

要从自动化或脚本中调度电池功率：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Teslemetry: Dispatch battery power**。
6. 选择要控制的 **Energy site**。
7. 输入以瓦为单位的 **Power**。正值放电，负值充电。
8. 输入以秒为单位的 **Duration**。
9. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Energy site:
  description: 要控制的能源站点。
Power:
  description: 要保持的电池功率，单位为瓦。正值放电，负值充电。
Duration:
  description: 保持该功率的时长，单位为秒。结束后，Powerwall 会自行恢复正常运行。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `teslemetry.dispatch_battery_power`。一个基本示例如下：

{% example %}
action: |
  action: teslemetry.dispatch_battery_power
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    power: -5000
    duration: 1800
{% endexample %}

这会以 5 kW 的功率为电池充电 30 分钟，然后 Powerwall 会恢复正常运行。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要控制的能源站点的 ID。
  required: true
  type: string
power:
  description: >
    要保持的电池功率，单位为瓦。正值放电，负值充电。
  required: true
  type: integer
duration:
  description: >
    保持该功率的时长，单位为秒（1 到 86400）。结束后，Powerwall 会自行恢复正常运行。
  required: true
  type: integer
{% endoptions_yaml %}

## 了解更多

- 新的调用会替换上一次调用的功率和时长。
- 要在时长结束前结束调度，请使用 [Resume battery operation](/home-assistant/actions/teslemetry.resume_battery_operation/) 动作。
- 您的 Powerwall 仍会应用其自身的备用储备和电网限制，因此电池实际达到的功率可能低于请求的功率。
- 该动作需要支持电池调度的 Powerwall 固件。在较旧的固件上，该动作会失败并显示相应错误。
- 如果您的 Powerwall 在本地网络上拒绝了请求，Home Assistant 会显示该错误，并且不会再次通过 Teslemetry 发送请求。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
