---
description: 关于如何在 Home Assistant 中集成小米网关（Aqara）的说明。
ha_release: 0.57
ha_domain: xiaomi_aqara
---

**Xiaomi Gateway (Aqara)** {% term integration %}（集成）允许您将 [Xiaomi](https://www.mi.com/en/) 兼容 Aqara 的设备集成到 Home Assistant 中。

{% note %}
该网关有两个版本：v1 和 v2。

- v1 可以在 Home Assistant 中毫无问题地使用。
- v2 在启用本地 API 方面可能不那么简单，甚至可能需要您拆开设备才能操作。小米已表示此功能正在开发中。如果您使用的是 Hub 2 并且遇到问题，请查看[故障排除](#troubleshooting)部分。
{% endnote %}

## 支持的设备

- Aqara 空调伴侣（lumi.acpartner.v3）
- Aqara 智能门锁（lock.aq1）
- Aqara 墙壁开关（双键）
- Aqara 墙壁开关（单键）
- Aqara 墙壁开关 LN（双键）
- Aqara 墙壁开关 LN（单键）
- Aqara 无线开关（双键）
- Aqara 无线开关（单键）
- 电池
- 第一代按钮（单击、双击、长按）
- 第二代按钮（单击、双击）
- 魔方
- 门窗传感器（第一代和第二代）
- 燃气泄漏检测器（报告警报和浓度）
- 网关（夜灯、光照传感器、铃声播放）
- 智能窗帘
- 人体运动传感器（第一代和第二代）
- 插座（Zigbee 版本，报告耗电量、功率负载、状态以及设备是否正在使用）
- 烟雾检测器（报告警报和浓度）
- 温湿度传感器（第一代和第二代）
- 振动传感器
- 墙壁插座（报告耗电量、功率负载和状态）
- 水浸传感器
- 小米米家网关（lumi.gateway.v2、lumi.gateway.v3）

## 不支持的设备

- Xiaomi Aqara Gateway（lumi.gateway.aqhm01），因为无法在 Mi Home 应用中激活开发者模式。
- 网关收音机
- 网关按钮
- Xiaomi Mi Air Conditioning Companion（lumi.acpartner.v2）
- Aqara Intelligent Air Conditioner Controller Hub（lumi.acpartner.v1）
- Aqara 墙壁开关（单键和双键）的解耦模式
- 燃气和烟雾检测器的其他警报事件：模拟警报、电池故障警报（仅烟雾检测器）、灵敏度故障警报、I2C 通信故障

## 设置

请使用手机和 Mi-Home 应用完成设置流程。然后，您可以按照[此教程](https://www.domoticz.com/wiki/Xiaomi_Gateway_(Aqara)#Adding_the_Xiaomi_Gateway_to_Domoticz)从应用中获取密钥（密码）。

要在您的安装中启用 {{ page.title }}，请前往 **设置** > **设备与服务**。Xiaomi Aqara 网关应会被自动发现并显示在概览中。点击配置并按照步骤指定可选设置。如果您的 Aqara 网关没有自动出现，请点击右下角的 + 图标，然后搜索 "xiaomi_aqara" 并进入设置流程。只需多次重复设置流程即可配置多个网关。

{% configuration %}
interface:
  description: 使用哪个网络接口。
  required: false
  type: string
  default: any
key:
  description: 您网关的密钥。*如果仅使用传感器和/或二进制传感器，则为可选。*
  required: false
  type: string
name:
  description: 网关的名称
  required: false
  type: string
{% endconfiguration %}

## 实体

Xiaomi Gateway (Aqara) 集成支持以下实体。

### 窗帘

窗帘实体允许您控制已连接的 Aqara 窗帘。您可以执行以下操作：

- 打开窗帘。
- 关闭窗帘。
- 停止窗帘运动。
- 将窗帘移动到指定位置。
- 查看窗帘的当前位置。

### 灯

灯实体允许您控制小米网关的内部夜灯。该实体名为 `light.gateway_light_28ffffffffff`。您可以执行以下操作：

- 打开和关闭灯。
- 设置亮度。
- 使用 HS 或 RGB 颜色编码设置颜色。

前提是您已设置好 [Xiaomi aqara](/home-assistant/integrations/xiaomi_aqara/)。

### 锁

Aqara 门锁无法由 Home Assistant 控制。但是，锁实体允许您查看以下数据：

- 属性 `changed_by` 提供最后一次成功解锁的用户/密钥 ID。

- 如果有人尝试解锁设备但失败超过 3 次，`verified_wrong_times` 属性将会递增。该计数器在成功解锁后重置。

### 二进制传感器

二进制传感器实体允许您从 [Xiaomi](https://www.mi.com/en/) 二进制传感器获取数据。

#### 支持的二进制传感器类型

受支持的二进制传感器列表，包括以下属性（如果可用）：名称、型号、Zigbee 实体、状态、事件、事件键和事件值。

- **人体运动传感器（第一代）**
  - 型号：RTCGQ01LM
  - Zigbee 实体：motion
  - 状态：on、off
  - 事件：`xiaomi_aqara.motion`

- **人体运动传感器（第二代）**
  - 型号：RTCGQ11LM
  - Zigbee 实体：sensor_motion.aq2
  - 状态：on、off
  - 事件：`xiaomi_aqara.motion`

- **小米门窗传感器（第一代）**
  - 型号：MCCGQ01LM
  - Zigbee 实体：magnet
  - 状态：on、off

- **Aqara 门窗传感器（第二代）**
  - 型号：MCCGQ11LM
  - Zigbee 实体：sensor_magnet.aq2
  - 状态：on、off

- **烟雾检测器**
  - 型号：JTYJ-GD-01LM/BW
  - Zigbee 实体：smoke
  - 状态：on、off

- **燃气泄漏检测器**
  - 型号：JTQJ-BF-01LM/BW
  - Zigbee 实体：natgas
  - 状态：on、off

- **水浸传感器**
  - 型号：SJCGQ11LM
  - Zigbee 实体：sensor_wleak.aq1
  - 状态：on、off

- **按钮（第一代）**
  - 型号：WXKG01LM
  - Zigbee 实体：switch
  - 状态：on（通过 long_click_press）、off
  - 事件：`xiaomi_aqara.click`
  - 事件键：`click_type`
  - 事件值：`long_click_press`、`hold`、`single`、`double`

- **按钮（第二代）**
  - 型号：WXKG11LM
  - Zigbee 实体：sensor_switch.aq2、remote.b1acn01
  - 状态：on（通过 long_click_press）、off
  - 事件：`xiaomi_aqara.click`
  - 事件键：`click_type`
  - 事件值：`single`、`double`、`long_click_press`、`hold`

- **按钮（第二代，b 型）**
  - 型号：WXKG12LM
  - Zigbee 实体：sensor_switch.aq3
  - 状态：off（始终）
  - 事件：`xiaomi_aqara.click`
  - 事件键：`click_type`
  - 事件值：`single`、`double`、`long_click_press`、`shake`

- **Aqara 无线开关（单键）**
  - 型号：WXKG03LM
  - Zigbee 实体：86sw1
  - 状态：off（始终）
  - 事件：`xiaomi_aqara.click`
  - 事件键：`click_type`
  - 事件值：`single`

- **Aqara 无线开关（双键）**
  - 型号：WXKG02LM
  - Zigbee 实体：86sw2
  - 状态：off（始终）
  - 事件：`xiaomi_aqara.click`
  - 事件键：`click_type`
  - 事件值：`single`、`both`

- **Aqara 无线开关（单键）（第二代）**
  - 型号：WXKG03LM
  - Zigbee 实体：remote.b186acn01
  - 状态：off（始终）
  - 事件：`xiaomi_aqara.click`
  - 事件键：`click_type`
  - 事件值：`single`、`double`、`long`

- **Aqara 无线开关（双键）（第二代）**
  - 型号：WXKG02LM
  - Zigbee 实体：remote.b286acn01
  - 状态：off（始终）
  - 事件：`xiaomi_aqara.click`
  - 事件键：`click_type`
  - 事件值：`single`、`double`、`long`、`both`、`double_both`、`long_both`

- **魔方**
  - 型号：MFKZQ01LM
  - Zigbee 实体：cube
  - 状态：off（始终）
  - 事件：`xiaomi_aqara.cube_action`
  - 事件键：`action_type`、`action_value`（rotate）
  - 事件值：`flip90`、`flip180`、`move`、`tap_twice`、`shake_air`、`swing`、`alert`、`free_fall`、`rotate`（action_value 为角度值）

- **振动传感器**
  - 型号：DJT11LM
  - Zigbee 实体：vibration
  - 状态：off（始终）
  - 事件：`xiaomi_aqara.movement`
  - 事件键：`movement_type`
  - 事件值：`vibrate`、`tilt`、`free_fall`

#### 二进制传感器的自动化示例

##### 人体运动

```yaml
- alias: "If there is motion and it's dark turn on the gateway light"
  triggers:
    - trigger: state
      entity_id: binary_sensor.motion_sensor_158d000xxxxxc2
      from: "off"
      to: "on"
  conditions:
    - condition: numeric_state
      entity_id: sensor.illumination_34ce00xxxx11
      below: 300
  actions:
    - action: light.turn_on
      target:
        entity_id: light.gateway_light_34ce00xxxx11
      data:
        brightness: 5
    - action: automation.turn_on
      target:
        entity_id: automation.MOTION_OFF
- alias: "If there no motion for 5 minutes turn off the gateway light"
  triggers:
    - trigger: state
      entity_id: binary_sensor.motion_sensor_158d000xxxxxc2
      from: "on"
      to: "off"
      for:
        minutes: 5
  actions:
    - action: light.turn_off
      target:
        entity_id: light.gateway_light_34ce00xxxx11
    - action: automation.turn_off
      target:
        entity_id: automation.Motion_off
```

##### 门窗二进制传感器

```yaml
- alias: "If the window is open turn off the radiator"
  triggers:
    - trigger: state
      entity_id: binary_sensor.door_window_sensor_158d000xxxxxc2
      from: "off"
      to: "on"
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.livingroom
      data:
        hvac_mode: "off"
- alias: "If the window is closed for 5 minutes turn on the radiator again"
  triggers:
    - trigger: state
      entity_id: binary_sensor.door_window_sensor_158d000xxxxxc2
      from: "on"
      to: "off"
      for:
        minutes: 5
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.livingroom
      data:
        hvac_mode: "auto"
- alias: "Notify if door is opened when away"
  triggers:
    - trigger: state
      entity_id: binary_sensor.door_window_sensor_15xxxxxxc9xx6b
      from: "off"
      to: "on"
  conditions:
    - condition: zone.occupancy_is_not_detected
      options:
        zone: zone.home
  actions:
    - action: notify.notify_person
      data:
        message: "The door has been opened"
```

#### 烟雾

```yaml
- alias: "Send notification on fire alarm"
  triggers:
    - trigger: state
      entity_id: binary_sensor.smoke_sensor_158d0001574899
      from: "off"
      to: "on"
  actions:
    - action: notify.html5
      data:
        title: "Fire alarm!"
        message: "Fire/Smoke detected!"
    - action: xiaomi_aqara.play_ringtone
      data:
        gw_mac: xxxxxxxxxxxx
        ringtone_id: 2
        ringtone_vol: 100
```

#### 燃气

```yaml
- alias: "Send notification on gas alarm"
  triggers:
    - trigger: state
      entity_id: binary_sensor.natgas_sensor_158dxxxxxxxxxx
      from: "off"
      to: "on"
  actions:
    - action: notify.html5
      data:
        title: "Gas alarm!"
        message: "Gas with a density of {{ state_attr('binary_sensor.natgas_sensor_158dxxxxxxxxxx', 'density') }} detected."
```

#### 小米无线按钮

小米无线按钮有 3 个版本：

- 对于圆形按钮，可用的事件有 `single`、`double`、`hold`、`long_click_press` 和 `long_click_release`。
- Aqara 品牌的按钮为方形。WXKG11LM 型号仅支持 `single`、`double`、`long_click_press` 和 `hold` 事件。WXKG12LM 支持 `single`、`double`、`long_click_press` 和 `shake` 事件。

对于 Aqara 版本，产生双击所需的两次点击之间的间隔必须比圆形按钮更长。点击过快会产生单击事件。

```yaml
- alias: "Toggle dining light on single press"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.switch_158d000xxxxxc2
        click_type: single
  actions:
    - action: switch.toggle
      target:
        entity_id: switch.wall_switch_left_158d000xxxxx01
- alias: "Toggle couch light on double click"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.switch_158d000xxxxxc2
        click_type: double
  actions:
    - action: switch.toggle
      target:
        entity_id: switch.wall_switch_right_158d000xxxxx01
- alias: "Let a dog bark on long press"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.switch_158d000xxxxxc2
        click_type: long_click_press
  actions:
    - action: xiaomi_aqara.play_ringtone
      data:
        gw_mac: xxxxxxxxxxxx
        ringtone_id: 8
        ringtone_vol: 8
```

##### 小米魔方

可用的事件有 `flip90`、`flip180`、`move`、`tap_twice`、`shake_air`、`swing`、`alert`、`free_fall` 和 `rotate`。该集成会将最后一次动作存储为属性 `last_action`。

```yaml
- alias: "Cube event flip90"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.cube_action
      event_data:
        entity_id: binary_sensor.cube_15xxxxxxxxxxxx
        action_type: flip90
  actions:
    - action: light.turn_on
      target:
        entity_id: light.gateway_light_28xxxxxxxxxx
      data:
        color_name: "springgreen"
- alias: "Cube event flip180"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.cube_action
      event_data:
        entity_id: binary_sensor.cube_15xxxxxxxxxxxx
        action_type: flip180
  actions:
    - action: light.turn_on
      target:
        entity_id: light.gateway_light_28xxxxxxxxxx
      data:
        color_name: "darkviolet"
- alias: "Cube event move"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.cube_action
      event_data:
        entity_id: binary_sensor.cube_15xxxxxxxxxxxx
        action_type: move
  actions:
    - action: light.turn_on
      target:
        entity_id: light.gateway_light_28xxxxxxxxxx
      data:
        color_name: "gold"
- alias: "Cube event tap_twice"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.cube_action
      event_data:
        entity_id: binary_sensor.cube_15xxxxxxxxxxxx
        action_type: tap_twice
  actions:
    - action: light.turn_on
      target:
        entity_id: light.gateway_light_28xxxxxxxxxx
      data:
        color_name: "deepskyblue"
- alias: "Cube event shake_air"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.cube_action
      event_data:
        entity_id: binary_sensor.cube_15xxxxxxxxxxxx
        action_type: shake_air
  actions:
    - action: light.turn_on
      target:
        entity_id: light.gateway_light_28xxxxxxxxxx
      data:
        color_name: "blue"
```

##### Aqara 无线开关

Aqara 无线开关有单键和双键两个版本。每个按键的行为类似于无线按钮，但仅限于 `single` 点击事件。双键版本会增加一个名为 `binary_sensor.wall_switch_both_158xxxxxxxxx12` 的第三个设备，当两个按键同时按下时，它会报告一个名为 `both` 的点击事件。

```yaml
- alias: "Decrease brightness of the gateway light"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.wall_switch_left_158xxxxxxxxx12
        click_type: single
  actions:
    - action: light.turn_on
      target:
        entity_id: light.gateway_light_34xxxxxxxx13
      data:
        brightness: >-
          {% if state_attr('light.gateway_light_34xxxxxxxx13', 'brightness') %}
            {% if state_attr('light.gateway_light_34xxxxxxxx13', 'brightness') - 60 >= 10 %}
              {{state_attr('light.gateway_light_34xxxxxxxx13', 'brightness') - 60}}
            {% else %}
              {{state_attr('light.gateway_light_34xxxxxxxx13', 'brightness')}}
            {% endif %}
          {% else %}
            10
          {% endif %}

- alias: "Increase brightness of the gateway light"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.wall_switch_right_158xxxxxxxxx12
        click_type: single
  actions:
    - action: light.turn_on
      target:
        entity_id: light.gateway_light_34xxxxxxxx13
      data:
        brightness: >-
          {% if state_attr('light.gateway_light_34xxxxxxxx13', 'brightness') %}
            {% if state_attr('light.gateway_light_34xxxxxxxx13', 'brightness') + 60 <= 255 %}
              {{state_attr('light.gateway_light_34xxxxxxxx13', 'brightness') + 60}}
            {% else %}
              {{state_attr('light.gateway_light_34xxxxxxxx13', 'brightness')}}
            {% endif %}
          {% else %}
            10
          {% endif %}

- alias: "Turn off the gateway light"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.wall_switch_both_158xxxxxxxxx12
        click_type: both
  actions:
    - action: light.turn_off
      target:
        entity_id: light.gateway_light_34xxxxxxxx13
```

#### 振动传感器

此自动化在检测到振动/倾斜时切换客厅灯具的状态。

```yaml
- alias: "Turn on Living Room Lamp on vibration"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.movement
      event_data:
        entity_id: binary_sensor.vibration_xxxx000000
        movement_type: vibrate
  actions:
    - action: light.toggle
      target:
        entity_id: light.living_room_lamp
- alias: "Turn on Living Room Lamp on tilt"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.movement
      event_data:
        entity_id: binary_sensor.vibration_xxxx000000
        movement_type: tilt
  actions:
    - action: light.toggle
      target:
        entity_id: light.living_room_lamp
```

### 传感器

传感器实体允许您从 [Xiaomi](https://www.mi.com/en/) 传感器读取数据。

支持以下传感器类型：

- 电池电量（百分比）
- 床上活动/振动（微米）
- 坐标
- 湿度（百分比）
- 光照度（勒克斯）
- 耗电量（千瓦时）
- 功率负载（瓦特）
- 气压（百帕）
- 温度（取决于界面设置，摄氏度或华氏度）
- 倾斜角度

## 开关

开关实体允许您从 [Xiaomi aqara](https://www.mi.com/en/) 开关获取数据并在状态之间切换。

{% include integrations/actions.md %}

## 示例

### 长按第一代智能按钮

此示例在按钮被按住时播放狗叫声，并在按钮被单击一次时停止播放。仅适用于第一代的圆形按钮。

*注意：声音播放完毕后会自动停止。*

```yaml
- alias: "Let a dog bark on long press"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.switch_158d000xxxxxc2
        click_type: long_click_press
  actions:
    - action: xiaomi_aqara.play_ringtone
      data:
        gw_mac: xxxxxxxxxxxx
        ringtone_id: 8
        ringtone_vol: 8

- alias: "Stop barking immediately on single click"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.switch_158d000xxxxxc2
        click_type: single
  actions:
    - action: xiaomi_aqara.stop_ringtone
      data:
        gw_mac: xxxxxxxxxxxx
```

### 双击智能按钮

此示例在按钮被双击时切换客厅灯具的状态。

```yaml
- alias: "Double Click to toggle living room lamp"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.switch_158d000xxxxxc2
        click_type: double
  actions:
    - action: light.toggle
      target:
        entity_id: light.living_room_lamp
```

## 故障排除

### 初始设置问题

如果您在应用中初始化网关时遇到问题，请尝试使用另一部智能手机。例如，在 OnePlus 3 上无法正常工作，但在 Nexus 5 上可以正常工作。

### 连接问题

```bash
2017-08-20 16:51:19 ERROR (SyncWorker_0) [homeassistant.components.xiaomi] No gateway discovered
2017-08-20 16:51:20 ERROR (MainThread) [homeassistant.setup] Setup failed for xiaomi: Component failed to initialize.
```

这意味着 Home Assistant 没有收到小米网关的任何响应。可能是本地网络问题或您的防火墙所致。

- 确保您已[启用局域网访问](https://www.domoticz.com/wiki/Xiaomi_Gateway_(Aqara)#Adding_the_Xiaomi_Gateway_to_Domoticz)。
- 关闭运行 Home Assistant 的系统上的防火墙。
- 确保您的路由器支持多播（multicast），这是小米网关的要求。
- 尝试先禁用再重新启用局域网访问。
- 硬重置网关：按住网关上的按钮 30 秒，然后从头开始重新设置。
- 如果您在 [Docker](/home-assistant/docs/installation/docker/) 中运行 Home Assistant，请确保使用 `--net=host`。
- 如果您在尝试控制网关灯时在日志中收到 `{"error":"Invalid key"}`
  - 您应该使用 Android 手机或诸如 [bluestacks](https://www.bluestacks.com) 之类的模拟器重新生成密钥。在某些情况下，使用 iOS 应用生成的密钥会存在问题。
  - 您需要确保您的网络支持多播。如果您在虚拟机（如 Proxmox）中运行 Home Assistant，请在宿主机上尝试 `echo 0 >/sys/class/net/vmbr0/bridge/multicast_snooping`，然后重启服务或重启宿主机。

如果您的网关 MAC 地址以 `04:CF:8C` 或 `7C:49:EB` 开头，那么很可能网关上所需的端口 `9898` 已被关闭，因此此方法无法使用。网上有一些变通方法，但这需要焊接和接触电路操作。
