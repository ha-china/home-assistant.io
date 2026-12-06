---
description: 通过 Z-Wave.Me Z-Way 将 Z-Wave 集成到 Home Assistant 的说明。
ha_release: 2022.3
ha_domain: zwave_me
---

**Z-Wave.Me** {% term integration %} 允许您通过 [Z-Wave.Me Z-Way](https://z-wave.me/z-way/) 控制 Z-Wave 网络。它将 Z-Way 内置诊断工具的性能和强大功能与 Home Assistant 的灵活性相结合。该集成（integration）将所有 Z-Way 设备引入 Home Assistant，包括 Z-Wave、Zigbee、EnOcean、基于 HTTP 的设备以及其他设备。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "Z-Way 服务器的 IP 地址和端口。您可以在地址前加上 `wss://` 以使用安全的 WebSocket 连接（例如，在使用 `find.z-wave.me` 远程访问服务或带 TLS 的公网 IP 时）。"
API Token:
  description: "Z-Way 服务器的 API 访问令牌。要获取令牌，请进入 Z-Way 智能家居 UI，选择 **Menu** > **Settings** > **Users** > **Administrator** > **API token**。"
{% endconfiguration_basic %}

通过 [find.z-wave.me](https://find.z-wave.me) 远程访问服务连接时，您需要使用具有全局作用域的令牌。要创建此类令牌，请在 [find.z-wave.me](https://find.z-wave.me) 登录 Z-Way。

在本地网络中连接到 Z-Way 的示例：

- URL: `192.168.1.39:8083`
- API Token: `/112f7a4a-0051-cc2b-3b61-1898181b9950`

通过 `find.z-wave.me` 远程访问服务连接到 Z-Way 的示例：

- URL: `wss://find.z-wave.me`
- API Token: `0481effe8a5c6f757b455babb678dc0e764feae279/112f7a4a-0051-cc2b-3b61-1898181b9950`

使用静态公网 IP 地址连接到 Z-Way 的示例：

- URL: `wss://87.250.250.242:8083`
- API Token: `/112f7a4a-0051-cc2b-3b61-1898181b9950`


{% warning %}
要仅授予对某些设备的访问权限，请创建一个新用户并从列表中选择所需的设备，然后使用该用户的 API 令牌。不要使用管理员的 API 令牌。
{% endwarning %}


{% tip %}
您可以将 Z-Wave.Me UI 及其增强的 Z-Wave 网络诊断工具与 Home Assistant UI 一起使用。
{% endtip %}

## 硬件要求

Z-Wave.Me Z-Way 需要 Z-Wave.Me 硬件：

- [RaZberry 7](https://z-wave.me/products/razberry/) 和 [RaZberry 7 Pro](https://z-wave.me/products/razberry/)
- [Wiren Board 7](https://z-wave.me/products/wirenboard-7/)
- [Z-Station](https://z-wave.me/products/z-station/)
- [Z-Wave & Zigbee mPCIe](https://z-wave.me/products/mpcie/)
- [RaZberry (old)](https://z-wave.me/products/razberry-old/)
- [UZB1](https://z-wave.me/products/uzb/)
- [Hub1](https://z-wave.me/products/hub/)
- 任何其他基于 Z-Wave.Me 的控制器

## 安装 Z-Way

Z-Wave.Me Z-Way 可在多种平台上运行，包括 Raspberry Pi OS、Linux 和 Windows。请按照 [Z-Way 安装说明](https://z-wave.me/z-way/download-z-way/) 进行设置。

## 迁移到 Z-Way

要从任何其他 Z-Wave 控制器迁移到 Z-Way，请将 Z-Way 作为辅助控制器加入网络（启用安全模式，以便 Z-Way 学习网络密钥）。然后使用 Z-Way 迁移工具使该控制器成为您网络中的主控制器。
