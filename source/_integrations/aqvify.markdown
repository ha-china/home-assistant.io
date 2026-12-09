---
description: 在 Home Assistant 中设置 Aqvify 设备的说明。
ha_release: 2026.7
ha_domain: aqvify
related:
  - url: https://www.aqvify.com/
    title: Aqvify 网站
  - url: https://app.aqvify.com/
    title: Aqvify 用户账户
---

**Aqvify** {% term integration %} 集成允许用户通过[官方公共 API](https://public.aqvify.com/swagger/index.html) 集成他们的 [Aqvify](https://www.aqvify.com) 水井和水箱传感器。

## 使用场景

- 监测水井中的水位，并根据这些传感器数值触发自动化（automation）。

{% include integrations/config_flow.md %}

## 支持的功能

**Aqvify** {% term integration %} 集成支持以下实体（entity）：

### 传感器

目前支持从不同角度测量井水水位的传感器。有关数值的确切含义，请参阅 Aqvify 的文档。

- **仪表值**：此指标通常表示从地表到井中水面的距离。
- **水位**：此指标通常表示从井底或水箱底部到水面的距离。
- **储存水量**：水井或水箱中的可用水量。
- **温度**：某些传感器探头除压力传感器外还包含温度传感器。此实体在 UI 中[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

## 自动化示例

通过以下自动化示例开始使用：

### 当井中水位低于限制值时发送通知

{% details "Example YAML configuration" %}

{% example %}
automation: |
  alias: "Notify when water level is below 15 meters from ground surface"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.water_level
      below: -15.0
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_phone
      data:
        message: "Low water level in well."
{% endexample %}

{% enddetails %}

## 数据更新

该集成每 5 分钟轮询一次 API 以获取设备数据，每 30 分钟轮询一次前一小时汇总的数值。这些轮询间隔旨在符合 Aqvify API 的速率限制，同时提供及时的更新。

## 故障排除

### 无法设置设备

要解决此问题，请尝试以下步骤：

1. 确保您的 Home Assistant 已连接到互联网。
2. 确保您输入了正确的 API 密钥。
3. 确保制造商的应用程序可以看到该设备。

### 安装过程顺利，但看不到我的设备

请确保设备可以通过制造商的应用程序查看和控制。
如果不能，请检查设备的电源和网络连接，并参阅制造商的文档。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
