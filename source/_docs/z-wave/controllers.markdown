---
title: "Z-Wave 适配器"
description: "设置 Z-Wave 的详细说明。"
related:
  - docs: /integrations/zwave_js/
    title: Z-Wave 集成
  - docs: /connect/zwa-2/
    title: Home Assistant Connect ZWA-2
---

要在 Home Assistant 中使用 Z-Wave，你需要一个兼容的 Z-Wave 适配器。

## 推荐的 Z-Wave 适配器

[Home Assistant Connect ZWA-2](/home-assistant/connect/zwa-2/) 是一款专为 Home Assistant 开发的 800 系列 Z-Wave 适配器。

## 其他受支持的 Z-Wave 适配器

本节列出了已确认可与 Z-Wave JS 配合使用的设备。

如果你是 Z-Wave 新手，以下几点建议供参考：

- 使用 [800 系列适配器](#800-series-usb-adapters)（固件已更新至 ≥ 7.23.2）。
  - 800 系列适配器最具前瞻性，并提供最佳的射频（RF）性能。
- 选择 USB 连接方式，而不是模块。
  - 在 Docker 中直通模块比直通 USB 连接器更复杂。

### 800 系列 USB 适配器

在将 Z-Wave 800 系列适配器连接到 Home Assistant 之前，请确保适配器使用兼容的固件和 SDK 版本。某些 800 系列 Z-Wave 适配器存在影响网络（mesh）稳定性并可能导致适配器无响应的错误。

请将 800 系列适配器的固件升级到推荐版本。

- 由于目前没有已知完全修复所有问题的固件版本，建议根据以下标准选择固件：
  - 优先选择 SDK 7.23.x 及更新版本
  - SDK 7.22.x 版本可以接受
  - SDK 7.17.2 至 7.19.x 版本可以接受
  - 避免 7.17.2 之前的 SDK 版本
  - 避免 SDK 7.20 至 7.21.3 版本

- **注意**：SDK 版本不必与固件版本一致。
  - 如果你不确定某个固件基于哪个 SDK 版本，请联系设备制造商。

#### 受支持的 800 系列适配器列表

以下 800 系列 USB 适配器在使用上述 SDK 和固件版本时，已被报告可与 Home Assistant 配合使用：

- [Home Assistant Connect ZWA-2](/home-assistant/connect/zwa-2/)（官方推荐适配器）
- HomeSeer SmartStick G8
- Zooz 800 Series Z-Wave Long Range S2 Stick (ZST39 LR)

### 700 系列 USB 适配器


一般来说，不建议使用 700 系列 USB 适配器。

在将 Z-Wave 700 系列适配器连接到 Home Assistant 之前，请确保适配器使用兼容的固件和 SDK 版本。某些 700 系列 Z-Wave 适配器存在影响网络（mesh）稳定性并可能导致适配器无响应的错误。

请将 700 系列适配器的固件升级到推荐版本：

- 由于目前没有已知完全修复所有问题的固件版本，建议根据以下标准选择固件：
  - 优先选择 SDK 7.17.2 至 7.18.x 或 7.21.6 及更新版本
  - SDK 7.19.x 版本可以接受
  - 避免 7.17.2 之前的 SDK 版本
  - 避免 SDK 7.20 至 7.21.5 版本
- **注意**：SDK 版本不必与固件版本一致。
  - 如果你不确定某个固件基于哪个 SDK 版本，请联系设备制造商。
- 要升级固件，请搜索与你的系统相匹配的说明。
  - 对于 Linux，[kpine 的升级说明](https://github.com/kpine/zwave-js-server-docker/wiki/700-series-Controller-Firmware-Updates-(Linux))可能会有帮助。

#### 受支持的 700 系列 USB 适配器列表

以下 700 系列 USB 适配器在使用上述 SDK 和固件版本时，已被报告可与 Home Assistant 配合使用：

- Aeotec Z-Stick 7 USB 适配器（ZWA010）（由于射频性能问题，不建议使用欧盟版本）
- HomeSeer SmartStick+ G3
- HomeSeer Z-NET G3
- Silicon Labs UZB-7 USB 适配器（Silabs SLUSB7000A / SLUSB001A）
- Zooz S2 Stick 700 (ZST10 700)
- Z-Wave.Me Z-Station

### 500 系列 USB 适配器

以下 500 系列 USB 适配器已被报告可与 Home Assistant 配合使用：

- Everspring USB 适配器 - Gen 5
- GoControl HUSBZB-1 适配器
- Sigma Designs UZB 适配器
- Vision USB 适配器 - Gen5
- HomeSeer SmartStick+ G2
- HomeSeer Z-NET G2

### Raspberry Pi HAT 适配器

- Aeotec Z-Pi 7 Raspberry Pi HAT/扩展板（ZWA025，700 系列）
- Z-Wave.Me RaZberry 7（ZME_RAZBERRY7，700 系列）
- Z-Wave.Me RaZberry 7 Pro（ZMEERAZBERRY7_PRO 或 ZMEURAZBERRY7_PRO，700 系列）
- Z-Wave.Me Razberry 2（500 系列）
- Z-Wave.Me Razberry 1（300 系列）
