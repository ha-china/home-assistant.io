---
description: 通过红外发射器控制 Marantz 功放的集成。
ha_release: 2026.6
ha_domain: marantz_infrared
---

**Marantz Infrared** {% term integration %}（集成）允许您使用之前在 Home Assistant 中配置的任意红外发射器来控制 Marantz 功放。

由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到功放，但没有反馈通道来确认当前状态。因此该集成使用假定状态。

## 前提条件

{% include integrations/infrared_controlled.md %}

例如，您可以使用一个 ESPHome 设备，将其红外 LED 对准您的 Marantz 功放。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Model:
  description: 要控制的 Marantz 型号。目前仅支持 **PM6006**。
Infrared transmitter:
  description: 用于发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已设置好红外发射器的实体。
{% endconfiguration_basic %}

## 支持的设备

该集成目前支持 **Marantz PM6006** 合并式功放。其他 Marantz 功放共享大部分红外命令集，但每个型号都有自己的特殊之处（例如，存在哪些输入、哪些功能以独立代码而非切换键的形式存在，以及数字输入需要哪些专有的“Pre-Code”38 kHz 原始时序）。添加更多型号是一项社区工作——如果您拥有其他 Marantz 功放并希望获得支持，请[在 infrared-protocols 仓库中提交 issue](https://github.com/home-assistant-libs/infrared-protocols/issues)，并附上从您的遥控器捕获的红外信号。

## 支持的功能

### 实体

**Marantz Infrared** 集成提供以下实体。

#### 按钮

按钮实体是为不属于媒体播放器的功放功能而创建的。每个按钮在按下时会发送相应的红外命令。

- **Speaker A/B** — 在 A 和 B 扬声器输出之间切换。
- **Source direct** — 切换 source-direct 模式。
- **Loudness** — 切换响度补偿。

#### 媒体播放器

- **Marantz Amplifier PM6006**
  - **描述**：代表该功放，并允许您通过红外命令控制它。
  - **支持的功能**：打开、关闭、音量增大、音量减小、静音和音源选择。
  - **音源**：CD、Coax、Network、Optical、Phono、Recorder、Tuner。

## 已知限制

- 该集成使用假定状态，这意味着 Home Assistant 无法读取功放的实际状态（例如，它是开启还是关闭、当前音量是多少，或哪个音源处于活动状态）。
- 打开和关闭功放发送的是同一个红外电源切换命令，这是红外遥控器的标准做法。
- 音量控制仅支持步进调节；无法设置绝对音量级别。
- **Optical** 音源是一个单一的切换键，可在功放的两个光纤输入（Optical 1 / Optical 2）之间循环切换。功放没有为每个输入提供独立的红外代码，因此集成无法确定性地选择特定的光纤输入——按下 **Optical** 会切换到功放记忆中最后使用的那个光纤输入，再次按下则切换到另一个。

## 移除集成

该集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
