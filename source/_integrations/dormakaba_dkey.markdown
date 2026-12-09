---
description: 关于如何将 Dormakaba dKey 门锁集成到 Home Assistant 的说明。
ha_release: 2023.3
ha_domain: dormakaba_dkey
---

将 Dormakaba dKey 蓝牙低功耗（Bluetooth Low Energy）连接的门锁集成到 Home Assistant 中。

该集成仅支持通过蓝牙直接连接门锁。不支持通过 Dormakaba dKey 网关进行连接。

{% include integrations/config_flow.md %}

除了门锁实体（entity）之外，每个添加的 dKey 门锁还将具有：
- 一个电池传感器
- 一个显示门是否打开的 binary_sensor
- 一个显示门锁锁舌位置的 binary_sensor

{% important %}
Dormakaba dKey 门锁目前无法与 USB 适配器或内置蓝牙模块配合使用，只有配置为允许主动连接的 [ESPHome 蓝牙代理](/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies) 才能可靠工作。
{% endimportant %}
