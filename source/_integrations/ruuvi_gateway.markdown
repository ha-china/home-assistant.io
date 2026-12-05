---
description: 支持将 Ruuvi Gateway 设备作为 BLE 远程扫描器使用。
ha_release: '2023.2'
ha_domain: ruuvi_gateway
---

将 [Ruuvi Gateway](https://ruuvi.com/gateway/) 设备集成为通过轮询方式的 BLE 远程扫描器[经由 `/history` 端点][poll]。

## 设置

请确保在 Ruuvi Gateway 设备上[启用 Bearer Token 身份验证][poll]（并记下该令牌）。

您可能还希望扫描_所有_ BLE 信标（而不仅仅是 RuuviTag）；请务必在 Cloud Options 设置页面中选择“Use Ruuvi Cloud or/and a custom server and configure more settings”选项，并在进入“Bluetooth Scanning”页面时，选择“All (including third party beacons)”。

{% include integrations/config_flow.md %}

[poll]: https://docs.ruuvi.com/gw-examples/polling-mode
