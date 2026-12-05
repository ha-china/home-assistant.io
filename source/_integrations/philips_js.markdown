---
description: 将 Philips 电视添加到 Home Assistant 的说明。
ha_release: 0.34
ha_domain: philips_js
---

**Philips TV** {% term integration %} 集成允许您控制支持 [jointSPACE](http://jointspace.sourceforge.net/) JSON-API 的 Philips 电视。


## 前提条件

在添加该集成之前，值得先检查一下此集成是否适用于您。由于电视之间存在差异，您可能需要尝试不同的地址：

- 有些电视使用 `https://` 和端口 1926，其他电视则使用 `http://` 和端口 1925。

### 检查是否可以使用此集成

1. 检查您的电视是否响应以下组合之一：
    - `http://IP_ADDRESS_OF_TV:1925/system`
    - `https://IP_ADDRESS_OF_TV:1926/system`
2. 如果您收到了响应，则可以使用此集成。
   - 在响应中，您还应该能看到电视使用的 API 版本（`"api_version":{"Major":6...`）。
3. 对于较旧的电视，请按照[此处](http://jointspace.sourceforge.net/download.html)的说明激活 API，并确认您的型号是否受支持。
   - 请注意，并非所有列出的支持 jointSPACE 的设备都会在端口 1925 上运行 JSON 接口。
   - 至少 2011 年之前的某些型号就是如此。
   - 另外请注意，API 版本 6 需要使用电视上显示的 PIN 码进行身份验证。

{% include integrations/config_flow.md %}

### 功能

| 功能               | 1                | 5   | 6 (Android)        | 6 (Saphi)        |
| ------------------ | ---------------- | --- | ------------------ | ---------------- |
| 开机               | WOL / IR 发射器  | ?   | 是（如果始终开启） | WOL / IR 发射器  |
| 音量检测           | 是               | ?   | 是（不支持 CEC）   | 是               |
| 音量增大/减小      | 是               | ?   | 是                 | 是               |
| 设置音量           | 是               | ?   | 是                 | 是               |
| 信号源选择         | 是               | ?   | 是                 | 否               |
| 信号源检测         | 是               | ?   | 否                 | 否               |
| 频道选择           | 是               | ?   | 是                 | 是               |
| 频道检测           | 是               | ?   | 是                 | 否               |
| 收藏频道           | 否               | ?   | 是                 | 是               |
| 应用选择           | 否               | ?   | 是                 | 否               |
| 应用检测           | 否               | ?   | 是                 | 否               |
| 浏览 URL           | 否               | 否  | 否                 | 否               |
| 发送按键           | 否               | 否  | 否                 | 是               |
| Ambilight 控制     | 是               | ?   | 是                 | ?                |
| Ambilight 样式     | 否               | ?   | 是                 | 是               |
| Ambilight 测量     | 否               | 否  | 否                 | 否               |


### 打开设备

Philips TV 并不总是支持通过 API 开机。您可以通过红外（IR）发射器开机，某些型号也可以使用 Wake On LAN（WOL）开机。为了从实体触发此命令，该集成提供了一个 `device trigger`（设备触发器），可以将其设置为在 `media_player` 被要求开机时执行。

### 遥控器

该集成提供了一个遥控器实体，用于直接向电视发送遥控按键。以下命令列表可用于 `remote.send_command` 动作。

| 命令             | 备注                                      |
| ---------------- | ----------------------------------------- |
| Standby          |                                           |
| CursorUp         |                                           |
| CursorDown       |                                           |
| CursorLeft       |                                           |
| CursorRight      |                                           |
| Confirm          |                                           |
| Back             |                                           |
| Exit             |                                           |
| WatchTV          |                                           |
| Home             |                                           |
| Source           |                                           |
| List             |                                           |
| Find             |                                           |
| Options          |                                           |
| Adjust           |                                           |
| RedColour        |                                           |
| GreenColour      |                                           |
| YellowColour     |                                           |
| BlueColour       |                                           |
| Play             |                                           |
| PlayPause        | 在 Android 设备上映射为与 Play 相同       |
| Pause            |                                           |
| FastForward      |                                           |
| Stop             |                                           |
| Rewind           |                                           |
| Record           |                                           |
| ChannelStepUp    |                                           |
| ChannelStepDown  |                                           |
| Digit0           |                                           |
| Digit1           |                                           |
| Digit2           |                                           |
| Digit3           |                                           |
| Digit4           |                                           |
| Digit5           |                                           |
| Digit6           |                                           |
| Digit7           |                                           |
| Digit8           |                                           |
| Digit9           |                                           |
| Dot              |                                           |
| VolumeUp         |                                           |
| VolumeDown       |                                           |
| Mute             |                                           |
| Teletext         |                                           |
| Subtitle         |                                           |
| ClosedCaption    |                                           |
| TvGuide          |                                           |
| Info             |                                           |
| AmbilightOnOff   |                                           |
| Viewmode         |                                           |
| 3dFormat         |                                           |
| Multiview        |                                           |
| PictureStyle     |                                           |
| 3dDepth          |                                           |
| SoundStyle       |                                           |
| SurroundMode     |                                           |
| HeadphonesVolume |                                           |
| 2PlayerGaming    |                                           |
| Setup            |                                           |
| WhiteColour      |                                           |
| PowerOn          |                                           |
| PowerOff         | 在 Android 上映射为与 Standby 相同        |
| Online           |                                           |
| SmartTV          |                                           |
| PhilipsMenu      |                                           |

### Ambilight

该集成提供了一个灯光实体，用于控制电视上 Ambilight 的模式。它允许设置固定的背景颜色，或将电视切换到电视支持的某种休闲模式之一。

当灯光实体开启时，它控制 Ambilight；当它关闭时，电视以其标准的基于视频的方式控制 Ambilight。

限制：
 - 该集成不公开当前 Ambilight 的测量值，因为这会使 Home Assistant 的事件总线过载。
 - 不支持控制电视的标准（非专家）样式。

#### Ambilight+Hue

某些电视允许您将处理后的 Ambilight 颜色数据同步到您的 Philips Hue bridge。这可以让您的 Hue 灯光与电视的 Ambilight 同步，而无需购买 Hue Play HDMI Sync Box。
当您的电视支持此功能时，该集成会公开一个“Ambilight+Hue”开关实体，使您能够切换此功能。


## 二进制传感器

一些较新的 OS 版本支持通过 API 进行直播电视录制功能。
对于这些电视，此集成支持两个实体：

- 有新录制可用
- 录制进行中
