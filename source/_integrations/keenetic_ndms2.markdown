---
description: 将 Keenetic NDMS2 路由器集成到 Home Assistant 的说明。
ha_release: 0.54
ha_domain: keenetic_ndms2
---

此{% term integration %}通过检查连接到运行 NDMS 固件（版本 2.05 及以上）的 [Keenetic](https://keenetic.net/) 路由器的设备来提供在线检测（presence detection）。它使用 telnet 连接，因此请确保您的路由器未禁用 telnet。

## 配置

要将 Keenetic 路由器添加到您的安装中，请在用户界面中前往 **设置** > **设备与服务**，点击带有 `+` 号的按钮，然后从集成列表中选择 **Keenetic NDMS2 Router**。
