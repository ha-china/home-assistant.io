---
description: 将 Willow 植物监测传感器集成到 Home Assistant。
ha_release: '2026.10'
ha_domain: willow
---

**Willow** {% term integration %}（集成）允许您在 Home Assistant 中使用 Willow 传感器监测室内植物的健康状况。

Willow 传感器会定期采集环境和土壤测量数据，并将其上传到 Willow 云平台。Home Assistant 从 Willow 云服务获取这些信息，让您可以直观地查看植物状况，并根据传感器读数创建自动化。

该集成使用开源的 [pywillow](https://github.com/PlantWithWillow/pywillow) Python 库（可在 [PyPI](https://pypi.org/project/pywillow/) 上获取）与 Willow 云 API 通信。

## 支持的设备

该集成支持以下设备：

- Willow Sensor

## 前提条件

在设置该集成之前，您需要：

- 一个 Willow 账户。
- 至少一个已与您的账户配对的 Willow 传感器。
- 有效的互联网连接。

{% include integrations/config_flow.md %}

身份验证完成后，Home Assistant 会自动发现并为与您账户关联的所有 Willow 传感器创建实体（entity）。

## 支持的功能

每个 Willow 传感器在 Home Assistant 中提供以下传感器实体：

### 传感器

- **温度**：植物周围的环境温度。
- **湿度**：环境相对湿度。
- **水分**：土壤湿度水平。
- **照度**：以勒克斯（lux）为单位的光照强度。
- **电池电量**：传感器电池百分比。

## Willow 自动化示例

Willow 实体可以像其他 Home Assistant 传感器一样用于自动化和脚本中。例如，您可以创建一个自动化，在植物需要浇水时通知您。

{% include docs/paste_yaml_tip.md %}

### 自动化：土壤水分过低时通知

此示例在土壤水分水平低于 30 时创建一条持久通知。

{% details "YAML example for a low soil moisture notification" %}

{% example %}
automation: |
  alias: "Notify when soil moisture is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.ficus_moisture
      below: 30
  actions:
    - action: persistent_notification.create
      data:
        title: "Willow plant alert"
        message: "The soil moisture level is below 30. Your plant may need watering."
{% endexample %}

{% enddetails %}

## 数据更新

**Willow** 集成使用云{% term polling %}（轮询）大约每 15 分钟获取一次最新的传感器读数。

## 已知限制

- 运行需要云连接。
- Willow 平台中存储的历史传感器数据不会通过该集成公开。
- 如果 Willow 传感器离线，Home Assistant 会保留最后一次成功获取的数值，直到有新数据可用。


## 故障排除

### 传感器数据缺失

#### 症状

一个或多个 Willow 传感器在 Home Assistant 中停止更新。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 在 Willow 应用程序中确认传感器已连接。
2. 确认传感器有足够的电量。
3. 确认您的 Willow 账户可以访问该设备。
4. 从 **设置** > **设备与服务** 中重新加载该集成。

## 移除集成

该集成遵循标准的集成移除流程，无需额外的步骤。

{% include integrations/remove_device_service.md %}
