---
description: 通过红外发射器控制三星电视和空调的集成。
ha_release: 2026.6
ha_domain: samsung_infrared
---

**Samsung Infrared** {% term integration %} 集成可让您使用之前在 Home Assistant 中配置的任意红外发射器来控制三星电视或空调。

由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到设备，但没有反馈通道来确认其当前状态。因此，该集成使用假定状态（assumed states）。

## 支持的设备

该集成支持：

- 可通过标准三星红外协议控制的三星电视。
- 使用 Samsung AC 0292 红外协议的三星空调。

## 前提条件

{% include integrations/infrared_controlled.md %}

例如，您可以使用一个 ESPHome 设备，将其红外 LED 对准您的三星电视或空调。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Device type:
  description: 要控制的三星设备类型。选择 **TV** 或 **AC**（空调）。
Infrared transmitter:
  description: 用于发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的实体，且该集成已配置了红外发射器。
{% endconfiguration_basic %}

## 支持的功能

**Samsung Infrared** 集成根据设置期间选择的设备类型提供以下实体。

### AC

#### Climate

当选择 **AC** 作为设备类型时可用。

- **Samsung AC**：代表三星空调，允许您通过红外命令进行控制。支持的功能包括打开、关闭、HVAC 模式（关闭、自动、制冷、制热、除湿、仅送风）、目标温度（16-30°C，以 1°C 为步进）以及风扇模式（自动、低、中、高）。

### TV

#### Buttons

当选择 **TV** 作为设备类型时可用。

- **Power**：切换电视电源状态。
- **Source**：循环切换输入源，包括 TV、HDMI 1 至 HDMI 4、USB 驱动器、DLNA 设备以及其他可用源。
- **Settings**：打开电视设置菜单。
- **Info**：显示节目信息。
- **Exit**：退出当前菜单或应用。
- **Return**：返回上一个屏幕或菜单。
- **Home**：打开电视主屏幕。
- **Red**、**Green**、**Yellow**、**Blue**：用于特殊功能的彩色按钮（功能取决于当前上下文）。
- **Up**、**Down**、**Left**、**Right**：用于菜单导航的方向按钮。
- **OK**：确认菜单中的选择。
- **Previous channel**：切换到上一个观看的频道。
- **Number 0-9**：用于频道选择和文本输入的数字键。
- **Fast forward**：快进播放。
- **Rewind**：快退播放。
- **Record**：开始录制（如果电视支持）。
- **Tools**：打开工具菜单。
- **Browser**：打开网页浏览器。
- **AD/Subtitle**：切换音频描述或字幕。
- **E-Manual**：打开电子手册。

#### Media player

当选择 **TV** 作为设备类型时可用。

- **Samsung TV**：代表三星电视，允许您通过红外命令进行控制。支持的功能包括打开、关闭、音量增大、音量减小、静音、频道加、频道减、播放、暂停、停止以及源选择（TV、HDMI 1、HDMI 2、HDMI 3、HDMI 4）。

## Samsung Infrared 自动化示例

该集成可用于手动控制设备（通过仪表盘上的按钮或语音命令），或通过自动化自动发出命令。

{% include docs/paste_yaml_tip.md %}

### 自动化：当房间内无人时关闭电视

如果您将 Samsung Infrared 集成与具有功率监测功能的智能插头配合使用，您可以检测电视是否处于开启状态（参见**已知限制**部分），并在房间内无人时将其关闭。

- **触发器**：占用状态清除
  - **目标**：客厅占用传感器
  - **至少持续**：00:15:00
- **条件**：功率值（高于 10 W 并持续至少 1 分钟）
  - **目标**：电视功率传感器
- **动作**：按下按钮
  - **目标**：三星电视电源按钮

{% details "房间无人时关闭电视的 YAML 示例" %}

{% example %}
alias: "Turn TV off if the room is empty"
triggers:
  - trigger: occupancy.cleared
    target:
      entity_id: binary_sensor.living_room_occupancy
    options:
      for:
        minutes: 15
conditions:
  - condition: power.is_value
    target:
      entity_id: sensor.tv_power
    options:
      behavior: any
      for: '00:01:00'
      threshold:
        type: above
        value:
          active_choice: number
          number: 10
          unit_of_measurement: W
actions:
  - action: button.press
    target:
      entity_id: button.samsung_tv_power
{% endexample %}

{% enddetails %}

### 自动化：早上打开电视

您还可以配置一个自动化，在早上打开电视。

 - **触发器**：时间：现在是上午 9:00
- **动作**：按下按钮

{% details "每天 09:00 打开电视的 YAML 示例" %}

{% example %}
triggers:
  - trigger: time
    at: '09:00:00'
    weekday:
      - mon
      - tue
      - wed
      - thu
      - fri
      - sat
      - sun
conditions: []
actions:
  - action: button.press
    metadata: {}
    target:
      entity_id: button.samsung_tv_power
    data: {}
{% endexample %}

{% enddetails %}

## 已知限制

- 该集成使用假定状态（assumed state），这意味着 Home Assistant 无法读取设备的实际状态（例如，电视是开还是关，或空调当前的室温）。
  - 您仍然可以使用具有功率监测功能的智能插头来检测电视开启时增加的功耗。
- 对于媒体播放器，音量控制仅支持步进调节；无法设置绝对音量级别。
- 对于 climate 实体，摆风模式目前无法通过 UI 配置，并且始终以关闭状态发送。

## 故障排除

{% details "按钮不可用" %}

### 症状

在设备信息页面中，所有按钮都呈灰色，且“活动”面板显示它们为“不可用”。

#### 描述

该集成只有在配置并启用了可正常工作的红外发射器时才能运行。

#### 解决方法

1. 检查您的 Infrared Proxy Transmitter 设备是否已连接电源。
2. 检查发射器是否已在 Home Assistant 中配置。
3. 检查发射器实体是否已启用。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
