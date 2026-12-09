---
description: 将 Arcam FMJ 接收器集成到 Home Assistant 的说明。
ha_release: 0.96
ha_domain: arcam_fmj
---

**Arcam FMJ 接收器**集成允许您从 Home Assistant 控制 [Arcam 接收器和处理器](https://www.arcam.co.uk/range/fmj.htm)。

支持的设备：

- AV 40
- AV 41
- AV 860
- AVR 5
- AVR 10
- AVR 11
- AVR 20
- AVR 21
- AVR 30
- AVR 31
- AVR 380
- AVR 390
- AVR 450
- AVR 550
- AVR 750
- AVR 850
- AVR 860
- SA 10
- SA 20
- SA 30
- SR 250
- ST 60

此集成也可能适用于 [JBL](https://www.jblsynthesis.com/products/electronics/) 和 [AudioControl](https://www.audiocontrol.com/home-audio/) 接收器和处理器，因为它们与 Arcam 使用相同的固件。

- SDP-55/58

{% include integrations/config_flow.md %}

## 支持的功能

### 二进制传感器

该集成提供以下诊断二进制传感器，每个区域（zone）各一个。它们[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

- **区域输入视频隔行扫描**
  - **描述**：指示输入视频信号是否使用隔行扫描。信号为隔行扫描时为 `on`，为逐行扫描时为 `off`，视频参数不可用时为 `unknown`。

### 传感器

该集成提供诊断传感器，用于监测每个区域的输入音频和视频流属性。所有传感器默认处于禁用状态，可以在设备页面启用。

#### 视频传感器

- **输入视频水平分辨率**
  - **描述**：输入视频信号的水平分辨率，单位为像素。
- **输入视频垂直分辨率**
  - **描述**：输入视频信号的垂直分辨率，单位为像素。
- **输入视频刷新率**
  - **描述**：输入视频信号的刷新率，单位为 Hz。
- **输入视频宽高比**
  - **描述**：输入视频信号的宽高比。
  - **选项**：16:9、4:3、Undefined
- **输入视频色彩空间**
  - **描述**：输入视频信号的色彩空间。
  - **选项**：Normal、HDR10、HDR10+、HLG、Dolby Vision

#### 音频传感器

- **输入音频格式**
  - **描述**：输入音频信号的格式。
  - **选项**：Analogue direct、Auro-3D、Dolby Atmos、Dolby Digital、Dolby Digital EX、Dolby Digital Plus、Dolby Digital Surround、Dolby TrueHD、DTS、DTS 96/24、DTS Core、DTS-ES Discrete、DTS-ES Discrete 96/24、DTS-ES Matrix、DTS-ES Matrix 96/24、DTS-HD High Resolution Audio、DTS-HD Master Audio、DTS Low Bit Rate、DTS:X、IMAX Enhanced、PCM、PCM zero、Undetected、Unsupported
- **输入音频配置**
  - **描述**：输入音频信号的空间声道配置。
  - **选项**：Mono、Mono + LFE、Dual mono、Dual mono + LFE、Stereo only、Stereo only Lo/Ro、Stereo only Lo/Ro + LFE、Stereo + LFE、Stereo downmix、Stereo downmix + LFE、Stereo center、Stereo center + LFE、Stereo surround mono、Stereo surround mono + LFE、Stereo surround L/R、Stereo surround L/R + LFE、Stereo surround L/R back mono、Stereo surround L/R back mono + LFE、Stereo surround L/R back matrix、Stereo surround L/R back matrix + LFE、Stereo surround L/R back L/R、Stereo surround L/R back L/R + LFE、Stereo center surround mono、Stereo center surround mono + LFE、Stereo center surround L/R、Stereo center surround L/R + LFE、Stereo center surround L/R back mono、Stereo center surround L/R back mono + LFE、Stereo center surround L/R back matrix、Stereo center surround L/R back matrix + LFE、Stereo center surround L/R back L/R、Stereo center surround L/R back L/R + LFE、Auro quad、Auro 2.2.2、Auro 5.0、Auro 5.1、Auro 8.0、Auro 9.1、Auro 10.1、Auro 11.1、Auro 13.1、Undetected、Unknown
- **输入音频采样率**
  - **描述**：输入音频信号的采样率，单位为 Hz。

## 电源状态

Arcam 接收器在待机时会关闭其网络端口，该集成将每 5 秒尝试重新连接接收器。这意味着无法通过内置网络连接开启第一个区域的电源。

注意：一些较新的型号支持配置设备在待机模式下保持网络端口处于活动状态。该设置位于 **HDMI Settings** > **HDMI Bypass & IP** 下。启用 **HDMI & IP On** 将允许从 Home Assistant 进行完整的电源控制。

还有另外两种实现完整电源控制的方案：红外（IR）或串口网关。

### 红外命令

使用红外发射器发送命令以开启设备，使用以下独立码：

- 区域 1：协议：RC5 设备：16 功能：123
- 区域 2：协议：RC5 设备：23 功能：123

开机有时需要发送两个红外码。您可以使用 [irgen](https://github.com/elupus/irgen) 工具生成 raw、broadlink 或其他红外格式的字符串，例如：

```shell
irgen -i rc5 -d 16 0 123 -o broadlink_base64 -r 2
```

要触发此红外命令，请为 `media_player` 区域实体的 `entity_id` 添加一个基于事件 `arcam.turn_on` 的自动化。可以通过设备自动化添加，也可以使用普通自动化手动添加。

### 串口转网络网关

使用网络转串口网关连接到接收器的串口。串口始终可用，并且可以为设备开机。这也是最可靠的通信方式。
