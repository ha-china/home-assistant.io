---
description: Traccar Server 集成的文档。
ha_release: 2024.2
ha_domain: traccar_server
---

Traccar 使用 GPS 进行追踪，支持超过 1500 种不同类型的设备。您可以使用 Traccar Server 集成与您自己的 [Traccar Server](https://www.traccar.org/server/) 通信，该服务器也可以作为 [Home Assistant 附加组件](https://my.home-assistant.io/redirect/supervisor_addon/?addon=a0d7b954_traccar)使用。

{% tip %}
正在寻找如何在 Home Assistant 中通过 webhook 设置 Traccar Client 的文档？请参阅 [Traccar Client](/home-assistant/integrations/traccar/) 集成文档。
{% endtip %}

{% include integrations/config_flow.md %}

## 事件

Traccar Server 集成的选项允许您定义想要监听的事件列表。这些事件将作为[事件](/home-assistant/docs/configuration/events/)发送到 Home Assistant。

所有事件都会以 `traccar_` 为前缀，后跟事件名称的 snake_case 形式。
例如：

- `deviceMoving` 在 Home Assistant 中将作为 `traccar_device_moving` 触发。
- `geofenceExit` 在 Home Assistant 中将作为 `traccar_geofence_exit` 触发。
- `alarm` 在 Home Assistant 中将作为 `traccar_alarm` 触发。

所有事件还将包含以下数据：

{% configuration_basic %}
Device ID:
  description: （`device_traccar_id`）这是事件所关联的设备 ID。
Device name:
  description: （`device_name`）这是事件所关联的设备名称。
Type:
  description: （`type`）这是事件的类型。
Server time:
  description: （`serverTime`）这是 Traccar Server 接收到事件的时间。
Attributes:
  description: （`attributes`）这是与事件相关的属性字典。
{% endconfiguration_basic %}

{% details "Example" %}

```json
{
    "device_traccar_id": 24,
    "device_name": "My Device",
    "type": "alarm",
    "serverTime": "1970-01-01T00:00:00.000Z",
    "attributes": {
      "custom_attribute": "value"
    },
}
```

{% enddetails %}

## 设备

Traccar Server 集成会为 Traccar Server 中注册的每个至少有过一次位置更新的设备创建设备。

这些设备在 Home Assistant 中的表示将关联[实体（entity）](#entities)，您可以在[自动化](/home-assistant/docs/automation)、[脚本](/home-assistant/docs/script/)中使用它们，并在您的[仪表盘](/home-assistant/dashboards)上显示。

## 实体

Traccar Server 集成将创建以下域的实体：

- [Binary Sensor](/home-assistant/integrations/binary_sensor)
- [Device Tracker](/home-assistant/integrations/device_tracker)
- [Sensor](/home-assistant/integrations/sensor)

有关每个实体的更多详细信息，请参阅以下章节。

### Binary Sensor - Motion

Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 [binary_sensor](/home-assistant/integrations/binary_sensor) 实体，以显示 Traccar Server 报告的运动状态。

此实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

{% configuration_basic %}
Name:
  description: 传感器的名称将设置为您在 Traccar Server 中为其命名的名称，后跟“Motion”。如果您的设备名为“Millennium Falcon”，则此实体将命名为“Millennium Falcon Motion”。
Entity ID:
  description: 这将是名称的 slug 化版本。
Unique ID:
  description: 这将是设备在 Traccar Server 中的唯一 ID，后跟 `position_attributes_motion`。
State:
  description: 如果 Traccar Server 报告设备正在移动，则此状态为 `Moving`，否则为 `Stopped`。
{% endconfiguration_basic %}

此实体没有任何属性。

### Binary Sensor - Status

Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 [binary_sensor](/home-assistant/integrations/binary_sensor) 实体，以显示 Traccar Server 报告的状态。

此实体默认禁用。

{% configuration_basic %}
Name:
  description: 传感器的名称将设置为您在 Traccar Server 中为其命名的名称，后跟“Status”。如果您的设备名为“Millennium Falcon”，则此实体将命名为“Millennium Falcon Status”。
Entity ID:
  description: 这将是名称的 slug 化版本。
Unique ID:
  description: 这将是设备在 Traccar Server 中的唯一 ID，后跟 `device_status`。
State:
  description: 如果 Traccar Server 报告设备在线，则此状态为 `Online`；如果报告设备离线，则为 `Offline`；如果不确定，则为 `Unknown`。
{% endconfiguration_basic %}

此实体没有任何属性。

### Device Tracker

Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 [device tracker](/home-assistant/integrations/device_tracker) 实体。

{% configuration_basic %}
Name:
  description: 设备追踪器的名称将设置为您在 Traccar Server 中为其命名的名称。
Entity ID:
  description: 这将是设备追踪器名称的 slug 化版本。
Unique ID:
  description: 这将是设备追踪器在 Traccar Server 中的唯一 ID。
State:
  description: 作为设备追踪器，其状态将为 `home` 或 `not_home`。
{% endconfiguration_basic %}

{% details "Attributes" %}

除了您可以在 Traccar Server 集成选项中定义的自定义属性之外，设备追踪器实体还将具有以下属性：

{% configuration_basic %}
Category:
  description: 设备在 Traccar 中的类别（如果已定义）。
Traccar ID:
  description: 设备在 Traccar 中的 ID。
Tracker:
  description: 只是一个值为 `traccar_server` 的字符串。
{% endconfiguration_basic %}

{% enddetails %}

### Sensor - Address

Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 [sensor](/home-assistant/integrations/sensor) 实体，以显示 Traccar Server 报告的地址。

此实体默认禁用。

{% configuration_basic %}
Name:
  description: 传感器的名称将设置为您在 Traccar Server 中为其命名的名称，后跟 Address。如果您的设备名为“Millennium Falcon”，则此实体将命名为“Millennium Falcon Address”。
Entity ID:
  description: 这将是名称的 slug 化版本。
Unique ID:
  description: 这将是设备在 Traccar Server 中的唯一 ID，后跟 `position_address`。
State:
  description: 这将是 Traccar Server 报告的地址，如果未配置地理检测，则此状态为 unknown`。
{% endconfiguration_basic %}

此实体没有任何属性。

### Sensor - Altitude

Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 [sensor](/home-assistant/integrations/sensor) 实体，以显示 Traccar Server 报告的海拔高度。

此实体默认禁用。

{% configuration_basic %}
Name:
  description: 传感器的名称将设置为您在 Traccar Server 中为其命名的名称，后跟 Altitude。如果您的设备名为“Millennium Falcon”，则此实体将命名为“Millennium Falcon Altitude”。
Entity ID:
  description: 这将是名称的 slug 化版本。
Unique ID:
  description: 这将是设备在 Traccar Server 中的唯一 ID，后跟 `position_altitude`。
State:
  description: 这将是以米为单位的海拔高度。如果需要，您可以在实体选项中选择其他单位。
{% endconfiguration_basic %}

此实体没有任何属性。

### Sensor - Battery

Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 [sensor](/home-assistant/integrations/sensor) 实体，以显示 Traccar Server 报告的剩余电池电量百分比。

此实体默认禁用。

{% configuration_basic %}
Name:
  description: 传感器的名称将设置为您在 Traccar Server 中为其命名的名称，后跟 Battery。如果您的设备名为“Millennium Falcon”，则此实体将命名为“Millennium Falcon Battery”。
Entity ID:
  description: 这将是名称的 slug 化版本。
Unique ID:
  description: 这将是设备在 Traccar Server 中的唯一 ID，后跟 `position_attributes.batteryLevel`。
State:
  description: 这将是被追踪设备报告的电池电量百分比（电量），如果设备没有电池，则此状态为 unknown。
{% endconfiguration_basic %}

此实体没有任何属性。

### Sensor - Geofence

Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 [sensor](/home-assistant/integrations/sensor) 实体，以显示 Traccar Server 报告的地理围栏。

此实体默认禁用。

{% configuration_basic %}
Name:
  description: 传感器的名称将设置为您在 Traccar Server 中为其命名的名称，后跟 Geofence。如果您的设备名为“Millennium Falcon”，则此实体将命名为“Millennium Falcon Geofence”。
Entity ID:
  description: 这将是名称的 slug 化版本。
Unique ID:
  description: 这将是设备在 Traccar Server 中的唯一 ID，后跟 `geofence_geofence`。
State:
  description: 这将是设备所在的地理围栏，如果您有重叠的地理围栏，它将显示 Traccar Server 报告的第一个地理围栏。
{% endconfiguration_basic %}

此实体没有任何属性。

### Sensor - Speed

Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 [sensor](/home-assistant/integrations/sensor) 实体，以显示 Traccar Server 报告的速度。

此实体默认禁用。

{% configuration_basic %}
Name:
  description: 传感器的名称将设置为您在 Traccar Server 中为其命名的名称，后跟 Speed。如果您的设备名为“Millennium Falcon”，则此实体将命名为“Millennium Falcon Speed”。
Entity ID:
  description: 这将是名称的 slug 化版本。
Unique ID:
  description: 这将是设备在 Traccar Server 中的唯一 ID，后跟 `position_speed`。
State:
  description: 这将是设备的速度，单位为节。如果需要，您可以在实体选项中选择其他单位。
{% endconfiguration_basic %}

此实体没有任何属性。

## 示例

您已经设置了集成，并且它已导入您的所有设备。接下来该做什么？以下是一些示例，展示了您可以使用 Traccar Server 集成提供的数据做些什么。

### 自动化

在本节中，您将找到一些示例自动化，帮助您开始使用 Traccar Server 集成。

#### 当设备进入地理围栏时执行某些操作

此自动化允许您在设备“Millennium Falcon”进入定义的地理围栏时执行某些操作。

{% blueprint_example blueprint="traccar_server/device_enter_geofence.yaml" %}

#### 当设备超速时执行某些操作

此自动化允许您在设备“Millennium Falcon”超过定义的速度时执行某些操作。

{% blueprint_example blueprint="traccar_server/device_speed_limit.yaml" %}
