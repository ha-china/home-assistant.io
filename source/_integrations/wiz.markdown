---
description: 在 Home Assistant 中设置 WiZ 的说明。
ha_release: '2022.3'
ha_domain: wiz
---

**WiZ** {% term integration %} 集成允许您控制 WiZ 灯具和智能插座。
这些设备通过您的 Wi-Fi 网络进行设置，无需任何额外的网桥或网关。

这些设备至少以以下品牌销售：

- [4Lite](https://4liteuk.com/)
- AEG
- [Altair](https://altairlighting.com/default.dmx)
- [Ansell](https://ansell-lighting.com/)
- [Atom Lighting](https://atomlighting.com.au/)
- [ATX LED](https://atxledinc.com/)
- [Brilliant](https://www.brilliantlightsource.com/)
- [Designers Fountain](https://designersfountain.com/)
- [Evoluziona](https://tecnolite.mx/)
- [Fischer & Honsel](https://fischer-honsel.com/)
- [Gauss](https://gauss.ru/smartlight/products/)
- iDual
- [KSR](https://www.ksrlighting.com/)
- [Laurie Lumiere](https://www.laurielumiere.com/)
- [Lednify](https://lednify.com/)
- [Leyton](https://www.leyton-lighting.co.uk/)
- [Liteline](https://www.liteline.com/page/oncloud)
- [Lutec](https://www.lutec.com/segments/connected)
- [Philips Smart LED lights with WiZ Connected](https://www.usa.lighting.philips.com/consumer/smart-wifi-led)
- [Spex](https://spexlighting.com/pages/smart-lights)
- [SLV](https://www.slv.com/)
- [Trenz](https://trenzlighting.com/pages/smart-lights)
- [Trio](https://wiz.trio-lighting.com/)
- [Wofi](https://wofi-wiz.com/)

该 {% term integration %} 集成可以报告已与设备关联的占用传感器的状态。

{% include integrations/config_flow.md %}

## 将 WiZ 设备连接到您的网络

要将 WiZ 设备连接到您的 Wi-Fi 网络，请按照 [WiZ 应用](https://www.wizconnected.com/en-us/explore-wiz/app)（支持 iOS 和 Android）中的说明操作。
如果您还有其他问题，请查看 [WiZ 支持页面](https://www.wizconnected.com/en-us/support/faq)。

### 启用本地连接

该 {% term integration %} 集成需要与 WiZ 设备进行本地通信。本地通信默认开启，但您可以在 WiZ 应用中将其打开或关闭。

要开启本地通信：

1. 在手机上打开 WiZ 应用。
2. 打开右上角的设置菜单。
3. 选择 **Security**（安全）。
4. 开启 **Allow local**（允许本地）和 **Allow all controls**（允许所有控制）。

在较旧版本的 WiZ 应用中，设置菜单位于左上角，该开关名为 **Allow local communication**（允许本地通信）。

### 占用传感器

只有在检测到移动事件后，才会添加占用传感器。如果房间有人时传感器至少开启一台设备，且房间无人时至少关闭一台设备，Home Assistant 就能检测到这些传感器。未与设备关联的传感器无法被检测到。

当设备与占用传感器关联后，默认情况下，在手动控制后该传感器将被禁用 30 分钟。

与最近一次被手动控制的占用传感器关联的设备，在启动时会显示未知状态。下次灯具由传感器控制时，状态将变为已知。

### 功耗监测传感器

以下硬件模块的设备提供功耗监测传感器：

- ESP25_SOCKET_01
- ESP20_SHDW_31R
- ESP20_SHRGB_31R
- ESP20_SHTW_31R

### 效果速度

效果的速度可以通过 `number` {% term entity %} 实体进行控制。只有在设置了允许调节速度的效果后，该 {% term entity %} 实体才可用。
