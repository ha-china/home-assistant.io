---
description: 通过红外发射器控制 Persang 扬声器的集成。
ha_release: '2026.10'
ha_domain: persang_infrared
---

**Persang Infrared** {% term integration %} 集成允许您使用之前在 Home Assistant 中配置的任意红外发射器来控制 Persang 蓝牙扬声器。

由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到扬声器，但没有反馈通道来确认当前状态。因此该集成使用假定状态，并在重启后恢复它最后发送的状态。

## 前提条件

{% include integrations/infrared_controlled.md %}

例如，您可以使用一个 ESPHome 设备，将其红外 LED 对准您的扬声器。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Infrared transmitter:
  description: 用于发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的实体，且该硬件集成已配置了红外发射器。
{% endconfiguration_basic %}

## 支持的设备

这些红外命令是从随 Persang Octane 9 扬声器附带的遥控器上采集的。Persang 将同一款遥控器作为多种扬声器的备件出售，因此其他 Persang 型号很可能响应相同的命令，但目前仅验证了 Octane 9。

如果您的扬声器没有响应，或者您希望支持其他 Persang 遥控器，请[在 infrared-protocols 仓库中提交 issue](https://github.com/home-assistant-libs/infrared-protocols/issues)，并附上从您的遥控器采集的红外信号。

## 支持的功能

**Persang Infrared** 集成提供以下实体。

### 媒体播放器

- **Persang speaker**
  - **描述**：代表该扬声器，并允许您通过红外控制它。
  - **支持的功能**：打开、关闭、音量增大、音量减小、静音、播放、暂停、下一曲和上一曲。

### 按钮

媒体播放器实体未涵盖的其余遥控器按钮以按钮实体的形式提供：

- **Mode**：循环切换扬声器的播放模式。
- **Equalizer**：循环切换扬声器的均衡器预设。
- **Scan**：开始扫描当前音源。
- **Repeat**：循环切换重复模式。
- **Number 0** 到 **Number 9**：发送对应的数字键，扬声器用它来选择曲目。

## 已知限制

- 该集成使用假定状态，这意味着 Home Assistant 无法读取扬声器的实际状态（例如，它是开还是关，或者当前音量是多少）。
- 物理遥控器上的按键操作不会被跟踪。该集成只通过红外发射器发送命令，因此直接使用遥控器会使实体显示 Home Assistant 最后设置的状态。
- 打开和关闭扬声器发送的是同一个红外电源切换命令，这是红外遥控器的常见做法。播放和暂停、静音和取消静音也是如此。命令总是会被发送，因此如果扬声器和 Home Assistant 的状态不一致，发送相反的命令可以让它们重新同步。
- 音量控制仅支持步进调节；无法设置绝对音量。
- 重启后不会恢复静音状态。
- 不提供音源选择功能，因为遥控器上没有专门的音源按钮。
- 模式、均衡器和重复按钮是在可用设置之间循环切换，因此 Home Assistant 无法选择特定的设置，也无法判断当前激活的是哪一个。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
