---
description: 将 PAJ GPS 设备集成到 Home Assistant 的说明。
ha_release: 2026.6
ha_domain: paj_gps
---

**PAJ GPS** {% term integration %} 允许您将来自 <www.paj-gps.de> 的 PAJ GPS 设备接入您的 Home Assistant。

它提供实体（entity）用于追踪 PAJ GPS 设备的位置、监控其速度，以及检查电池供电设备的电池电量。

## 可能的使用场景

- 在 Home Assistant 的地图上追踪您的 PAJ GPS 设备的位置。
- 根据 PAJ GPS 设备的位置或状态创建自动化（例如，当汽车靠近时打开车库门）。
- 当设备电量不足时收到通知，以便在设备离线前为其充电。

## 支持的设备

所有与 PAJ GPS 云平台（<www.v2.finder-portal.com>）兼容的 PAJ GPS 设备都应能与此集成配合使用。
该集成使用 PAJ GPS 提供的官方 API，因此应与该 API 支持的所有设备兼容。
如果您在使用 PAJ GPS 设备时遇到任何问题，请报告。

## 前提条件

- 要使用此集成，您需要在 <www.v2.finder-portal.com> 上拥有一个账户，并且您的设备必须已正确配置并连接到该平台。
- 然后，您使用登录 <www.v2.finder-portal.com> 时相同的凭据对该集成进行身份验证。这些数据仅保存在您的 Home Assistant 中，用于生成 API 令牌。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
    description: "用于登录 <www.v2.finder-portal.com> 的电子邮件地址。"
Password:
    description: "用于登录 <www.v2.finder-portal.com> 的密码。"
{% endconfiguration_basic %}

## 支持的功能

PAJ GPS 集成提供以下实体。

### 设备追踪器

PAJ GPS {% term integration %} 将追踪您账户中注册的每台设备的位置。该集成为您的 PAJ GPS 设备提供实时 GPS 坐标（纬度和经度）。

### 传感器

- **速度**
  - **描述**：PAJ GPS 设备的当前速度（单位：km/h），由 GPS 模块报告。
- **电池电量**
  - **描述**：内置电池的 PAJ GPS 设备的剩余电量（0–100%）。由车辆电气系统供电的设备（如 OBD、USB 或硬接线追踪器）通常没有此传感器。
- **电压**
  - **描述**：PAJ GPS 设备电压传感器报告的电压，以伏特显示。

## 示例

使用自动化在装有 PAJ GPS 设备的汽车靠近时打开车库门：

{% example %}
automation: |
  alias: "Open garage door for the car"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.car_tracker
      options:
        zone: zone.home
  actions:
    - action: button.press
      target:
        entity_id: button.garage_door_open
{% endexample %}

当设备电量低于 25% 时发送通知：

{% example %}
automation: |
  alias: "Notify when PAJ GPS battery is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_tracker_battery
      below: 25
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_phone
      data:
        title: "Tracker battery low"
        message: "Please recharge your tracker soon."
{% endexample %}

## 数据更新

- 位置更新并非实时，取决于轮询间隔，因此接收设备位置或状态的更新可能会有轻微延迟（最多 30 秒）。

## 已知限制

- 该集成依赖 PAJ GPS 云 API，因此如果 API 或您的互联网连接出现问题，集成可能无法正常工作。
- PAJ GPS 设备也依赖 GPS 和蜂窝信号，因此如果设备处于信号较差的区域，位置更新可能不准确或延迟。
- 目前不支持 PAJ GPS 平台的警报，例如 SOS/紧急按钮、进入/离开地理围栏、移动和速度警报。
- 目前不支持 PAJ GPS 平台上提供的车队管理功能，例如行车日志。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
