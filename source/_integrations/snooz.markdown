---
description: 关于如何将 SNOOZ 设备集成到 Home Assistant 的说明。
ha_release: '2022.11'
ha_domain: snooz
---

将 [SNOOZ](https://getsnooz.com/) 设备集成到 Home Assistant 中。

{% include integrations/config_flow.md %}

启用 [蓝牙](/home-assistant/integrations/bluetooth) 集成并正常工作后，SNOOZ 集成会自动发现设备。

## 支持的设备

- [SNOOZ White Noise Machine](https://getsnooz.com/products/snooz-white-noise-machine)
- [SNOOZ Pro](https://getsnooz.com/products/snooz-pro-white-noise-machine)
- [SNOOZ Breez](https://getsnooz.com/products/snooz-breez-smart-bedroom-fan-sound-machine)


## 设置

设备被发现后，需要将其置于配对模式才能完成设置。

### 进入配对模式

1. 确保设备未连接到移动应用或任何其他蓝牙控制器。
2. 按住电源按钮，直到所有按钮开始闪烁（约 5 秒）。

<p class='img'>
  <img src='/home-assistant/images/integrations/snooz/pairing_mode.jpg' alt='SNOOZ White Noise Machine 的俯视图，突出显示了电源按钮。'>
</p>

## 支持的功能

**Snooz** 集成提供以下实体（entity）。

### 风扇

设备以风扇（fan）实体的形式呈现，并与设备保持持久连接。

风扇速度百分比映射到设备的音量级别。

{% note %}
低于 10 的速度百分比没有效果——它们在设备上都映射为值 1。
{% endnote %}

{% include integrations/actions.md %}

## 已知限制

- 在所有型号上，该集成仅控制声音（开/关和音量）。声音以风扇实体的形式呈现，其中风扇速度用于设置音量。
- 在 SNOOZ Breez 上，目前尚不支持制冷风扇和夜灯。
