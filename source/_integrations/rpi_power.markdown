---
description: 关于如何在 Home Assistant 中集成 Raspberry Pi Power Supply Checker 的说明。
ha_release: 0.116
ha_domain: rpi_power
---

**Raspberry Pi Power Supply Checker** {% term integration %} 集成（integration）可让您检测运行 Home Assistant 的 Raspberry Pi 上的[电源问题](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#power-supply-warnings)。

{% note %}
此集成只能监测 Home Assistant 所运行的那台 Raspberry Pi。它无法通过网络监测远程的 Raspberry Pi。

如果您有多台 Raspberry Pi，并且在其中一台上运行 Home Assistant，此集成只会检查安装了 Home Assistant 的那台 Pi 的电源状态。

{% endnote %}

{% include integrations/config_flow.md %}

## 支持的功能

此集成与内核的电源管理系统交互，以检测 Raspberry Pi 是否获得了足够的电力。它会创建一个二进制传感器（binary sensor），用于指示您的电源是否充足（正常状态），或者是否存在电压问题（问题状态）。

如果检测到问题，请考虑升级为质量更高的电源，以便为您的 Raspberry Pi 型号提供稳定 5V 电压和足够的电流。
