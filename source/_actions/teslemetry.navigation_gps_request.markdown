---
title: "导航到坐标"
action: teslemetry.navigation_gps_request
domain: teslemetry
description: "将车辆的导航设置为指定的纬度和经度。"
related_actions:
  - teslemetry.set_scheduled_charging
  - teslemetry.set_scheduled_departure
  - teslemetry.valet_mode
---

**Teslemetry: Navigate to coordinates** 动作会使用纬度和经度坐标向您的 Tesla 车辆导航系统发送目的地。车辆将开始规划前往该位置的路线，就像您在车载屏幕上搜索该地点一样。

您可以通过自动化将目的地推送到车辆，例如在出发前将即将到来的日历预约地址发送到车辆，或者在点击按钮时开始导航回家。

{% include actions/ui_header.md %}

要从自动化或脚本发送目的地：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Teslemetry: Navigate to coordinates**。
6. 选择要发送目的地的 **Vehicle**。
7. 将 **Location** 设置为您要导航到的坐标。
8. _可选_：如果您要发送多个目的地，请设置 **Order**。
9. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Vehicle:
  description: 要发送目的地的车辆。
Location:
  description: 要导航到的位置，以纬度和经度表示。
Order:
  description: 发送多个目的地时，此目的地的顺序。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `teslemetry.navigation_gps_request`。一个基本示例如下：

{% example %}
action: |
  action: teslemetry.navigation_gps_request
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    gps:
      latitude: -27.9699373
      longitude: 153.4081865
{% endexample %}

这会将车辆的导航设置为给定的坐标。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要发送目的地的车辆 ID。
  required: true
  type: string
gps:
  description: >
    要导航到的位置，以包含 `latitude` 和 `longitude`（单位为度）的映射表示。
  required: true
  type: map
order:
  description: >
    发送多个目的地时，此目的地的顺序。
  required: false
  type: integer
  default: 1
{% endoptions_yaml %}

## 了解更多

- 车辆必须处于唤醒且在线状态才能接收目的地。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
