---
description: 通过红外发射器控制 Edifier 音箱的集成。
ha_release: 2026.7
ha_domain: edifier_infrared
---

**Edifier Infrared** {% term integration %} 集成允许您使用之前在 Home Assistant 中配置的任意红外发射器来控制 Edifier 音箱。

由于该集成通过红外通信，它以单向、“发送即忘”的方式工作：命令会发送到音箱，但没有反馈通道来确认当前状态。因此该集成使用假定状态。

## 前提条件

{% include integrations/infrared_controlled.md %}

例如，您可以使用一个 ESPHome 设备，将其红外 LED 对准您的 Edifier 音箱。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Speaker model or remote profile:
  description: 要控制的 Edifier 音箱型号或遥控器配置文件。请选择与您的硬件最匹配的选项，以便集成使用正确的红外命令集。某些选项对应的是共享的遥控器配置文件，而非确切的音箱型号名称。
IR transmitter:
  description: 用于发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已配置红外发射器的实体。
{% endconfiguration_basic %}

## 支持的设备

该集成支持以下 Edifier 音箱型号和遥控器配置文件：

- R1280DB
- R1280T
- R1380DB
- R1700BT
- R1700BTs
- R1855DB
- R2000DB
- R2730DB
- RC10D1
- RC13D
- RC17A
- RC20G
- RC31A
- RC80B
- S3000 Pro
- S360DB

其中多个型号共享相同的红外命令集，因此随相同遥控器出货的其他 Edifier 音箱也可能适用——请尝试列表中最接近的型号。如果您的型号不在列表中且希望获得支持，请携带从您的遥控器捕获的红外信号[在 infrared-protocols 仓库中提交 issue](https://github.com/home-assistant-libs/infrared-protocols/issues)。

## 支持的功能

**Edifier Infrared** 集成提供以下实体。

### 媒体播放器

- **Edifier 音箱**
  - **描述**：代表 Edifier 音箱，允许您通过红外命令控制它。
  - **支持的功能**：打开、关闭、音量增大、音量减小、静音、播放、暂停、下一曲和上一曲。支持的具体功能取决于所选型号，因为并非每个 Edifier 遥控器都提供相同的按钮。

### 按钮

某些型号还提供按钮实体，用于媒体播放器实体未提供的功能，例如选择特定输入源或切换音效。可用的按钮取决于所选型号，因为并非每个 Edifier 遥控器都提供相同的按钮。可能的按钮包括：

- **Bluetooth**：将音箱切换到其蓝牙输入。
- **USB**：将音箱切换到其 USB 输入。
- **Line 1** 和 **Line 2**：将音箱切换到对应的线路输入。
- **Line / Balanced**：在线路输入和平衡输入之间切换。
- **AUX**：将音箱切换到其辅助输入。
- **PC**：将音箱切换到其 PC 输入。
- **Optical**：将音箱切换到其光纤输入。
- **Coaxial**：将音箱切换到其同轴输入。
- **Optical / Coaxial**：在光纤输入和同轴输入之间切换。
- **Classic EQ**、**Dynamic EQ**、**Monitor EQ** 和 **Vocal EQ**：选择对应的均衡器预设。
- **FX on** 和 **FX off**：打开或关闭音箱的音效。


## 已知限制

- 该集成使用假定状态，这意味着 Home Assistant 无法读取音箱的实际状态（例如，它是开启还是关闭，或者当前音量是多少）。
- 打开和关闭音箱发送的是同一个红外电源切换命令，这是红外遥控器的标准做法。播放和暂停也是如此。
- 音量控制仅支持步进调节；无法设置绝对音量级别。
- 媒体播放器实体不提供输入源选择功能。对于支持该功能的型号，提供了专用按钮来切换输入源。
- **R1280T** 型号仅支持音量增大、音量减小和静音，因为其遥控器没有电源或播放按钮。
- **S360DB** 型号不支持静音，因为其遥控器没有静音按钮。

## 移除集成

该集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
