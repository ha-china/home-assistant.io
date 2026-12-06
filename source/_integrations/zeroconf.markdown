---
description: 通过 Zeroconf 协议暴露 Home Assistant。
ha_release: 0.18
ha_domain: zeroconf
---

**零配置网络（Zero-configuration networking，zeroconf）**{% term integration %} 集成会扫描网络以查找受支持的设备和服务。发现的集成将显示在配置面板的集成页面中的“已发现”部分。它还会使 Home Assistant 可被网络中的其他服务发现。Zeroconf 有时也被称为 Bonjour、Rendezvous 和 Avahi。

集成可以通过在其 `manifest.json` 中添加 [Zeroconf 部分](https://contributors.home-assistant.io/core/integrations/manifest/#zeroconf) 或 [HomeKit 部分](https://contributors.home-assistant.io/core/integrations/manifest/#homekit) 来选择被自动发现。

## 配置

此集成默认已启用，除非您已从配置中禁用或移除了 [`default_config:`](/integrations/default_config/) 行。如果是这种情况，并且您希望 Home Assistant 使用 zeroconf 和 HomeKit 扫描集成，以下示例展示了如何手动启用此集成：

```yaml
# Example configuration.yaml entry
zeroconf:
```

## 网络接口与自动检测

Zeroconf 基于 [Network](/integrations/network/) 集成来选择要在哪些接口上进行广播。

如果所选接口之一具有通过 Network 集成启用的 IPv6 地址，则将自动启用 IPv6。

## 故障排除

### Zeroconf 浏览器

**Zeroconf 浏览器**显示 Home Assistant 使用 Zeroconf（也称为 mDNS 或 Bonjour）发现的设备。此方法允许设备在本地网络上通告其服务，而无需中央目录。Home Assistant 使用 Zeroconf 主动搜索特定服务，任何匹配的设备都将显示在此浏览器中。

要打开 Zeroconf 浏览器，请前往：
{% my config_zeroconf title="**Settings** > **System** > **Network** > **Zeroconf Browser**" %}

### 依赖 Zeroconf 流量的集成无响应

某些集成依赖 Zeroconf 流量才能工作，例如 [HomeKit](/integrations/homekit/) 集成。
如果主机设备配置不正确，这些集成将不会响应来自其他设备的流量。

#### 使用 macvtap 适配器的 Libvirt 虚拟机

默认情况下，libvirt 创建的 macvtap 适配器不允许客户机接收 Zeroconf 或多播流量。

通过在适配器的 XML 中添加 `trustGuestRxFilters="yes"` 设置，将虚拟机配置为接受此流量。例如：

```xml
<interface type="direct" trustGuestRxFilters="yes">
  <mac address="xx:xx:xx:xx:xx:xx"/>
  <source dev="eno1" mode="bridge"/>
  <model type="virtio"/>
  <link state="up"/>
  <address type="pci" domain="0x0000" bus="0x01" slot="0x00" function="0x0"/>
</interface>
```

这仅适用于 `virtio` 网络适配器类型，并且出于安全原因默认处于禁用状态。更多详情请参阅 [libvirt 文档](https://libvirt.org/formatdomain.html#elementsNICS)。

## 已发现的集成

以下集成会被 `zeroconf` 集成自动发现：

 - [1-Wire](/integrations/onewire/)
 - [AirGradient](/integrations/airgradient/)
 - [Altruist](/integrations/altruist/)
 - [Android TV Remote](/integrations/androidtv_remote/)
 - [Apple TV](/integrations/apple_tv/)
 - [Awair](/integrations/awair/)
 - [Axis](/integrations/axis/)
 - [Bang & Olufsen](/integrations/bang_olufsen/)
 - [Big Ass Fans](/integrations/baf/)
 - [BleBox 设备](/integrations/blebox/)
 - [Bluesound](/integrations/bluesound/)
 - [Bond](/integrations/bond/)
 - [Bosch SHC](/integrations/bosch_shc/)
 - [Bose SoundTouch](/integrations/soundtouch/)
 - [Brother 打印机](/integrations/brother/)
 - [BSB-Lan](/integrations/bsblan/)
 - [Cambridge Audio](/integrations/cambridge_audio/)
 - [大金空调](/integrations/daikin/)
 - [Deako](/integrations/deako/)
 - [Denon HEOS](/integrations/heos/)
 - [Devialet](/integrations/devialet/)
 - [devolo Home Control](/integrations/devolo_home_control/)
 - [devolo Home Network](/integrations/devolo_home_network/)
 - [DoorBird](/integrations/doorbird/)
 - [Droplet](/integrations/droplet/)
 - [ecobee](/integrations/ecobee/)
 - [EHEIM Digital](/integrations/eheimdigital/)
 - [Elexa Guardian](/integrations/guardian/)
 - [Elgato Light](/integrations/elgato/)
 - [Elmax](/integrations/elmax/)
 - [Enphase Envoy](/integrations/enphase_envoy/)
 - [ESPHome](/integrations/esphome/)
 - [Freebox](/integrations/freebox/)
 - [Google Cast](/integrations/cast/)
 - [Home Connect](/integrations/home_connect/)
 - [HomeKit Bridge](/integrations/homekit/)
 - [HomeKit 设备](/integrations/homekit_controller/)
 - [HomeWizard Energy](/integrations/homewizard/)
 - [Hunter Douglas PowerView](/integrations/hunterdouglas_powerview/)
 - [互联网打印协议（IPP）](/integrations/ipp/)
 - [IOmeter](/integrations/iometer/)
 - [iRobot Roomba 和 Braava](/integrations/roomba/)
 - [Kodi](/integrations/kodi/)
 - [Lektrico 充电桩](/integrations/lektrico/)
 - [LinkPlay](/integrations/linkplay/)
 - [LOOKin](/integrations/lookin/)
 - [LOQED Touch 智能锁](/integrations/loqed/)
 - [Lutron Caséta](/integrations/lutron_caseta/)
 - [Matter](/integrations/matter/)
 - [Miele](/integrations/miele/)
 - [Modern Forms](/integrations/modern_forms/)
 - [Music Assistant](/integrations/music_assistant/)
 - [Nanoleaf](/integrations/nanoleaf/)
 - [Nettigo 空气监测仪](/integrations/nam/)
 - [Network UPS Tools (NUT)](/integrations/nut/)
 - [OctoPrint](/integrations/octoprint/)
 - [Overkiz](/integrations/overkiz/)
 - [OwnTone](/integrations/forked_daapd/)
 - [Peblar](/integrations/peblar/)
 - [Philips Hue](/integrations/hue/)
 - [Philips 电视](/integrations/philips_js/)
 - [Plex 媒体服务器](/integrations/plex/)
 - [Plugwise](/integrations/plugwise/)
 - [Powerfox](/integrations/powerfox/)
 - [Pure Energie](/integrations/pure_energie/)
 - [Rabbit Air](/integrations/rabbitair/)
 - [Rachio](/integrations/rachio/)
 - [RainMachine](/integrations/rainmachine/)
 - [ROMY 扫地机器人](/integrations/romy/)
 - [Russound RIO](/integrations/russound_rio/)
 - [三星智能电视](/integrations/samsungtv/)
 - [Shelly](/integrations/shelly/)
 - [Slide Local](/integrations/slide_local/)
 - [Smappee](/integrations/smappee/)
 - [SMLIGHT SLZB](/integrations/smlight/)
 - [Sonos](/integrations/sonos/)
 - [Synology DSM](/integrations/synology_dsm/)
 - [System Bridge](/integrations/system_bridge/)
 - [Tailwind](/integrations/tailwind/)
 - [TechnoVE](/integrations/technove/)
 - [Thread](/integrations/thread/)
 - [Vegetronix VegeHub](/integrations/vegehub/)
 - [VIZIO SmartCast](/integrations/vizio/)
 - [Vogel's MotionMount](/integrations/motionmount/)
 - [Volumio](/integrations/volumio/)
 - [WLED](/integrations/wled/)
 - [Wyoming 协议](/integrations/wyoming/)
 - [小米网关（Aqara）](/integrations/xiaomi_aqara/)
 - [小米 Home](/integrations/xiaomi_miio/)
 - [Yeelight](/integrations/yeelight/)
 - [Zigbee Home Automation](/integrations/zha/)
 - [Z-Wave](/integrations/zwave_js/)
 - [Z-Wave.Me](/integrations/zwave_me/)
