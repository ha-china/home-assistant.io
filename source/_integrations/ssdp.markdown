---
description: 使用 SSDP 协议发现网络上的集成。
ha_release: 0.94
ha_domain: ssdp
---

**简单服务发现协议（SSDP）**（UPnP 的一部分）{% term integration %} 将扫描网络以查找受支持的设备和服务。发现的集成将显示在配置面板中集成页面的“已发现”部分。

集成可以通过在其 `manifest.json` 中添加 [SSDP 部分](https://contributors.home-assistant.io/core/integrations/manifest/#ssdp) 来选择被自动发现。

## 配置

此集成默认已启用，除非您已从配置中禁用或移除了 [`default_config:`](/home-assistant/integrations/default_config/) 行。如果是这种情况，以下示例展示了如何手动启用此集成：

```yaml
# Example configuration.yaml entry
ssdp:
```

## 故障排除

### SSDP/UPnP 浏览器

**SSDP/UPnP 浏览器**显示 Home Assistant 使用 SSDP（简单服务发现协议）发现的设备，SSDP 是 UPnP（通用即插即用）标准的核心部分。智能电视、媒体服务器和打印机等设备通常使用 SSDP 在网络上宣告自己。Home Assistant 会监听这些广播以自动检测兼容的设备。

要打开 SSDP/UPnP 浏览器，请前往：
{% my config_ssdp title="**Settings** > **System** > **Network** > **SSDP Browser**" %}

## 已发现的集成

以下集成可由 SSDP 集成自动发现：

 - [Arcam FMJ 接收器](/home-assistant/integrations/arcam_fmj/)
 - [AVM FRITZ!Box Tools](/home-assistant/integrations/fritz/)
 - [AVM FRITZ!SmartHome](/home-assistant/integrations/fritzbox/)
 - [Axis](/home-assistant/integrations/axis/)
 - [Belkin WeMo](/home-assistant/integrations/wemo/)
 - [Control4](/home-assistant/integrations/control4/)
 - [deCONZ](/home-assistant/integrations/deconz/)
 - [Denon AVR 网络接收器](/home-assistant/integrations/denonavr/)
 - [Denon HEOS](/home-assistant/integrations/heos/)
 - [DirecTV](/home-assistant/integrations/directv/)
 - [DLNA 数字媒体渲染器](/home-assistant/integrations/dlna_dmr/)
 - [DLNA 数字媒体服务器](/home-assistant/integrations/dlna_dms/)
 - [Frontier Silicon](/home-assistant/integrations/frontier_silicon/)
 - [Huawei LTE](/home-assistant/integrations/huawei_lte/)
 - [Hyperion](/home-assistant/integrations/hyperion/)
 - [Imeon 逆变器](/home-assistant/integrations/imeon_inverter/)
 - [Kaleidescape](/home-assistant/integrations/kaleidescape/)
 - [Keenetic NDMS2 路由器](/home-assistant/integrations/keenetic_ndms2/)
 - [LaMetric](/home-assistant/integrations/lametric/)
 - [LG webOS 电视](/home-assistant/integrations/webostv/)
 - [Linn / OpenHome](/home-assistant/integrations/openhome/)
 - [Logitech Harmony Hub](/home-assistant/integrations/harmony/)
 - [MusicCast](/home-assistant/integrations/yamaha_musiccast/)
 - [Nanoleaf](/home-assistant/integrations/nanoleaf/)
 - [NETGEAR](/home-assistant/integrations/netgear/)
 - [OctoPrint](/home-assistant/integrations/octoprint/)
 - [Onkyo](/home-assistant/integrations/onkyo/)
 - [Roku](/home-assistant/integrations/roku/)
 - [Samsung Smart TV](/home-assistant/integrations/samsungtv/)
 - [Samsung SyncThru 打印机](/home-assistant/integrations/syncthru/)
 - [Sonos](/home-assistant/integrations/sonos/)
 - [Sony Bravia 电视](/home-assistant/integrations/braviatv/)
 - [Sony Songpal](/home-assistant/integrations/songpal/)
 - [Synology DSM](/home-assistant/integrations/synology_dsm/)
 - [UniFi Network](/home-assistant/integrations/unifi/)
 - [UniFi Protect](/home-assistant/integrations/unifiprotect/)
 - [Universal Devices ISY/IoX](/home-assistant/integrations/isy994/)
 - [UPnP/IGD](/home-assistant/integrations/upnp/)
 - [WiLight](/home-assistant/integrations/wilight/)
