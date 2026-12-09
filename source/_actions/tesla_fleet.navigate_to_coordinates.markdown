---
title: "导航到坐标"
action: tesla_fleet.navigate_to_coordinates
domain: tesla_fleet
description: "将车辆的导航设置为指定的纬度和经度。"
related_actions:
  - tesla_fleet.navigate_to_destination
---

**导航到坐标**动作会将纬度和经度发送到您的 Tesla 车辆的导航系统。当您需要精确位置而非地址时，请使用此动作。

{% include actions/ui_header.md %}

要从自动化或脚本发送目的地：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Tesla Fleet: Navigate to coordinates**。
6. 选择要发送目的地的 **车辆**。
7. 通过在地图上选取位置来设置 **位置**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Vehicle:
  description: 要发送目的地的车辆。
Location:
  description: 要导航到的位置，以纬度和经度表示。在地图上选取它。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `tesla_fleet.navigate_to_coordinates`。一个基本示例如下：

{% example %}
action: |
  action: tesla_fleet.navigate_to_coordinates
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    gps:
      latitude: -27.9699373
      longitude: 153.4081865
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要发送目的地的车辆的 ID。
  required: true
  type: string
gps:
  description: >
    要导航到的位置，以包含 `latitude` 和 `longitude`（单位为度）的映射表示。
  required: true
  type: map
{% endoptions_yaml %}

## 了解更多

- 如有需要，车辆会被唤醒，并且需要 **Vehicle Commands** 权限范围。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：离开公司时导航回家

当您离开公司地理区域（zone）时，将您的家庭位置发送到汽车，以便您上车时导航已准备就绪。

- **触发器**：地理区域（zone）：您离开公司地理区域
- **动作**：导航到坐标，使用您的家庭地理区域的位置

{% details "离开公司时导航回家的 YAML 示例" %}

{% example %}
automation: |
  alias: "Navigate home when leaving work"
  triggers:
    - trigger: zone
      entity_id: person.alex
      zone: zone.work
      event: leave
  actions:
    - action: tesla_fleet.navigate_to_coordinates
      data:
        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        gps:
          latitude: "{{ state_attr('zone.home', 'latitude') }}"
          longitude: "{{ state_attr('zone.home', 'longitude') }}"
{% endexample %}

{% enddetails %}

### 自动化：电量低时导航到充电站

当电池电量低于 20% 时，将您首选充电站的位置发送到汽车。充电站位置是您单独创建的[地理区域（zone）](/home-assistant/integrations/zone/)。

- **触发器**：数值状态：电池电量传感器低于 20
- **动作**：导航到坐标，使用您的充电站地理区域的位置

{% details "电量低时导航到充电站的 YAML 示例" %}

{% example %}
automation: |
  alias: "Navigate to charger when battery is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_tesla_battery_level
      below: 20
  actions:
    - action: tesla_fleet.navigate_to_coordinates
      data:
        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        gps:
          latitude: "{{ state_attr('zone.charger', 'latitude') }}"
          longitude: "{{ state_attr('zone.charger', 'longitude') }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
