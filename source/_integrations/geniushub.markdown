---
description: 将 Genius Hub 与 Home Assistant 集成的说明。
ha_release: 0.92
ha_domain: geniushub
---

**Genius Hub** {% term integration %} 将 Home Assistant 与您的 Genius Hub 供暖/生活热水（CH/DHW）系统连接起来，包括其区域、设备和问题。

它使用 [geniushub](https://pypi.org/project/geniushub-client/) 客户端库，该库提供与 v1 API 兼容的数据，但_可能_与官方 Web App 的数据不完全一致。

## 前提条件

您可以通过云端 API 或本地 API 来配置该集成。

- **云端 API**：需要从 [my.geniushub.co.uk](https://my.geniushub.co.uk/) 获取的 **hub token**。
- **本地 API**：需要您在 [geniushub.co.uk/app](https://www.geniushub.co.uk/) 使用的**用户名**和**密码**。

本地 API 是非官方的，但速度更快、功能更多，而云端 API 则较慢。

{% include integrations/config_flow.md %}

### 区域

您的 Genius Hub 控制的每个区域将以下列实体之一呈现：

- `Climate` 实体，用于**散热器**和**湿式地暖**区域，以及
- `Water heater` 实体，用于**热水温度**区域，以及
- `Switch` 实体，用于**开/关**区域

不支持**分组**区域。

目前不支持修改区域计划，但实体可以切换到/切换出使用计划的 geniushub 模式。

由于 Genius Hub 与 Home Assistant 架构之间的差异（例如，Home Assistant 没有**足迹**模式），存在一些限制——如需此功能，请使用下方的动作。

并非所有 Genius Hub 功能都可以通过标准的 Home Assistant 控件使用，因此其中一些功能通过集成专属的动作提供。这些动作允许您更改区域的模式（包括**足迹**模式）、在设定的持续时间内覆盖区域的设定点，以及在设定的持续时间内覆盖开关。详情请参阅下方的动作列表。

### 温控和生活热水实体

温控和生活热水实体将报告其当前温度、设定点和模式；其他属性（例如，占用状态）可通过其状态属性获取（参见下方示例）。Genius Hub 模式将按如下方式报告/设置：

|    GH 模式    | HA 操作 | HA 预设 |
| :-----------: | :----------: | :-------: |
|    **Off**    |     Off      |    N/A    |
|   **Timer**   |     Heat     |   None    |
| **Override**  |     Heat     |   Boost   |
| **Footprint** |     Heat     | Activity  |

**足迹**模式仅适用于带有房间传感器的**散热器**区域。

### 开关实体

开关实体将报告其状态；其他属性可通过其状态属性获取。目前，HA 开关没有模式/预设，因此 Home Assistant 的 `state` 将*报告*为：

- **Override** \ **On** 时为 `On`，以及
- 其他情况下为 `Off`（注意：区域仍可能处于“开启”状态，例如，使用 **Timer** 模式时）

注意：如果您通过 Home Assistant 的 Web 界面将开关实体设为 `Off`，它将恢复为 **Timer** 模式——这可能不是您期望的行为。

单个智能插座尚未作为开关提供——您可以为每个智能插座创建一个区域作为变通方法。

### 设备

您的 Genius Hub 控制的每个设备将以下列实体之一呈现：

- 带有百分比电量的 `Sensor` 实体，适用于任何带电池的设备（例如，Genius 阀门），或
- 带有开/关状态的 `Binary sensor` 实体，适用于任何作为开关的设备（例如，智能插座、DCR）

此类实体将报告其主状态和 `assigned_zone`。如果使用选项 1 直接轮询 Hub（见下文），则还可以使用一些额外的状态属性，例如 `last_comms`（上次通信时间）。

### 问题

有三个 `Sensor` 实体将指示**错误**、**警告**和**信息**问题的数量。

每个此类实体都有一个状态属性，其中包含此类问题的列表，可用于自动化等。例如：

```yaml
- alias: "GeniusHub Error Alerts"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.geniushub_errors
      above: 0
  actions:
    - action: notify.pushbullet_notifier
      data:
        title: "Genius Hub has errors"
        message: >-
          Genius Hub has the following {{ states('sensor.geniushub_errors') }} errors:
          {{ state_attr('sensor.geniushub_errors', 'error_list') }}
```

当您在度假时，此警报可能有助于查看供暖系统是否被开启！

```yaml
- alias: "GeniusHub CH State Change Alert"
  triggers:
    - trigger: state
      entity_id: binary_sensor.dual_channel_receiver_2_1
  actions:
    - action: notify.pushbullet_notifier
      data:
        title: "Warning: CH State Change!"
        message: >-
          {{ trigger.to_state.attributes.friendly_name }} has changed
          from {{ trigger.from_state.state }} to {{ trigger.to_state.state }}.
```

{% include integrations/actions.md %}

## 状态属性

许多区域/设备属性可通过相应实体的状态属性获取。例如，对于由**散热器**派生的 `Climate` 实体（注意 'status'）：

```json
{
  "status": {
    "type": "radiator",
    "mode": "off",
    "temperature": 19,
    "occupied": False,
    "override": {
      "duration": 0,
      "setpoint": 16
    }
  }
}
```

... 以及对于由 **Genius 阀门**派生的 `Sensor` 实体（注意 'state'）：

```json
{
  "state": {
    "set_temperature": 4.0,
    "measured_temperature": 20.030000686645508,
    "setback": 3.5,
    "wakeup_interval": 450
  }
}
```

这些数据可以在自动化等场景中通过值模板访问。例如：

```yaml
value_template: "{{ state_attr('water_heater.genius_zone_2', 'status').override.setpoint }}"
```

在带有房间传感器的**散热器**区域的特定情况下：

```yaml
value_template: "{{ state_attr('climate.genius_zone_12', 'status').occupied }}"
```
