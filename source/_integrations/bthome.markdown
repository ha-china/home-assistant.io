---
description: 有关如何将 BTHome BLE 设备集成到 Home Assistant 的说明。
ha_release: 2022.9
ha_domain: bthome
---

将 [BTHome](https://bthome.io/) BLE 设备集成到 Home Assistant 中。

{% include integrations/config_flow.md %}

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，BTHome BLE 集成将自动发现设备。

BTHome 是一种节能且灵活的 BLE 格式，用于通过蓝牙广播数据，并允许您创建自己的 DIY BLE 传感器。有关 BTHome BLE 格式以及使用该格式的项目的更多信息，请访问 [BTHome 网站](https://bthome.io/)。

## Bindkey

当您的 BTHome 传感器使用加密时，系统会提示您输入 32 位十六进制字符（16 字节）的加密密钥。该密钥称为 bindkey。有关 bindkey 的更多信息，请参阅[规范说明](https://bthome.io/encryption)。
