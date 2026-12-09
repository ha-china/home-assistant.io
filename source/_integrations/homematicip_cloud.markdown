---
description: 将 Homematic IP 设备与 Home Assistant 集成的说明。
ha_release: 0.66
ha_domain: homematicip_cloud
---

**HomematicIP Cloud** {% term integration %} 集成将 Home Assistant 连接到 [Homematic IP](https://www.homematic-ip.com/) 云端，即 Homematic IP 应用所使用的同一云端。您的 Homematic IP 安装中的设备和分组会出现在 Home Assistant 中，一旦云端报告变更，这些变更就会立即到达。

## 支持的设备

The integration works with Homematic IP devices that are paired with a Homematic IP access point or a Home Control Unit (`HmIP-HCU1`). The lists below group the devices by the type of entity they create. A single physical device often creates entities of several types: a wall thermostat appears under *Climate*, *Sensors*, and *Binary sensors*. If your device isn't listed, see [troubleshooting](#troubleshooting).

您在 Homematic IP 应用中设置的分组也会出现：供暖分组显示为 climate 实体，开关分组显示为 switch，百叶窗分组显示为 cover，安防分组显示为 binary sensor。

### Alarm control panel

- 带内部和外部安防区域的组合报警控制面板（`HmIP-SecurityZone`）

### Binary sensors

- 接入点云连接和布防受阻（`HmIP-HAP`、`HmIP-HAP-B1`、`HmIP-HAP2`）
- 门窗触点，包括旋转把手传感器（`HmIP-SWDO`、`HmIP-SWDO-PL`、`HmIP-SWDO-I`、`HmIP-SWDM`、`HmIP-SWDM-B2`、`HmIP-SRH`）
- 触点接口（`HmIP-FCI1`、`HmIP-FCI6`、`HmIP-SCI`）
- 烟雾探测器（`HmIP-SWSD`、`HmIP-SWSD-2`）
- 运动和存在传感器（`HmIP-SMI`、`HmIP-SMI55`、`HmIPW-SMI55`、`HmIP-SMO`、`HmIP-SMO-A`、`HmIP-SMO230-A`、`HmIP-SPI`、`HmIPW-SPI`）
- 加速度、倾斜和振动传感器（`HmIP-SAM`、`HmIP-STV`、`ELV-SH-CTV`、`ELV-SH-TACO`）
- 雨水传感器（`HmIP-SRD`）
- 水浸传感器（`HmIP-SWD`）
- 天气传感器的风暴、日照和雨水（`HmIP-SWO-B`、`HmIP-SWO-PL`、`HmIP-SWO-PR`）
- 断水供水装置的水报警（`HmIP-WSS`、`HmIP-WSS-GB`）
- 可插拔电源监控（`HmIP-PMFS``）
- 有线输入模块，16 和 32 通道（`HmIPW-DRI16`、`HmIPW-DRI32`）
- 电池供电设备的低电量，包括报警警笛（`HmIP-ASIR`、`HmIP-ASIR-O`、`HmIP-ASIR-B1`）
- Full Flush Lock Controller 的玻璃破碎和锁状态传感器（`HmIP-FLC`）
- 门锁传感器（`HmIP-DLS`）
- 墙面恒温器的供暖输出，在恒温器的开关输出启用时显示（`HmIP-BWTH`、`HmIP-WGT`、`HmIP-WGT-A`、`HmIP-WGTC`）

### Buttons

- 壁挂式车库门控制器（`HmIP-WGC`）
- Full Flush Lock Controller 的开门器（`HmIP-FLC`）
- Full Flush Door Controller 的开门器（`HmIP-FDC`）
- 识别（Identify），使设备发出信号指示其位置，适用于支持该功能的设备

### Climate

该集成为每个房间创建一个 climate 实体，作为 Homematic IP 供暖分组（`HmIP-HeatingGroup`）。该分组从该房间内以下任意设备读取温度和湿度，并驱动其后的地暖或散热器执行器：

- 墙面恒温器（`HmIP-WTH`、`HmIP-WTH-1`、`HmIP-WTH-2`、`HmIP-WTH-B`、`HmIPW-WTH`、`HmIP-BWTH`、`HmIP-BWTH-24`、`HmIP-WGT`、`HmIP-WGT-A`、`HmIP-WGTC`、`ALPHA-IP-RBG`、`ALPHA-IP-RBGa`）
- 散热器恒温器（`HmIP-eTRV`、`HmIP-eTRV-2`、`HmIP-eTRV-2-UK`、`HmIP-eTRV-2-B`、`HmIP-eTRV-2-B1`、`HmIP-eTRV-3`、`HmIP-eTRV-C`、`HmIP-eTRV-CL`、`HmIP-eTRV-E`、`HmIP-eTRV-F`）
- 温度和湿度传感器（`HmIP-STH`、`HmIP-STHD`）

地暖执行器通过 climate 分组操作（`HMIP-FAL230-C6`、`HMIP-FAL230-C10`、`HMIP-FAL24-C6`、`HMIP-FAL24-C10`、`HMIP-FALMOT-C8`、`HMIP-FALMOT-C12`、`HmIPW-FALMOT-C12`）。

### Covers

- 百叶窗执行器（`HmIP-BROLL`、`HmIP-FROLL`）
- 窗帘执行器（`HmIP-BBL`、`HmIP-FBL`、`HMIP-DRBLI4`、`HmIPW-DRBL4`）
- 车库门模块（`HmIP-MOD-TM`、`HMIP-MOD-HO`）
- Hunter Douglas 和 Erfal 窗帘（`HMIP-HDM1`）

### Events

- 遥控器、壁挂式按钮及其他带按键设备的按钮按下（`HmIP-RC8`、`HmIP-MOD-RC8`、`HmIP-WRC2`、`HmIPW-WRC2`、`HmIP-WRC6`、`HmIP-WRC6-230`、`HmIPW-WRC6`、`HmIP-WRCC2`、`HmIP-WRCR`、`HmIP-BRC2`、`HmIP-KRC4`、`HmIP-KRCA`、`HmIP-KRC-K`、`HmIP-DBB`、`HmIP-WGC`、`HmIP-WGS`、`HmIP-SMI55`、`ELV-SH-CRC`），请参阅[按钮事件](#button-events)
- 暴露 `DOOR_BELL_INPUT` 通道的设备的门铃事件，例如 `HmIP-DSD-PCB` 和 `HmIP-DBB`

### Fans

- 壁挂式通用执行器，作为通风执行器（`HmIP-WUA`）

### Lights

- 调光执行器（`HmIP-BDT`、`HmIP-FDT`、`HmIP-PDT`、`HmIP-DRDI3`）
- 带按键的通用调光器（`HmIP-UDI-PB2`）
- 灯带和 RGBW 控制器（`HmIP-LSC`、`HmIP-RGBW`）；`HmIP-LSC` 还支持色温
- 带信号灯或电表的开关执行器（`HmIP-BSL`、`HmIP-BSM`）
- 壁挂式遥控器的状态灯（`HmIP-WRC6-230`、`HmIPW-WRC6`）
- 组合信号装置的灯（`HmIP-MP3P`）
- 有线调光模块，3 通道（`HmIPW-DRD3`）

### Locks

- 门锁驱动（`HmIP-DLD`、`HmIP-DLP`）

Full Flush Lock Controller（`HmIP-FLC`）没有 lock 实体。其锁状态是一个 binary sensor，其开门器是一个 button。

### Sensors

- 接入点占空比（`HmIP-HAP`、`HmIP-HAP-B1`、`HmIP-HAP2`）
- 接入点客户端角色，即 Home Assistant 在 Homematic IP 用户管理中的角色，在设置或重新认证后显示（`HmIP-HAP`、`HmIP-HAP-B1`、`HmIP-HAP2`）
- 墙面恒温器（`HmIP-WTH`、`HmIP-WTH-1`、`HmIP-WTH-2`、`HmIP-WTH-B`、`HmIPW-WTH`、`HmIP-BWTH`、`HmIP-WGT`、`HmIP-WGT-A`、`HmIP-WGTC`、`ALPHA-IP-RBG`、`ALPHA-IP-RBGa`）
- 散热器恒温器（`HmIP-eTRV`、`HmIP-eTRV-2`、`HmIP-eTRV-3`、`HmIP-eTRV-C`、`HmIP-eTRV-CL`、`HmIP-eTRV-E`、`HmIP-eTRV-F`）
- 温度和湿度传感器（`HmIP-STH`、`HmIP-STHD`、`HmIP-STHO`、`HmIP-STHO-A`、`ELV-SH-CTH`）
- 带两个探头的外部温度传感器（`HmIP-STE2-PCB`、`ELV-SH-PTI2`）
- 天气传感器，包含温度、湿度、照度、风力和雨水（`HmIP-SWO-B`、`HmIP-SWO-PL`、`HmIP-SWO-PR`）
- 光照传感器，室外型（`HmIP-SLO`）
- 运动和存在传感器，照度（`HmIP-SMI`、`HmIP-SMI55`、`HmIPW-SMI55`、`HmIP-SMO`、`HmIP-SMO230-A`、`HmIP-SPI`、`HmIPW-SPI`）
- 带方向识别的通行传感器（`HmIP-SPDR`）
- 旋转把手传感器的窗户状态（`HmIP-SRH`）
- 倾斜和振动传感器的倾斜角度和倾斜状态（`HmIP-STV`、`ELV-SH-CTV`、`ELV-SH-TACO`）
- 带电表的开关执行器的功率和能量（`HmIP-PSM`、`HmIP-PSM-CH`、`HmIP-PSM-IT`、`HmIP-PSM-UK`、`HmIP-PSM-PE`、`HmIP-PSMCO`、`HmIP-BSM`、`HmIP-BSM-I`、`HmIP-FSM`、`HmIP-FSM16`、`HmIP-USBSM`）
- 能量和燃气表接口（`HmIP-ESI`）
- 地暖执行器，阀位和阀门适配状态（`HmIP-FAL230-C6`、`HmIP-FAL230-C10`、`HmIP-FAL24-C6`、`HmIP-FAL24-C10`、`HmIP-FALMOT-C8`、`HmIP-FALMOT-C12`、`HmIPW-FALMOT-C12`）
- 电动地暖执行器的阀门状态（`HmIP-FALMOT-C8`、`HmIP-FALMOT-C12`、`HmIPW-FALMOT-C12`）
- 烟雾探测器污垢程度（`HmIP-SWSD-2`）
- 细粉尘传感器（`HmIP-SFD`）
- 土壤湿度传感器（`ELV-SH-SMSI`）
- 超声波距离传感器接口，距离和高度（`ELV-SH-DUSI`）
- 二氧化碳传感器（`HmIP-SCTH230`、`HmIP-WGTC`、`HmIPW-SCTHD`）
- 智能浇灌执行器的水流量和水量（`ELV-SH-WSM`）
- 断水供水装置的水流量（`HmIP-WSS`、`HmIP-WSS-GB`）

### Sirens

- 组合信号装置，包含其声音和音量（`HmIP-MP3P`）

### Switches

- 可插拔开关和电表（`HmIP-PS`、`HmIP-PSM`、`HmIP-PSM-CH`、`HmIP-PSM-IT`、`HmIP-PSM-UK`、`HmIP-PSM-PE`、`HmIP-PSMCO`、`HmIP-USBSM`）
- 嵌入式开关执行器和电表（`HmIP-FSM`、`HmIP-FSM16`）
- 带按键输入的嵌入式开关执行器（`HmIP-FSI6`、`HmIP-FSI16`）
- 带电表的品牌开关用开关执行器，嵌入式（`HmIP-BSM-I`）
- 集电极开路模块接收器，8 通道（`HmIP-MOD-OC8`）
- 多 IO 盒（`HmIP-MIOB`）
- 开关电路板（`HmIP-PCBS`、`HmIP-PCBS2`、`HmIP-PCBS-BAT`）
- 供暖系统用开关执行器，2 通道（`HmIP-WHS2`）
- 有线开关执行器，4 和 8 通道（`HmIPW-DRS4`、`HmIPW-DRS8`）
- 有线输入输出模块，6 通道（`HmIPW-FIO6`）
- DIN 导轨开关执行器（`HMIP-DRSI1`、`HMIP-DRSI4`）
- 开关执行器，2 通道（`ELV-SH-BS2`）
- 开关盒，8 通道（`ELV-SH-SB8`）
- 可开关电源，25 W（`ELV-SH-SPS25`）
- 墙面恒温器和壁挂式设备的开关输出（`HmIP-WGT`、`HmIP-WGT-A`、`HmIP-WGTC`、`HmIP-WGS`、`HmIP-WRC6-230`、`HmIP-FWI`、`HmIP-SCTH230`、`HmIP-SMO230-A`）

### Valves

- 智能浇灌执行器（`ELV-SH-WSM`）
- 断水供水装置（`HmIP-WSS`、`HmIP-WSS-GB`）

### Weather

- 天气传感器，基础版、增强版和专业版（`HmIP-SWO-B`、`HmIP-SWO-PL`、`HmIP-SWO-PR`）

## 前提条件

- 一个 Homematic IP 接入点或 Home Control Unit（`HmIP-HCU1`），已在 Homematic IP 应用中设置。
- 接入点 ID（SGTIN），印在接入点背面。
- 接入点的 PIN 码（如果您在 Homematic IP 应用中设置了的话）。

在设置过程中，Home Assistant 会要求输入接入点 ID 和 PIN 码，然后要求您按下接入点上的蓝色按钮。对于 Home Control Unit，请在开始之前按下设备顶部的按钮，并在 5 分钟内完成设置。

{% include integrations/config_flow.md %}

## 手动配置

除了通过 UI，您还可以在 {% term "`configuration.yaml`" %} 文件中添加接入点。使用 [homematicip](https://pypi.org/project/homematicip/) Python 包的 `hmip_generate_auth_token` 命令生成认证令牌，然后添加接入点：

```yaml
homematicip_cloud:
  - accesspoint: IDENTIFIER
    authtoken: AUTHTOKEN
  - name: Location2
    accesspoint: IDENTIFIER2
    authtoken: AUTHTOKEN2
```

{% configuration %}
name:
  required: false
  description: 用于标识您的接入点的名称，用作设备名称的前缀。
  type: string
accesspoint:
  required: true
  description: 接入点 ID（Serialized Global Trade Item Number，即 SGTIN）。
  type: string
authtoken:
  required: true
  description: "使用 `hmip_generate_auth_token` 生成的认证令牌。"
  type: string
{% endconfiguration %}

## 支持的功能

### 设备和分组

您在 Homematic IP 应用中添加或删除的设备和分组会镜像到 Home Assistant。分组会立即出现和消失。设备会立即消失，并在大约 30 秒后出现。请在该时间内为 Homematic IP 应用中的新设备命名，否则 Home Assistant 会使用基于设备类型的默认名称。您之后可以在 Home Assistant 中重命名该设备。

### 报警系统

较新的 Homematic IP 报警系统在窗户打开或设备不可达时会拒绝布防。此时 Home Assistant 会报告一个错误并指出这些设备，接入点的 **Arming blocked** binary sensor 会开启。它只遵循从 Home Assistant 发送的命令，并保持开启直到下一条命令通过。

若仍要布防报警系统，请使用 [`homematicip_cloud.arm_anyway`](/home-assistant/actions/homematicip_cloud.arm_anyway/) 动作。它会以 `away` 或 `home` 模式布防报警系统，并使阻止布防的传感器不受监控。

### 门锁和开门器

要控制 `HmIP-DLD` 门锁驱动或 `HmIP-FLC` 和 `HmIP-FDC` 的开门器，请在 Homematic IP 应用的 **Access Control** 下允许 Home Assistant 进行控制。

The door opener is a button entity. If the access authorization has a PIN, use the [`homematicip_cloud.pull_latch`](/home-assistant/actions/homematicip_cloud.pull_latch/) action with its `pin` field instead, because the button cannot pass a PIN.

### 按钮事件

带物理按钮的设备为每个按钮提供一个 event 实体。它会报告短按释放（`short_release`）、长按（`long_press`）和长按释放（`long_release`），您可以用它们来触发自动化。

{% important %}
如果某个按钮在 Homematic IP 应用中直接与执行器配对（*Direct Device Connection*，在德语应用中称为 *Direktverknüpfung*），云端看不到该按下操作，因此 Home Assistant 也无法对其做出反应。要在 Home Assistant 中使用该按钮，请要么在 Homematic IP 应用中移除直接配对，要么在 Homematic IP 应用中添加一个引用该按钮的自动化。之后云端会将按下操作转发给 Home Assistant。
{% endimportant %}

{% note %}
所有对接入点进行操作的动作都接受一个可选的 `accesspoint_id` 参数（Serialized Global Trade Item Number，即 SGTIN）。如果您的安装中只有一个接入点，可以省略此参数。如果有多个接入点，您可以在集成页面顶部找到该 ID，或查看印在接入点背面的 ID。
{% endnote %}

{% include integrations/actions.md %}

## HomematicIP Cloud 自动化示例

您的 Homematic IP 安装中的按钮、传感器和执行器可以控制 Home Assistant 中的任何设备，反之亦然。以下是一些帮助您入门的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：用按钮切换灯光

当您短暂按下按钮时切换灯光。

- **触发器**：收到事件
  - **目标**：您按钮的 event 实体
  - **事件类型**：**Short release**
- **动作**：切换灯光
  - **目标**：您的灯

{% details "YAML example for toggling a light with a button" %}

{% example %}
automation: |
  alias: "Toggle the living room light with button 3"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.wall_switch_button_3
      options:
        event_type:
          - short_release
  actions:
    - action: light.toggle
      target:
        entity_id: light.living_room
{% endexample %}

{% enddetails %}

### 自动化：通过双击激活场景

云端将双击作为两个 `short_release` 事件传递。在第一个事件之后，等待半秒以接收第二个。

{% details "YAML example for activating a scene with a double press" %}

{% example %}
automation: |
  alias: "Movie scene on a double press of button 3"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.wall_switch_button_3
      options:
        event_type:
          - short_release
  actions:
    - wait_for_trigger:
        - trigger: event.received
          target:
            entity_id: event.wall_switch_button_3
          options:
            event_type:
              - short_release
      timeout: "00:00:00.500"
      continue_on_timeout: false
    - action: scene.turn_on
      target:
        entity_id: scene.movie_night
{% endexample %}

{% enddetails %}

### 自动化：按住按钮时调暗灯光

按钮在您按住时报告 `long_press`，在您松开时报告 `long_release`。逐步调暗灯光，直到收到释放事件。

{% details "YAML example for dimming a light while holding a button" %}

{% example %}
automation: |
  alias: "Dim the living room light while holding button 3"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.wall_switch_button_3
      options:
        event_type:
          - long_press
  actions:
    - repeat:
        sequence:
          - action: light.turn_on
            target:
              entity_id: light.living_room
            data:
              brightness_step_pct: -5
          - delay: "00:00:00.200"
        while:
          - condition: state
            entity_id: event.wall_switch_button_3
            attribute: event_type
            state: long_press
{% endexample %}

{% enddetails %}

### 自动化：检测到漏水时切断水源

一旦水浸传感器检测到水，立即关闭断水供水装置，并发送通知。

- **触发器**：状态
  - **实体**：您的水浸传感器
  - **到**：**Wet**
- **动作**：
  - **关闭阀门**
    - **目标**：您的断水供水装置
  - **发送通知消息**
    - **目标**：您的手机

{% details "YAML example for shutting off the water on a leak" %}

{% example %}
automation: |
  alias: "Shut off the water on a leak"
  triggers:
    - trigger: state
      entity_id: binary_sensor.water_sensor_basement
      to: "on"
  actions:
    - action: valve.close_valve
      target:
        entity_id: valve.water_stop
    - action: notify.send_message
      target:
        entity_id: notify.mobile_app_phone
      data:
        message: "Water detected in the basement, the water supply is closed."
{% endexample %}

{% enddetails %}

## 数据更新

Home Assistant 保持与 Homematic IP 云端的连接，实时接收每一次变更，无需 {% term polling %}。如果连接中断，所有实体将变为不可用，直到连接恢复。之后 Home Assistant 会重新加载所有设备的当前状态。

云端限制一个 IP 地址可以发送的请求数量。如果它对您的地址进行了限流，Homematic IP 应用也会显示一条通知，Home Assistant 会等待限流结束后再重新连接。

## 已知限制

- `HmIP-DLD` 门锁驱动只能在无 PIN 码的情况下工作。请确保在 Homematic IP 应用中未为该设备设置 PIN 码。
- 开门器按钮无法传递 PIN 码。请改用 `homematicip_cloud.pull_latch` 动作。
- 直接与执行器配对的按钮的按下操作不会到达 Home Assistant。
- 没有双击事件。双击会作为两个 `short_release` 事件到达。

## Troubleshooting

{% details "Setup doesn't continue after you press the button" %}

### Symptom: Setup keeps waiting for the access point

You pressed the button on the access point, but setup doesn't continue.

#### Description

If your installation has more than one access point, for example, an HmIP-HAP and an HmIPW-DRAP, only the primary access point can register with Home Assistant. The primary access point's LED is blue, and the other access points' LEDs are turquoise. The primary access point isn't always the HmIP-HAP.

#### Resolution

1. During setup, enter the primary access point's SGTIN under **Access point ID (SGTIN)**, then press the button on that access point.
2. If the colors are hard to tell apart, try setting up the other access point.

{% enddetails %}

{% details "Can't control a lock or door opener" %}

### Symptom: A lock or door opener does not react

The device shows its state in Home Assistant, but nothing happens when you lock, unlock, or open it.

#### Resolution

1. Allow Home Assistant to control the device under **Access Control** in the Homematic IP app, see [door locks and door openers](#door-locks-and-door-openers).
2. For the `HmIP-DLD`, also make sure that no PIN is set.

{% enddetails %}

{% details "All entities are unavailable" %}

### Symptom: All HomematicIP Cloud entities are unavailable

The entities of all your Homematic IP devices are unavailable at the same time.

#### Description

Home Assistant has lost the connection to the Homematic IP cloud.

#### Resolution

1. Check whether the Homematic IP app still reaches your devices.
2. If the setup shows that the cloud is throttling your IP address, wait until the time in the message has passed. Home Assistant then reconnects by itself.

{% enddetails %}

{% details "A device or a value is missing" %}

### Symptom: A device or value from the Homematic IP app is missing

A device shows up in the Homematic IP app but not in Home Assistant, or a value is missing.

#### Description

The [homematicip Python library](https://github.com/hahn-th/homematicip-rest-api) that the integration uses most likely does not support it yet. Support for a device lands in the library first and reaches Home Assistant with a later release.

#### Resolution

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，打开 **HomematicIP Cloud** 集成，然后选择 **Download diagnostics**。设备 ID、标签、位置和令牌会被替换为占位符，因此您可以公开分享该文件。
2. 在该库的仓库中打开一个[新 issue](https://github.com/hahn-th/homematicip-rest-api/issues/new)，说明设备型号及其用途，并附上诊断文件。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
