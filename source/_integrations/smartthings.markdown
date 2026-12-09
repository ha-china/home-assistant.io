---
description: 在 Home Assistant 中设置 SmartThings 的说明。
featured: true
ha_release: 0.87
ha_domain: smartthings
---

[SmartThings](https://www.samsung.com/smartthings/) 是一个用于连接 Samsung 或第三方设备的家庭自动化平台。

{% important %}
访问 SmartThings API 需要付费的 SmartThings API 套餐。如果没有有效的套餐，或者 API 使用配额已用尽，该集成将无法设置或与 SmartThings 通信。详情请参阅 [SmartThings 社区关于 Home Assistant 变更的公告](https://community.smartthings.com/t/changes-to-the-smartthings-integration-for-home-assistant-what-s-happening-and-what-you-need-to-do/311942)。
{% endimportant %}

## 前提条件

- 您需要一个 Samsung 账户及账户凭据。
- 要连接设备，您需要在手机上安装 SmartThings 应用。
- 您的 Samsung 账户上需有有效的 SmartThings API 套餐。您可以在 [SmartThings Developer Center](https://developer.smartthings.com/console/service-integrations/manage-plans) 中管理您的套餐。
- 一个 SmartThings 个人访问令牌（Personal Access Token，PAT）。Home Assistant 仅在设置过程中使用此令牌，用于在您的账户上创建其自己的 SmartThings 应用。要创建令牌：
  1. 前往 [SmartThings 令牌页面](https://account.smartthings.com/tokens) 并使用您的 Samsung 账户登录。
  2. 选择 **Generate new token** 并为其命名，例如 `Home Assistant`。
  3. 在 **Authorized Scopes** 下，选择所有 **Applications** 范围。
  4. 选择 **Generate token** 并复制该令牌。SmartThings 只会显示一次。
     - 个人访问令牌会在 24 小时后过期。请立即使用该令牌，如果设置时出现令牌无效的错误，请创建一个新令牌。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Personal Access Token:
  description: "具有 **Applications** 范围的 SmartThings 个人访问令牌，按照[前提条件](#prerequisites)中的说明创建。Home Assistant 使用它在您的账户上创建一个名为 **Home Assistant** 的 SmartThings 应用，然后要求您登录 SmartThings 并选择要连接的位置。"
{% endconfiguration_basic %}

如果您之前为 SmartThings 设置过应用凭据，Home Assistant 将使用它，而不会要求提供个人访问令牌。

### 从 Home Assistant Link 登录迁移

早期版本通过 Home Assistant Link 登录来设置 SmartThings。此选项不再适用于新的设置。现有条目在需要重新进行身份验证之前仍可继续使用。届时，Home Assistant 会要求提供个人访问令牌，并将该条目迁移到其自己的 SmartThings 应用。

### 重新进行身份验证

如果 SmartThings 拒绝连接，Home Assistant 会要求您重新对该集成进行身份验证。

如果该集成已使用 Home Assistant 在您的 SmartThings 账户上创建的应用，您可以选择：

- **使用现有应用重新连接**：重新登录 SmartThings。无需新的个人访问令牌。
- **创建新应用**：输入新的个人访问令牌，Home Assistant 会创建一个替代应用。如果该应用已从您的 SmartThings 账户中删除，或者重新连接不起作用，请使用此选项。

否则，Home Assistant 会立即要求提供新的个人访问令牌。例如，使用 Home Assistant Link 登录设置的条目，或者在您的 Home Assistant 实例的 URL 发生更改后，就会出现这种情况。

登录时，请选择与您最初设置时相同的位置。

## 支持的功能

SmartThings 将设备表示为一组[能力（capabilities）](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference)。SmartThings 集成将这些能力映射为 Home Assistant 中的实体。单个设备可能由一个或多个实体表示。

- [二进制传感器](#binary-sensor)
- [按钮](#button)
- [温控](#climate)
- [窗帘](#cover)
- [事件](#event)
- [风扇](#fan)
- [灯光](#light)
- [锁](#lock)
- [媒体播放器](#media-player)
- [数字](#number)
- [场景](#scene)
- [选择](#select)
- [传感器](#sensor)
- [开关](#switch)
- [更新](#update)
- [吸尘器](#vacuum)
- [阀门](#valve)
- [热水器](#water-heater)

### 二进制传感器

在 Home Assistant 中，将为以下每个 SmartThings 能力创建一个二进制传感器实体：

| SmartThings 能力                                                                                                          |
|---------------------------------------------------------------------------------------------------------------------------------|
| `accelerationSensor`                                                                                                            |
| [`contactSensor`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#contactSensor)             |
| `custom.dryerWrinklePrevent`                                                                                                    |
| `custom.ovenCavityStatus`                                                                                                       |
| `custom.waterFilter`                                                                                                            |
| [`filterStatus`](https://developer.smartthings.com/docs/devices/capabilities/proposed#filterStatus)                             |
| [`gasDetector`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#gasDetector)                 |
| [`motionSensor`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#motionSensor)               |
| [`presenceSensor`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#presenceSensor)           |
| [`remoteControlStatus`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#remoteControlStatus) |
| `samsungce.doorState`                                                                                                           |
| `samsungce.kidsLock`                                                                                                            |
| `samsungce.steamClosetKeepFreshMode`                                                                                            |
| [`soundSensor`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#soundSensor)                 |
| `switch`（仅适用于洗衣机、烘干机、洗碗机、灶具、微波炉和衣物护理设备等电器类别） |
| [`tamperAlert`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#tamperAlert)                 |
| [`waterSensor`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#waterSensor)                 |

### 按钮

SmartThings 按钮平台提供以下按钮：

| SmartThings 能力                                                                                                            | 按钮                |
|-----------------------------------------------------------------------------------------------------------------------------------|-----------------------|
| [`ovenOperatingState`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#ovenOperatingState)     | 停止                  |
| `custom.waterFilter`                                                                                                              | 重置水过滤器    |
| `samsungce.hoodFilter`                                                                                                            | 重置油烟机过滤器     |

### 温控

SmartThings 温控平台允许您控制具有空调、恒温器或热泵相关能力的设备。

#### 空调

要使 SmartThings 空调由温控实体表示，它必须具备以下所有必需能力。如果不具备所有能力，这些功能将在 Home Assistant 中以单独的传感器表示，而不是温控实体。

| SmartThings 能力                                                                                                                                 | Home Assistant 中相关的温控功能                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`airConditionerMode`](https://developer.smartthings.com/docs/devices/capabilities/proposed#airConditionerMode)（必需）                             | `hvac mode`                                                                                                                                                      |
| [`airConditionerFanMode`](https://developer.smartthings.com/docs/devices/capabilities/proposed#airConditionerFanMode)（必需）                       | `fan mode`                                                                                                                                                       |
| [`switch`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switch)（必需）                                       | `turn on`、`turn off`                                                                                                                                            |
| [`temperatureMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#temperatureMeasurement)（必需）       | `temperature`                                                                                                                                                    |
| [`thermostatCoolingSetpoint`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatCoolingSetpoint)（必需） | `target temp`                                                                                                                                                    |
| `custom.airConditionerOptionalMode`                                                                                                                    | `preset mode`                                                                                                                                                    |
| [`demandResponseLoadControl`](https://developer.smartthings.com/docs/devices/capabilities/proposed#demandResponseLoadControl)                          | `drlc_status_duration`（状态属性）、`drlc_status_level`（状态属性）、`drlc_status_override`（状态属性）、`drlc_status_start`（状态属性） |
| [`fanOscillationMode`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#fanOscillationMode)                          | `swing mode`                                                                                                                                                     |

#### 恒温器

要使 SmartThings 恒温器由温控实体表示，它必须具备所有必需能力。如果不具备所有能力，这些功能将在 Home Assistant 中以单独的传感器表示，而不是温控实体。

| SmartThings 能力                                                                                                                              | Home Assistant 中相关的温控功能 |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [`thermostatMode`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatMode)（必需）                    | `hvac mode`                                |
| [`thermostatHeatingSetpoint`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatHeatingSetpoint)（必需） | `target temp`、`target temp low`        |
| [`temperatureMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#temperatureMeasurement)（必需）    | `temperature`                              |
| [`thermostatCoolingSetpoint`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatCoolingSetpoint)         | `target temp`、`target temp high`          |
| [`thermostatOperatingState`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatOperatingState)           | `hvac action`                              |
| [`thermostatFanMode`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatFanMode)                         | `fan mode`                                 |
| [`relativeHumidityMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#relativeHumidityMeasurement)     | `humidity`（状态属性）               |

#### 热泵区域

要使 SmartThings 热泵区域由温控实体表示，它必须在 `INDOOR`、`INDOOR1` 或 `INDOOR2` 组件上具备所有必需能力。

| SmartThings 能力                                                                                                                                 | Home Assistant 中相关的温控功能 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| [`airConditionerMode`](https://developer.smartthings.com/docs/devices/capabilities/proposed#airConditionerMode)（必需）                             | `hvac mode`                                |
| [`switch`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switch)（必需）                                       | `turn on`、`turn off`                      |
| [`temperatureMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#temperatureMeasurement)（必需）       | `temperature`                              |
| [`thermostatCoolingSetpoint`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatCoolingSetpoint)（必需） | `target temp`                              |
| `custom.thermostatSetpointControl`（必需）                                                                                                          | `min temp`、`max temp`                     |

### 窗帘
SmartThings 遮盖（Cover）平台允许您控制具有开/关相关功能的设备。设备要被表示为遮盖实体（cover entity），必须具有 `doorControl` 或 `windowShade` 能力。否则，这些功能将作为单独的传感器呈现在 Home Assistant 中。

| SmartThings 能力                                                                                                           | Home Assistant 中相关的遮盖功能 |
| -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| [`doorControl`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#doorControl)            | `open` 和 `close`                        |
| [`windowShade`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#windowShade)            | `open` 和 `close`                        |
| [`switchLevel`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switchLevel)            | `position`                               |
| [`windowShadeLevel`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference/#windowShadeLevel) | `position`                               |
| [`battery`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#battery)                    | `battery_level`（状态属性）              |

### 事件（Event）

SmartThings 事件平台会为每个按钮创建实体。它会显示任何按钮按下操作，并允许您基于这些事件进行自动化。

### 风扇（Fan）

SmartThings 风扇允许您控制具有风扇相关功能的设备。SmartThings 设备要被表示为风扇实体（fan entity），除了 [`switch`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switch) 能力之外，还必须具有以下一项或多项能力。具有 `fanSpeed` 或 `airConditionerFanMode` 且同时具有 `thermostatCoolingSetpoint` 的设备将被表示为气候（climate）实体。

| SmartThings 能力                                                                                                                                        | Home Assistant 中相关的风扇功能         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| [`fanSpeed`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#fanSpeed)                                               | `speed`（百分比）                      |
| [`airConditionerFanMode`](https://developer.smartthings.com/docs/devices/capabilities/proposed#airConditionerFanMode)                                   | `preset mode`                          |
| `samsungce.hoodFanSpeed`（为支持智能风扇速度的抽油烟机创建单独的抽油烟机风扇实体）                                                                      | `speed`（百分比）、`preset mode`       |

### 灯（Light）

SmartThings 灯允许您控制具有灯光相关功能的设备。SmartThings 设备要被表示为灯实体（light entity），除了 [`switch`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switch) 能力之外，还必须具有以下一项或多项能力。

| SmartThings 能力                                                                                                          | Home Assistant 中相关的灯光功能          |
| ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| [`switchLevel`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switchLevel)           | `brightness` 和 `transition`             |
| [`colorControl`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#colorControl)         | `color`                                  |
| [`colorTemperature`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#colorTemperature) | `color_temp`                             |

### 锁（Lock）

SmartThings 锁平台允许您控制具有 [`lock`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#lock) 能力的设备，显示当前锁定状态并支持上锁和解锁命令。

### 媒体播放器（Media player）

SmartThings 媒体播放器允许您控制具有媒体播放器相关功能的设备。SmartThings 设备要被表示为媒体播放器实体（media player entity），必须具有所有必需的能力。

| SmartThings 能力                                                                                                                  | Home Assistant 中相关的媒体播放器功能                                                 |
| --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| [`audioMute`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#audioMute)（必需）               | `volume_mute`                                                                         |
| [`audioVolume`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#audioVolume)（必需）           | `volume_up`、`volume_down`、`volume_set`                                              |
| [`audioTrackData`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#audioTrackData)             | `media_title` 和 `media_artist`                                                       |
| [`mediaPlayback`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#mediaPlayback)               | `media_play`、`media_pause`、`media_stop`、`media_next_track`、`media_previous_track` |
| [`mediaInputSource`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#mediaInputSource)         | `select_source`                                                                       |
| [`mediaPlaybackRepeat`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#mediaPlaybackRepeat)   | `repeat_set`                                                                          |
| [`mediaPlaybackShuffle`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#mediaPlaybackShuffle) | `shuffle_set`                                                                         |
| `custom.soundmode`                                                                                                                | `select_sound_mode`                                                                   |
| [`switch`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switch)                             | `turn_on`、`turn_off`                                                                 |

### 数字（Number）

SmartThings 数字平台允许您控制以下能力的数值：

| SmartThings 能力                                                                                                                                       | 数字实体                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------- |
| `custom.washerRinseCycles`                                                                                                                             | 洗衣机漂洗次数               |
| `samsungce.hoodFanSpeed`（在抽油烟机组件上）                                                                                                           | 抽油烟机风扇速度             |
| [`thermostatCoolingSetpoint`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatCoolingSetpoint)（在 cooler、freezer 或 onedoor 组件上） | 冰箱温度 |

### 场景（Scene）

SmartThings 场景平台允许您激活在 SmartThings 中定义的场景。每个 SmartThings 场景都会创建一个场景实体。

### 选择（Select）

SmartThings 选择平台允许您配置设备选项。某些能力需要先在设备上启用远程控制才能更改。

以下 SmartThings 能力支持选择实体：

| SmartThings 能力                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------ |
| `custom.picturemode`                                                                                                                       |
| `custom.washerSoilLevel`                                                                                                                   |
| `custom.washerSpinLevel`                                                                                                                   |
| `custom.washerWaterTemperature`                                                                                                            |
| [`dishwasherOperatingState`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#dishwasherOperatingState)  |
| [`dryerOperatingState`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#dryerOperatingState)            |
| `samsungce.autoDispenseDetergent`                                                                                                          |
| `samsungce.dishwasherWashingOptions`                                                                                                       |
| `samsungce.dustFilterAlarm`                                                                                                                |
| `samsungce.flexibleAutoDispenseDetergent`                                                                                                  |
| `samsungce.lamp`                                                                                                                           |
| [`washerOperatingState`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#washerOperatingState)          |

### 传感器（Sensor）

SmartThings 传感器平台允许您查看具有传感器相关功能的设备。设备支持的每个属性（见下文）都会创建一个传感器实体。

| SmartThings 能力                                                                                                                                              | Home Assistant 中相关的实体                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [`activityLightingMode`](https://developer.smartthings.com/docs/devices/capabilities/proposed#activityLightingMode)                                           | 活动照明模式                                                             |
| [`airConditionerMode`](https://developer.smartthings.com/docs/devices/capabilities/proposed#airConditionerMode)                                               | 空调模式                                                                 |
| [`airQualitySensor`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#airQualitySensor)                                     | 空气质量                                                                 |
| [`alarm`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#alarm)                                                           | 警报                                                                     |
| [`atmosphericPressureMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#atmosphericPressureMeasurement)         | 大气压                                                                   |
| [`audioVolume`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#audioVolume)                                               | 音量                                                                     |
| [`battery`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#battery)                                                       | 电池                                                                     |
| [`bodyMassIndexMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/proposed#bodyMassIndexMeasurement)                                   | 身体质量指数                                                             |
| [`bodyWeightMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/proposed#bodyWeightMeasurement)                                         | 体重                                                                     |
| [`carbonDioxideMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#carbonDioxideMeasurement)                     | 二氧化碳                                                                 |
| [`carbonMonoxideDetector`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#carbonMonoxideDetector)                         | 一氧化碳探测器                                                           |
| [`carbonMonoxideMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/proposed#carbonMonoxideMeasurement)                                 | 一氧化碳                                                                 |
| `custom.cooktopOperatingState`                                                                                                                                | 灶台运行状态                                                             |
| `custom.waterFilter`                                                                                                                                          | 滤水器使用情况                                                           |
| [`dishwasherOperatingState`](https://developer.smartthings.com/docs/devices/capabilities/proposed#dishwasherOperatingState)                                   | 机器状态<br/>任务状态<br/>完成时间                                       |
| [`dryerMode`](https://developer.smartthings.com/docs/devices/capabilities/proposed#dryerMode)                                                                 | 烘干机模式                                                               |
| [`dryerOperatingState`](https://developer.smartthings.com/docs/devices/capabilities/proposed#dryerOperatingState)                                             | 机器状态<br/>任务状态<br/>完成时间                                       |
| [`dustHealthConcern`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#dustHealthConcern)                                   | PM10 健康关注                                                            |
| [`dustSensor`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#dustSensor)                                                 | PM10<br/>PM2.5                                                           |
| [`energyMeter`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#energyMeter)                                               | 能耗                                                                     |
| [`equivalentCarbonDioxideMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#equivalentCarbonDioxideMeasurement) | 等效二氧化碳                                                             |
| [`fineDustHealthConcern`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#fineDustHealthConcern)                           | PM2.5 健康关注                                                           |
| [`fineDustSensor`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#fineDustSensor)                                         | PM2.5                                                                    |
| [`formaldehydeMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#formaldehydeMeasurement)                       | 甲醛                                                                     |
| [`gasMeter`](https://developer.smartthings.com/docs/devices/capabilities/proposed#gasMeter)                                                                   | 燃气表<br/>燃气表热值<br/>燃气表时间<br/>燃气                            |
| [`illuminanceMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#illuminanceMeasurement)                         | 照度                                                                     |
| [`infraredLevel`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#infraredLevel)                                           | 红外强度                                                                 |
| [`mediaInputSource`](https://developer.smartthings.com/docs/devices/capabilities/proposed#mediaInputSource)                                                   | 媒体输入源                                                               |
| [`mediaPlaybackRepeat`](https://developer.smartthings.com/docs/devices/capabilities/proposed#mediaPlaybackRepeat)                                             | 媒体播放重复                                                             |
| [`mediaPlaybackShuffle`](https://developer.smartthings.com/docs/devices/capabilities/proposed#mediaPlaybackShuffle)                                           | 媒体播放随机                                                             |
| [`mediaPlayback`](https://developer.smartthings.com/docs/devices/capabilities/proposed#mediaPlayback)                                                         | 媒体播放状态                                                             |
| [`odorSensor`](https://developer.smartthings.com/docs/devices/capabilities/proposed#odorSensor)                                                               | 气味传感器                                                               |
| [`ovenMode`](https://developer.smartthings.com/docs/devices/capabilities/proposed#ovenMode)                                                                   | 烤箱模式                                                                 |
| [`ovenOperatingState`](https://developer.smartthings.com/docs/devices/capabilities/proposed#ovenOperatingState)                                               | 机器状态<br/>任务状态<br/>完成时间                                       |
| [`ovenSetpoint`](https://developer.smartthings.com/docs/devices/capabilities/proposed#ovenSetpoint)                                                           | 设定值                                                                   |
| [`powerConsumptionReport`](https://developer.smartthings.com/docs/devices/capabilities/proposed#powerConsumptionReport)                                       | 能耗差值<br/>功率能耗<br/>节省能耗<br/>功率<br/>能耗                     |
| [`powerMeter`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#powerMeter)                                                 | 功率                                                                     |
| [`powerSource`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#powerSource)                                               | 电源来源                                                                 |
| `relativeBrightness`                                                                                                                                          | 亮度强度                                                                 |
| [`refrigerationSetpoint`](https://developer.smartthings.com/docs/devices/capabilities/proposed#refrigerationSetpoint)                                         | 设定值                                                                   |
| [`relativeHumidityMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#relativeHumidityMeasurement)               | 湿度                                                                     |
| [`robotCleanerCleaningMode`](https://developer.smartthings.com/docs/devices/capabilities/proposed#robotCleanerCleaningMode)                                   | 清扫模式                                                                 |
| [`robotCleanerMovement`](https://developer.smartthings.com/docs/devices/capabilities/proposed#robotCleanerMovement)                                           | 移动                                                                     |
| [`robotCleanerTurboMode`](https://developer.smartthings.com/docs/devices/capabilities/proposed#robotCleanerTurboMode)                                         | 强力模式                                                                 |
| `samsungce.cooktopHeatingPower`                                                                                                                               | 手动档位<br/>加热模式                                                    |
| `samsungce.dryerOperatingState`                                                                                                                               | 进度                                                                     |
| `samsungce.ehsDiverterValve`                                                                                                                                  | 三通阀位置                                                               |
| `samsungce.hoodFilter`                                                                                                                                        | 抽油烟机滤网使用情况                                                     |
| `samsungce.washerOperatingState`                                                                                                                              | 进度                                                                     |
| `samsungce.waterConsumptionReport`                                                                                                                            | 用水量                                                                   |
| [`signalStrength`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#signalStrength)                                         | 链路质量<br/>信号强度                                                    |
| [`smokeDetector`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#smokeDetector)                                           | 烟雾探测器                                                               |
| [`temperatureMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#temperatureMeasurement)                         | 温度                                                              |
| [`thermostatCoolingSetpoint`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatCoolingSetpoint)                   | 制冷设定点                                                        |
| [`thermostatFanMode`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatFanMode)                                   | 风扇模式                                                                 |
| [`thermostatHeatingSetpoint`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatHeatingSetpoint)                   | 制热设定点                                                        |
| [`thermostatMode`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatMode)                                         | 模式                                                                     |
| [`thermostatOperatingState`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatOperatingState)                     | 运行状态                                                          |
| [`thermostatSetpoint`](https://developer.smartthings.com/docs/devices/capabilities/deprecated#thermostatSetpoint)                                             | 设定点                                                                |
| [`threeAxis`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#threeAxis)                                                   | X 坐标<br/>Y 坐标<br/>Z 坐标                           |
| [`tvChannel`](https://developer.smartthings.com/docs/devices/capabilities/proposed#tvChannel)                                                                 | 电视频道<br/>电视频道名称                                           |
| [`tvocMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#tvocMeasurement)                                       | 挥发性有机化合物                                               |
| [`ultravioletIndex`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#ultravioletIndex)                                     | 紫外线指数                                                                 |
| [`veryFineDustHealthConcern`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#veryFineDustHealthConcern)                   | PM1.0 健康关注                                                     |
| [`veryFineDustSensor`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#veryFineDustSensor)                                 | PM1.0                                                                    |
| [`voltageMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#voltageMeasurement)                                 | 电压                                                                  |
| [`washerMode`](https://developer.smartthings.com/docs/devices/capabilities/proposed#washerMode)                                                               | 洗衣机模式                                                              |
| [`washerOperatingState`](https://developer.smartthings.com/docs/devices/capabilities/proposed#washerOperatingState)                                           | 机器状态<br/>任务状态<br/>完成时间                          |

### 开关

SmartThings 开关平台让您可以控制具有 [`switch`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switch) 能力（capability）、且尚未由更具体平台表示的设备。它还会为以下能力创建开关：

| SmartThings 能力                 |
|----------------------------------------|
| `custom.dryerWrinklePrevent`           |
| `samsungce.airConditionerBeep`         |
| `samsungce.airConditionerLighting`     |
| `samsungce.dishwasherWashingOptions`   |
| `samsungce.powerCool`                  |
| `samsungce.powerFreeze`               |
| `samsungce.sabbathMode`               |
| `samsungce.steamClosetAutoCycleLink`   |
| `samsungce.steamClosetKeepFreshMode`   |
| `samsungce.steamClosetSanitizeMode`    |
| `samsungce.washerBubbleSoak`           |

### 时间

SmartThings 时间平台让您可以控制受支持设备上勿扰模式的开始和结束时间。

### 更新

SmartThings 更新平台让您可以更新具有 [`firmwareUpdate`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#firmwareUpdate) 能力的设备固件。

### 吸尘器

SmartThings 吸尘器平台让您可以控制具有 `samsungce.robotCleanerOperatingState` 能力的设备，显示吸尘器状态并控制设备。

### 阀门

SmartThings 阀门平台让您可以控制具有 [`valve`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#valve) 能力的设备，显示阀门状态并进行开启和关闭操作。

### 热水器

SmartThings 热水器平台让您可以控制提供热水的热泵。设备必须具备以下所有能力，才能由热水器实体表示：

| SmartThings 能力                                                                                                                                 | Home Assistant 中相关的热水器功能 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| [`switch`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switch)（必需）                                       | `turn on`、`turn off`                           |
| [`airConditionerMode`](https://developer.smartthings.com/docs/devices/capabilities/proposed#airConditionerMode)（必需）                             | `operation mode`                                |
| [`temperatureMeasurement`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#temperatureMeasurement)（必需）       | `temperature`                                   |
| `custom.thermostatSetpointControl`（必需）                                                                                                          | `min temp`、`max temp`                          |
| [`thermostatCoolingSetpoint`](https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatCoolingSetpoint)（必需） | `target temp`                                   |
| `samsungce.ehsThermostat`（必需）                                                                                                                   |                                                 |
| `custom.outingMode`（必需）                                                                                                                         | `away mode`                                     |

## 故障排除

{% details "SmartThings API Plan required" %}

### 症状："SmartThings API Plan required"

设置因该错误而停止。如果集成已经设置，它会列在**需要注意**之下，并且命令会失败，提示"SmartThings subscription required. Reconnect your SmartThings account to restore access."

#### 描述

当您的 Samsung 账户没有有效的 API 计划时，SmartThings 会拒绝请求。对于个人用户，这是 Developer Plan。

#### 解决方法

1. 在 [SmartThings Developer Center](https://developer.smartthings.com/console/service-integrations/manage-plans) 中订阅一个计划。
2. 如果错误在设置过程中出现，请检查您的 Personal Access Token 是否已选择 **Applications** 范围。
3. 如果集成列在**需要注意**之下，请选择**重新配置**并重新进行身份验证。

{% enddetails %}

{% details "SmartThings API quota exceeded" %}

### 症状："SmartThings API quota exceeded"

设置因该错误而停止，命令执行时出现该错误，或者集成无法完成加载，Home Assistant 持续重试设置。

#### 描述

您的 SmartThings API 计划对 API 调用次数有限制。根据 SmartThings 的说法，Developer Plan 允许每个账户每月 100,000 次调用。当达到限制时，SmartThings 会拒绝请求，直到有更多配额可用。

#### 解决方法

1. 在 [SmartThings Developer Center](https://developer.smartthings.com/console/dashboard) 的 Service Integrations 仪表盘上检查您的使用情况。
2. 如果已达到限制，请等待配额再次可用，或在 [SmartThings Developer Center](https://developer.smartthings.com/console/service-integrations/manage-plans) 中更改您的计划。
3. Home Assistant 会自行重试设置。如果配额再次可用后集成仍然无法加载，请重新加载它。

{% enddetails %}

{% details "Setup fails after the API Access App credentials were regenerated" %}

### 症状：API Access App 凭据重新生成后设置失败

在 SmartThings 中重新生成 Home Assistant API Access App 的客户端 ID 和密钥后，登录 SmartThings 时设置或重新验证集成会失败。

#### 描述

配置流程会尝试使用您 SmartThings 账户上已有的 Home Assistant API Access App（如果存在）。如果该 API Access App 的客户端 ID 和密钥在 SmartThings 中被重新生成，则存储在 Home Assistant 中的应用程序凭据将不再有效。

#### 解决方法

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在右上角，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**应用程序凭据**。
3. 删除 SmartThings 凭据。Home Assistant 创建的凭据以 **Created** 命名，后跟创建日期和时间。
4. 重新设置集成。

{% enddetails %}

### 启用调试日志

如果启用了调试日志，集成会在日志中显示所有接收到的事件。日志会捕获该设备 5 秒内的事件，并返回一个包含设备状态和事件的 JSON 文件。
调试日志有助于诊断状态更新，例如通过选择按钮然后物理打开设备。

- 要启用调试日志，请按照[启用调试日志的步骤](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)操作。

### 查看设备诊断

SmartThings 集成提供两个级别的诊断。要下载诊断信息，请按照[下载诊断信息的步骤](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)操作。

- **设备诊断**：包含单个设备的所有能力及其当前状态。这在排查特定设备问题时很有用——它准确显示设备向 SmartThings API 暴露了哪些能力、属性和属性值。
- **配置条目诊断**：包含您 SmartThings 位置中所有能力和设备的信息，但不包含当前状态值。这有助于全面了解所有已连接设备的可用能力。

### 缺少设备功能

SmartThings 集成并不支持所有 SmartThings 能力。仅支持本文档中列出的能力。如果您的设备某项功能在 Home Assistant 中不可用，可能有以下几种原因：

1. 要查看当前已实现哪些能力，请查看[支持的功能](#supported-functionality)部分。
   - 您要找的能力可能尚未被此集成支持。 
2. 要查看 API 中是否为您的设备提供了所需的能力，请查看 [SmartThings Developer Portal](https://my.smartthings.com/advanced/devices)。
   - 某些设备功能仅在 SmartThings 应用中可用，不会通过 API 暴露。 
3. 如果该能力在 SmartThings API 中可用但尚未被此集成支持，您可以通过创建 [GitHub Discussion](https://github.com/orgs/home-assistant/discussions?discussions_q=is%3Aopen+label%3A%22integration%3A+smartthings%22) 来请求支持。
   - 请勿为功能请求创建 GitHub Issue，因为 Issue 用于错误报告。
   - 创建功能请求时，请附上缺少功能的设备的[设备诊断](#viewing-device-diagnostics)。这有助于确定您的设备暴露了哪些能力，并加快实现速度。

## SmartThings 社区

SmartThings 集成由于支持的设备和能力范围广泛而较为复杂。如果您需要社区支持或想与其他 SmartThings 用户讨论设备集成话题，可以加入 [SmartThings Integration Discord 社区](https://discord.gg/EJYdwMCz7K)。

## 移除集成

{% include integrations/remove_device_service.md %}
4. 打开 SmartThings 应用，从 SmartThings 中删除 Home Assistant 应用程序。
5. 或者，如果您尚未删除，请在 [SmartThings 令牌页面](https://account.smartthings.com/tokens)上删除 Personal Access Token。
