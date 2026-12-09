---
description: 有关如何在 Home Assistant 中使用 dresden elektronik 的 deCONZ 设置 ConBee/RaspBee 设备的说明。
ha_release: 0.61
ha_domain: deconz
---

[deCONZ](https://www.dresden-elektronik.de/funk/software/deconz.html) 由 [dresden elektronik](https://www.dresden-elektronik.de) 开发，是一款与 ConBee/RaspBee Zigbee 网关通信并公开连接到该网关的 Zigbee 设备的软件。


Home Assistant 目前支持以下设备类型：

- [警报控制面板](#alarm-control-panel)
- [二元传感器](#binary-sensor)
- [气候](#climate)
- [遮盖设备](#cover)
- [灯光](#light)
- [锁](#lock)
- [场景](#scene)
- [传感器](#sensor)
- [警笛](#siren)
- [开关](#switch)

## 运行 deCONZ 的推荐方式

Home Assistant 应用商店中提供了适用于 Home Assistant 的官方 deCONZ 应用（以前称为 deCONZ 加载项）。
否则，请使用[社区容器](https://github.com/deconz-community/deconz-docker)来满足您的 deCONZ 需求。

### 支持的设备

请参阅 [deCONZ wiki](https://github.com/dresden-elektronik/deconz-rest-plugin/wiki/Supported-Devices) 获取支持的设备列表。

## 前置条件

- 如果适配器未被 Home Assistant 自动发现，并且您手动添加集成，则需要 deCONZ 的主机名和端口。
- 如果您正在运行适用于 Home Assistant 的 deCONZ 应用，可以在应用页面的 [**设置** > **应用** > **deCONZ**](https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_deconz) 下，在 **主机名** 下查看主机名。
  - 例如：`core-deconz`
- 如果建议的端口不起作用，请尝试端口 `40850`。
- 运行独立实例的 deCONZ（非应用安装）需要在 deCONZ 网关和 Home Assistant 之间进行配对：

  - 要允许 Home Assistant 与 deCONZ 连接，请转到 Phoscon UI，选择 **设置** > **网关** > **高级**，然后选择 **认证应用** 按钮。
    - 在 deCONZ 集成的配置流程中也会显示相同的信息。

{% include integrations/config_flow.md %}

## 调试集成

如果 deCONZ 或集成出现问题，可以在日志中添加调试输出。

```yaml
logger:
  default: info
  logs:
    pydeconz: debug
    homeassistant.components.deconz: debug
```

## 故障排除

如果您遇到问题并想报告问题，请始终先确保您使用的是最新的 [deCONZ 软件版本](https://github.com/dresden-elektronik/deconz-rest-plugin/releases)和[硬件的最新固件](http://deconz.dresden-elektronik.de/deconz-firmware/?C=M;O=D)。

### 无状态更新

如果 {% term entities %} 的状态仅在 {% term integration %} 加载时（重启、重新加载、设置期间）才反映到 Home Assistant 中，那么您 deCONZ 实例运行所在的 WebSocket 配置可能有问题。deCONZ 集成使用 deCONZ REST API 提供的 WebSocket 端口。如果您运行的是 deCONZ Docker 容器，请确保它正确配置了 WebSocket 端口，以便 deCONZ 可以报告容器化环境外部暴露的端口。另外，请务必检查可能阻止某些端口通信的防火墙规则。

{% include integrations/actions.md %}

## 遥控器设备

遥控器（ZHASwitch 类别）不会作为常规实体公开，而是作为名为 `deconz_event` 的事件公开，其负载包含 `id` 和 `event`。Id 将是 deCONZ 中的设备名称，Event 将是开关的瞬时状态。

根据设备不同，负载中也可能包含一些设备特定的属性。对于 Aqara Magic Cube，将公开一个额外的 `gesture` 属性。对于 tint 遥控器，负载中将包含 `angle` 和 `xy` 属性。手势用于某些 Aqara Magic Cube 特定事件，例如：翻转 90 度、翻转 180 度、顺时针和逆时针旋转。但是，将创建一个传感器实体来显示开关的电池电量（由 deCONZ 报告），名称为 sensor.device_name_battery_level。

对于开关，事件代码通常是 4 个数字，其中第一位和最后一位数字是这里关注的重点。

| 开关代码 | 描述               |
| ----------- | -------------------- |
| 1XXX        | 按钮 #1 至 #8   |
| XXX1        | 按钮按住          |
| XXX2        | 按钮短按释放 |
| XXX3        | 按钮长按释放  |

例如，在 Philips Hue Dimmer 上，2001 表示按住调高亮度按钮。

对于 IKEA Tradfri 遥控器，第一位数字表示按钮：1 表示中间，2 表示向上，3 表示向下，4 表示向左，5 表示向右（例如，`"event": 1002` 表示中间按钮短按释放）。

Aqara Magic Cube 的特定手势为：

| 手势 | 描述            |
| ------- | ---------------------- |
| 0       | 唤醒                  |
| 1       | 摇晃                  |
| 2       | 自由落体              |
| 3       | 翻转 90                |
| 4       | 翻转 180               |
| 5       | 向任意一面移动       |
| 6       | 在任意一面双击 |
| 7       | 顺时针旋转         |
| 8       | 逆时针旋转 |

### 查找事件

转到 {% my tools_events title="**Settings** > **Tools** > **Events**" %}。在 **侦听事件** 部分添加 `deconz_event` 并按 **开始侦听**。来自 deCONZ 的所有事件现在都会显示，在监控日志时按下遥控器按钮，应该很容易找到您要查找的事件。

### 设备触发器

为了简化在自动化中使用遥控设备，deCONZ 集成将它们公开为设备触发器。这将公开按钮按下和旋转的所有可能变化。支持大多数流行品牌的 Zigbee 遥控器。

#### 请求支持新的设备触发器

如果您有一个尚未受支持的 Zigbee 遥控器，可以通过在 Home Assistant Core GitHub 仓库创建议题来请求支持。这需要设备型号（可从调试日志中获取）以及动作和按钮事件的映射，例如，Hue 调光遥控器型号 `RWL021`，短按开启 1000。

## 示例

### YAML

#### 使用无线调光器增加和减少输入数字


```yaml
automation:
  - alias: "'Toggle lamp from dimmer'"
    initial_state: "on"
    triggers:
      - trigger: event
        event_type: deconz_event
        event_data:
          id: remote_control_1
          event: 1002
    actions:
      - action: light.toggle
        target:
          entity_id: light.lamp

  - alias: "Increase brightness of lamp from dimmer"
    initial_state: "on"
    triggers:
      - trigger: event
        event_type: deconz_event
        event_data:
          id: remote_control_1
          event: 2002
    actions:
      - action: light.turn_on
        target:
          entity_id: light.lamp
        data:
          brightness: >
            {% set bri = state_attr('light.lamp', 'brightness') | int %}
            {{ [bri+30, 249] | min }}

  - alias: "Decrease brightness of lamp from dimmer"
    initial_state: "on"
    triggers:
      - trigger: event
        event_type: deconz_event
        event_data:
          id: remote_control_1
          event: 3002
    actions:
      - action: light.turn_on
        target:
          entity_id: light.lamp
        data:
          brightness: >
            {% set bri = state_attr('light.lamp', 'brightness') | int %}
            {{ [bri-30, 0] | max }}

  - alias: 'Turn lamp on when turning cube clockwise'
    initial_state: "on"
    triggers:
      - trigger: event
        event_type: deconz_event
        event_data:
          id: remote_control_1
          gesture: 7
    actions:
      - action: light.turn_on
        target:
          entity_id: light.lamp
```


#### 通过 Müller Licht tint 遥控器更改颜色


```yaml
automation:
  - alias: "React to color wheel changes"
    triggers:
      - trigger: event
        event_type: deconz_event
        event_data:
          id: tint_remote_1
          event: 6002
    actions:
      - action: light.turn_on
        data:
          xy_color:
            - '{{ trigger.event.data.xy.0 }}'
            - '{{ trigger.event.data.xy.1 }}'
          entity_id: light.example_color_light_1
    mode: restart
```


#### 彩色闪烁 - 使用 deconz.configure 的 RGB Philips Hue 灯泡

注意：需要 `on: true` 才能在 Philips Hue 灯泡关闭时更改颜色。如果指定了 `on: true`，灯泡在闪烁完成后会保持开启。之前的颜色不会被保存或恢复。要对灯组进行彩色闪烁，请将 `/state` 替换为 `/action`，并将灯组指定为实体。

```yaml
automation:
  - alias: "Flash Hue Bulb with Doorbell Motion"
    triggers:
      - trigger: state
        entity_id: binary_sensor.doorbell_motion
        to: "on"
    actions:
      - action: deconz.configure
        data:
          entity: light.hue_lamp
          field: /state
          data:
            'on': true
            hue: 65535
            sat: 255
            bri: 255
            alert: "breathe"
      - delay: 00:00:15
      - action: deconz.configure
        data:
          entity: light.hue_lamp
          field: "/state"
          data:
            'on': false
```

## 平台

`entity_id` 名称将是 `platform.device_name`，其中 `device_name` 在 deCONZ 中定义。

### 警报控制面板

物理键盘的实体。可以处于 4 种不同模式（`arm_away`、`arm_home`、`arm_night` 或 `disarmed`）。更改状态会从键盘发出声音通知。

该设备还会公开一种新的事件类型 `deconz_alarm_event`，它反映警报控制面板平台不支持的信号。
负载由一个事件组成（`emergency`、`fire`、`invalid_code` 或 `panic`）。

### 二元传感器

支持以下传感器类型：

- 警报信号
- 火灾/烟雾检测
- 打开/关闭检测
- 存在检测
- 振动检测
- 漏水检测

### 气候

有关配置说明，请参阅 [deCONZ 主集成](/home-assistant/integrations/deconz/)。

气候目前代表恒温器。

请注意，气候平台中的设备标识为传感器，因此有一个手动维护的列表来定义哪些“传感器”是气候设备。

### 遮盖设备

遮盖设备是诸如通风风阀或智能窗户遮盖设备之类的设备。

### 风扇

来自 deCONZ 的风扇目前是照明和风扇装置的组合。

### 灯光

灯光平台保留灯光设备和 deCONZ 灯组。在 deCONZ 中创建的灯组将在 Home Assistant 中创建为名为 `light.group_name_in_deconz` 的灯光，从而允许用户仅通过一次对 deCONZ 的 API 调用控制灯组。

### 锁

锁是诸如 Danalock Zigbee 锁之类的设备。

### 场景

`entity_id` 名称将是 `scene.group_scene_name`，其中 `group` 是场景所属的组，名称是场景的名称，组和名称均在 deCONZ 中定义。

### 传感器

支持以下传感器类型：

- 空气质量传感器
- 电池传感器
- 消耗传感器
- 日光
- 湿度传感器
- 水分传感器
- 光照水平传感器
- 功率传感器
- 压力传感器
- 开关
- 温度传感器

开关不会作为普通实体公开，有关更多详细信息，请参阅 [deCONZ 主集成](/home-assistant/integrations/deconz/)。

#### deCONZ 日光传感器

deCONZ 日光传感器是自 2.05.12 版本起内置于 deCONZ 软件中的特殊传感器。它在 Home Assistant 中表示为名为 sensor.daylight 的传感器。该传感器的状态值是一个与日光阶段相对应的字符串（以下描述取自 [SunCalc](https://github.com/mourner/suncalc)，deCONZ 实现基于该项目）：

| 传感器状态  | 描述                                                              |
| ------------- | ------------------------------------------------------------------------ |
| sunrise_start | 日出开始（太阳上边缘出现在地平线上）                     |
| sunrise_end   | 日出结束（太阳下边缘接触地平线）                |
| golden_hour_1 | 早晨黄金时段（柔和光线，摄影的最佳时间）          |
| solar_noon    | 太阳正午（太阳处于最高位置）                              |
| golden_hour_2 | 傍晚黄金时段                                                      |
| sunset_start  | 日落开始（太阳下边缘接触地平线）               |
| sunset_end    | 日落（太阳消失在地平线以下，傍晚民用暮光开始） |
| dusk          | 黄昏（傍晚航海暮光开始）                                  |
| nautical_dusk | 航海黄昏（傍晚天文暮光开始）                     |
| night_start   | 夜晚开始（足够黑暗以进行天文观测）                 |
| nadir         | 天底（夜晚最暗的时刻，太阳处于最低位置）   |
| night_end     | 夜晚结束（早晨天文暮光开始）                        |
| nautical_dawn | 航海黎明（早晨航海暮光开始）                         |
| dawn          | 黎明（早晨航海暮光结束，早晨民用暮光开始）     |

该传感器还有一个名为 "daylight" 的属性，当传感器状态为 `golden_hour_1`、`solar_noon` 或 `golden_hour_2` 时，该属性的值为 `true`，否则为 `false`。

这些状态可以在自动化中用作触发器（例如，在某个日光阶段开始或结束时触发）或条件（例如，仅在处于某个日光阶段时触发）。

deCONZ 日光传感器在 Home Assistant 中[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。可以通过在 Home Assistant UI 中转到您的 deCONZ 控制器设备来手动启用它。

### 警笛

控制可听设备，并限制信号应持续发声的时间。

### 开关

开关是诸如电源插头之类的设备。

`entity_id` 名称将是 `switch.device_name`，其中 `device_name` 在 deCONZ 中定义。
