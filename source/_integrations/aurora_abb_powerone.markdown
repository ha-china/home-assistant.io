---
description: 关于如何在 Home Assistant 中集成 Aurora ABB PowerOne 太阳能逆变器的说明。
ha_release: 0.96
ha_domain: aurora_abb_powerone
---

此 {% term integration %} 实现了与 PVI-3.0/3.6/4.2-TL-OUTD ABB 系列太阳能逆变器的直接 RS485 连接，也可能适用于其他型号。
该逆变器此前由 PowerOne 制造，后来被 ABB 收购。

Python 库支持通过 TCP/IP 方式与逆变器通信，但此集成中的实现并不支持该方式。

此集成会将逆变器创建为一个设备（device），包含三个传感器，分别报告以瓦特为单位的实时输出功率、以千瓦时为单位的发电量以及设备温度。

请注意，光伏逆变器在黑暗中无法响应通信，
因此传感器在夜间会显示“不可用”。

RS485 连接可以使用低成本的 USB-RS485 转换器来实现。它可以通过两线接口工作，但使用带有独立接地参考的接口可能更可靠。

{% include integrations/config_flow.md %} 

首次设置时，逆变器需要处于开启状态（即白天）并正确连接。通常只需选择正确的串口并保留默认地址 `2` 即可。
