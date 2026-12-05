---
description: 使用 SSDP 协议发现网络上的集成。
ha_release: 0.94
ha_domain: ssdp
---

**简单服务发现协议（SSDP）**（UPnP 的一部分）{% term integration %} 将扫描网络以查找受支持的设备和服务。发现的集成将显示在配置面板中集成页面的“已发现”部分。

集成可以通过在其 `manifest.json` 中添加 [SSDP 部分](https://contributors.home-assistant.io/core/integrations/manifest/#ssdp) 来选择被自动发现。

## 配置

此集成默认已启用，除非您已从配置中禁用或移除了 [`default_config:`](/integrations/default_config/) 行。如果是这种情况，以下示例展示了如何手动启用此集成：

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

 - [Arcam FMJ 接收器](/integrations/arcam_fmj/)
 - [AVM FRITZ!Box Tools](/integrations/fritz/)
 - [AVM FRITZ!SmartHome](/integrations/fritzbox/)
 - [Axis](/integrations/axis/)
 - [Belkin WeMo](/integrations/wemo/)
 - [Control4](/integrations/control4/)
 - [deCONZ](/integrations/deconz/)
 - [Denon AVR 网络接收器](/integrations/denonavr/)
 - [Denon HEOS](/integrations/heos/)
 - [DirecTV](/integrations/directv/)
 - [DLNA 数字媒体渲染器](/integrations/dlna_dmr/)
 - [DLNA 数字媒体服务器](/integrations/dlna_dms/)
 - [Frontier Silicon](/integrations/frontier_silicon/)
 - [Huawei LTE](/integrations/huawei_lte/)
 - [Hyperion](/integrations/hyperion/)
 - [Imeon 逆变器](/integrations/imeon_inverter/)
 - [Kaleidescape](/integrations/kaleidescape/)
 - [Keenetic NDMS2 路由器](/integrations/keenetic_ndms2/)
 - [LaMetric](/integrations/lametric/)
 - [LG webOS 电视](/integrations/webostv/)
 - [Linn / OpenHome](/integrations/openhome/)
 - [Logitech Harmony Hub](/integrations/harmony/)
 - [MusicCast](/integrations/yamaha_musiccast/)
 - [Nanoleaf](/integrations/nanoleaf/)
 - [NETGEAR](/integrations/netgear/)
 - [OctoPrint](/integrations/octoprint/)
 - [Onkyo](/integrations/onkyo/)
 - [Roku](/integrations/roku/)
 - [Samsung Smart TV](/integrations/samsungtv/)
 - [Samsung SyncThru 打印机](/integrations/syncthru/)
 - [Sonos](/integrations/sonos/)
 - [Sony Bravia 电视](/integrations/braviatv/)
 - [Sony Songpal](/integrations/songpal/)
 - [Synology DSM](/integrations/synology_dsm/)
 - [UniFi Network](/integrations/unifi/)
 - [UniFi Protect](/integrations/unifiprotect/)
 - [Universal Devices ISY/IoX](/integrations/isy994/)
 - [UPnP/IGD](/integrations/upnp/)
 - [WiLight](/integrations/wilight/)
