---
title: NAD 红外
description: 通过红外发射器控制 NAD 接收机、功放、CD 播放机和卡座的集成。
ha_categories:
  - media_entertainment.speakers_audio
ha_release: 2026.12
ha_iot_class: Assumed State
ha_codeowners:
  - '@rrooggiieerr'
ha_domain: nad_infrared
ha_config_flow: true
ha_platforms:
  - media_player
ha_integration_type: device
ha_quality_scale: silver
---

**NAD 红外**{% term integration %} 集成让您可以使用已在 Home Assistant 中设置好的红外发射器来控制 NAD 音频设备。它支持 NAD 接收机、功放、CD 播放机和卡座。

由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到设备，但没有反馈通道来确认当前状态。因此该集成使用假定状态（assumed state）。

## 使用场景

- 当您的电视或媒体播放器打开时，打开接收机并切换到正确的输入源。
- 通过单击或晨间例程，将接收机切换到调谐器和您喜爱的聆听模式。
- 当所有人离开家或您上床睡觉时关闭接收机。
- 在与系统其余部分相同的仪表盘上控制 NAD CD 播放机或卡座。

## 前提条件

{% include integrations/infrared_controlled.md %}

例如，您可以使用带有红外 LED 的 ESPHome 设备，将其对准您的 NAD 设备。

NAD 接收机和功放可以设置为多个红外通道之一，这样同一房间内的两台 NAD 设备就可以被分别控制。此集成仅适用于**红外通道 0**，即出厂默认设置。如果您的接收机没有响应，请检查其红外通道设置。在许多 NAD 接收机上，您可以同时按下面板上的 **Source <** 和 **Power** 按钮来切换红外通道。

{% include integrations/config_flow.md %}

添加集成时，首先选择您要控制的 NAD 设备类型，然后选择红外发射器。

添加集成时，首先选择您要控制的 NAD 设备类型，然后选择红外发射器。

{% configuration_basic %}
Device type:
  description: "要控制的 NAD 设备类型：**Receiver (amplifier with tuner)**（带调谐器的功放）、**Amplifier**（功放）、**CD player**（CD 播放机）或 **Cassette deck**（卡座）。"
Infrared emitter:
  description: 用于发送命令的红外发射器实体。该实体来自另一个已设置好红外发射器的集成，例如 ESPHome。
{% endconfiguration_basic %}

您可以多次添加该集成，每个要控制的 NAD 设备添加一次。不同类型的设备可以共享同一个红外发射器。每种设备类型和发射器的组合只能添加一次。

## 支持的设备

该集成使用 NAD 为其设备发布的红外代码，并结合来自开放的 [IRDB](https://github.com/probonopd/irdb) 的代码以及从 NAD AVR 4 遥控器捕获的代码。所有 NAD 组件共享相同的红外地址，因此预计同一时代的大多数 NAD 设备都可以工作。

以下接收机已确认使用这些代码：

- NAD T 175、T 187、T 765、T 775、T 777、T 785 和 T 787

并非每个型号都支持所有命令。例如，并非每个接收机都有所有输入源或所有聆听模式。

如果您拥有的 NAD 设备使用了此集成未涵盖的代码，您可以通过[提交 issue](https://github.com/home-assistant/core/issues) 并附上从您的遥控器捕获的红外信号来提供帮助。

## 支持的功能

### 媒体播放器

每个 NAD 设备都有一个媒体播放器实体。其功能取决于您选择的设备类型。

- **接收机和功放**
  - **支持的功能**：打开、关闭、音量增大、音量减小、静音、音源选择和声音模式选择。
  - **音源**：Input 1 至 Input 7、Front、MP 和 Tuner。
  - **声音模式**：Dolby Pro Logic IIx Movie、Dolby Pro Logic IIx Music、Dolby Surround EX、DTS Neo:6 Cinema、DTS Neo:6 Music、Matrix 7.1、EARS、Enhanced stereo、Stereo downmix、Direct 和 Bypass。
  - 最后选择的音源、声音模式和电源状态会在 Home Assistant 重启后被记住。
- **CD 播放机**
  - **支持的功能**：播放、暂停、停止、下一曲和上一曲。
- **卡座**
  - **支持的功能**：播放、暂停和停止。
  - 命令会发送到卡座 B。单卡座设备也会响应卡座 B 的命令。

## NAD 红外自动化示例

### 自动化：打开接收机并选择输入源

此自动化在电视打开时打开接收机并切换到 Input 1。

要在自动化编辑器中创建此自动化：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %} 并选择 **Create automation** > **Create new automation**。
2. 在 **When** 下，为电视的媒体播放器实体添加一个 **State** 触发器，并将 **To** 设置为 **On**。
3. 在 **Then do** 下，添加 **Media player: Turn on** 动作，并选择 NAD 接收机作为目标。
4. 添加一个 2 秒的 **Wait for time to pass (delay)** 动作，给接收机启动时间。
5. 添加 **Media player: Select source** 动作，选择 NAD 接收机作为目标，并将 **Source** 设置为 **Input 1**。
6. 保存自动化。

或者，您可以在 YAML 中添加此自动化：

{% raw %}

```yaml
automation:
  - alias: "Turn on NAD receiver with the TV"
    triggers:
      - trigger: state
        entity_id: media_player.living_room_tv
        to: "on"
    actions:
      - action: media_player.turn_on
        target:
          entity_id: media_player.nad_receiver
      - delay:
          seconds: 2
      - action: media_player.select_source
        target:
          entity_id: media_player.nad_receiver
        data:
          source: input_1
```

{% endraw %}

## 已知限制

- 该集成使用假定状态，这意味着 Home Assistant 无法读取设备的实际状态（例如，它是开还是关、当前音量是多少，或哪个音源处于活动状态）。使用物理遥控器或前面板所做的更改不会反映在 Home Assistant 中。
- 音量控制仅支持步进调节；无法设置绝对音量级别。
- NAD 接收机和功放只有静音切换功能，没有单独的静音开和静音关命令。静音和取消静音都会发送切换命令，且不跟踪静音状态。
- 在已选择 Tuner 的情况下再次选择 **Tuner** 作为音源会切换到下一个波段（AM → FM → DAB），与在遥控器上按两次该键相同。
- 目前不知道 NAD CD 播放机和卡座的电源命令，因此它们的媒体播放器无法打开或关闭它们。
- 卡座上的快进、快退、倒放和录音功能不可用。
- 仅支持红外通道 0。在红外通道 1 至 4 上，NAD 使用不同的帧格式。

## 故障排除

### 设备没有响应

1. 确保红外发射器与 NAD 设备前面的红外接收器之间有清晰的视线。
2. 检查 NAD 设备是否设置为红外通道 0。
3. 检查红外发射器本身是否工作，例如用它控制另一台设备。

### 选择音源或声音模式没有任何效果

并非每个 NAD 型号都有所有输入源或所有聆听模式。选择您的型号所没有的音源或声音模式不会产生任何效果。

### 移除红外发射器后集成设置失败

如果 NAD 设备使用的红外发射器实体已被移除，该集成将无法设置该设备，并显示错误：“此 NAD 设备使用的红外发射器已不存在。”请移除该 NAD 设备，然后使用另一个红外发射器重新添加。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
