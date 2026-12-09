---
description: 关于如何将 Xiaomi BLE 设备集成到 Home Assistant 的说明。
ha_release: 2022.8
ha_domain: xiaomi_ble
---

本集成支持使用 Xiaomi Mijia BLE MiBeacon 协议的设备，以及 MiScales 和 MiFora 植物传感器中实现的 BLE 协议。此集成不支持 Xiaomi BLE Mesh 设备。该集成会监听设备自身发出的蓝牙广播，因此无需唤醒设备进行轮询即可跟踪最新的传感器数值或事件（HHCCJCY01 除外，见下方说明）。这种方式可以延长电池寿命。

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，本集成会自动发现设备。实体会在首次接收到数值后添加。这意味着如果相应数值的广播间隔较长（例如电池电量），实体可能会稍后才出现。

{% include integrations/config_flow.md %}

## 加密

某些设备使用 AES 加密来保护其广播的传感器数值。

- MiBeacon v2/v3 使用非认证 AES，密钥为 24 个十六进制字符（12 字节）
- MiBeacon v4/v5 使用认证 AES，密钥为 32 个十六进制字符（16 字节）

此密钥称为 bindkey 或 beaconkey。

有以下几种方法可以获取设备的 bindkey：

- 对于 v4 和 v5 设备，您可以提供设备所绑定账户的 Xiaomi Cloud 登录凭据。Home Assistant 将从您的账户中导入相应的绑定密钥。
- 使用 [token extractor](https://github.com/PiotrMachowski/Xiaomi-cloud-tokens-extractor) 工具从 Xiaomi Cloud 中提取密钥。
- 自行设置。pvvx 的 [Telink Flasher](https://pvvx.github.io/ATC_MiThermometer/TelinkMiFlasher.html) 可以为其支持的设备（LYWSD03MMC、MJWSD05MMC、MHO-C401、CGG1 和 CGDK2）生成新的 bindkey。这款在线刷机工具还允许您上传替代固件，相比原厂固件有一些改进，例如更快的传感器更新。请注意，新的绑定密钥可以与 Home Assistant 配合使用，但一旦设备被 TeLink flasher 应用激活，Mi Home 应用就无法再识别该传感器。要再次在 Xiaomi Mi Home 应用中使用该传感器，需要在 Mi Home 应用中删除并重新添加该设备。
- atc1441 的另一款 [Telink Flasher](https://atc1441.github.io/Temp_universal_mi_activate.html) 也可以生成新的绑定密钥，并且相比 pvvx 的 Telink Flasher 支持更多的 Xiaomi 设备。
- Yeelight Remote（YLYK01YL）和调光器（YLKG07YL 和 YLKG08YL）可以使用 V2/V3 MiBeacon 加密，不过较新的设备似乎出厂时使用的是 V4/V5 加密。对于 V2/V3 MiBeacon 加密，无法通过上述方法确定 bindkey。有关如何获取这些设备 bindkey 的说明，请参阅 [BLE monitor FAQ](https://custom-components.github.io/ble_monitor/faq#how-to-get-the-mibeacon-v2v3-encryption-key)。

## 设备

### 植物传感器：Flower Care / MiFlora（HHCCJCY01）

HHCCJCY01，也称为 MiFlora 或 "Flower Care"，应能被自动发现。但是，如果固件版本过旧，它将不会发送正确的 BLE 广播，需要通过应用进行更新。已确认可正常工作的最低固件版本为 3.2.1（较低的 3.x 版本可能也可以）。

Flower Care 固件更新步骤：

- 安装 HHCC 官方的 "Flower Care" 应用：
  - [Google Play](https://play.google.com/store/apps/details?id=com.huahuacaocao.flowercare)（需要位置和存储权限）
  - [Apple App Store](https://apps.apple.com/app/id1095274672)
- 将装有该应用的设备放置在距离植物传感器 10 厘米以内
- 在应用的设备标签页中点击右上角的 "+" 按钮
- 将植物传感器添加到应用中，并选择任意一种植物
- 等待传感器同步完成，应会出现一个询问固件更新的对话框（这可能需要几分钟）
- 可以通过选择植物 -> 三点菜单 -> 硬件设置 -> 硬件更新来查看已安装和最新的固件版本
- 本集成正常工作不再需要 Flower Care 账户和应用

另请注意，植物传感器的电池电量只能通过连接设备（读取特征值）来获取，而其他传感器数据则是被动广播的。为防止电池耗尽，每天仅建立一次连接。连接设备还要求设备具有良好的信号强度。
