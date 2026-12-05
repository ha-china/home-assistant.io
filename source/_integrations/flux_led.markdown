---
description: 在 Home Assistant 中设置 Magic Home 的说明。
ha_release: 0.25
ha_domain: flux_led
---

**Magic Home** {% term integration %} 集成支持多种使用相同协议的开关、灯泡和控制器品牌。如果您可以使用 Magic Home 应用或 Surp Life 应用控制您的灯泡或控制器（例如 WiFi LED CONTROLLER），那么它很有可能与此集成兼容。

此集成为您的 LED 灯/灯带提供本地控制，可以配置为自动扫描网络中的控制器，也可以通过 IP 地址手动配置单个灯具。

灯泡示例：

- [MagicLight Smart Bulbs](https://www.magiclightbulbs.com/lightbulbs) 或 [Amazon](https://www.amazon.com/gp/product/B081YJHHB1/)
- [RGBCW Downlights](https://www.amazon.com/gp/product/B093Q83G7S/)
- [RGBCW Floodlights](https://www.amazon.com/dp/product/B08CDS3N6H)

带灯带的控制器示例：

- [MagicLight Strip Lights](https://www.magiclightbulbs.com/strip-lights) 或 [Amazon](https://www.amazon.com/gp/product/B08LPSS4J3/)

控制器示例：

- [单色](https://www.amazon.com/gp/product/B07J5B3R5L/)
- [RGB](https://www.amazon.com/gp/product/B07C1LN7FZ/)
- [RGBW](https://www.amazon.com/gp/product/B07J9QCQNN/)
- [RGBCW](https://www.amazon.co.uk/gp/product/B09BMC4JNJ/)
- [RGB/W/CW](https://www.amazon.com/gp/product/B01DY56N8U/)

可寻址控制器示例：

- [Addressable v3](https://www.amazon.com/gp/product/B09BMBSCRF/)

带灯带的可寻址控制器示例：
- [Addressable v1](https://www.amazon.com/gp/product/B07RLF7C86/)
- [Addressable v2](https://www.amazon.com/gp/product/B07B7CQ2ZB/)

插座示例：
- [MagicLight Smart Plugs](https://www.magiclightbulbs.com/smart-plugs) 或 [Amazon](https://www.amazon.com/gp/product/B07XNBVVXV/)

这些设备至少曾以下品牌销售：

- Aislan
- [Allkeys](http://allkeystech.com/)
- Apobob
- [Arilux](https://www.ariluxworldwide.com/)
- Aubric
- BERENNIS
- BHGY
- [Brizled](https://www.brizled.com/)
- Bunpeon
- [Chichin](https://chichinlighting.com/)
- Comoyda
- dalattin
- [DALS RGBW / Armacost Lighting / MyLED](https://www.armacostlighting.com/)
- DARKPROOF
- [Daybetter](https://www.daybetter.com/)
- deerdance
- DIAMOND
- [Diode Dynamics](https://www.diodedynamics.com/)
- [Flux LED](https://www.fluxsmartlighting.com/)
- [FVTLED](https://fvtled.com/)
- GEV LIG
- GEYUEYA Home
- GIDEALED
- [GIDERWEL](https://giderwel.com/)
- GMK
- Goldwin
- Hakkatronics
- [HaoDeng](http://www.zengge.com/appkzd)
- [Heissner](https://www.heissner.de/)
- HDDFL
- [illume RGBW](https://dals.com/illume/)
- [Illumination FX](https://www.illumination-fx.com/)
- INDARUN
- iNextStation
- [Koopower](https://www.koopower.com/)
- Lallumer
- LEDENET
- [LiteWRX](https://litewrx.com/)
- Lytworx
- Magic Ambient
- [Magic Home](http://www.zengge.com/appkzd)
- [Magic Hue](http://www.magichue.com/)
- [Magic Light](https://www.magiclightbulbs.com/)
- Miheal
- Mowelai
- Nexlux
- OBSESS
- Offdarks
- PH LED
- PHOPOLLO
- [Pin Stadium Pinball Lights](https://pinstadium.com/)
- POV Lamp
- [PROTEAM Europe Pool Lights](https://proteam-me.com/)
- [Rimikon](https://www.rimikon.com/)
- SMFX
- [Sumaote](https://fvtled.com/)
- [Superhome](https://superhome.com.cy/)
- [SurpLife](http://www.zengge.com/newbrand)
- [SuperlightingLED](https://www.superlightingled.com/)
- Svipear
- Tommox
- Vanance
- Yetaida
- YHW
- [Zengge](http://www.zengge.com/sy)
- Zombber

{% include integrations/config_flow.md %}

添加设备后，可以使用下面列出的不同效果进行配置。这些设置可以通过导航到 设置 -> 集成 中的集成设置，并选择灯泡或控制器的 "Magic Home" 配置来访问。

**自定义效果（Custom Effect）**\
可以输入一组 RGB 颜色来创建效果。可以使用下方的滑块调整效果速度。

**自定义效果类型（Custom Effect Type）**\
这决定了每种颜色之间的过渡方式。

### 支持的型号

以下型号已经过测试。

| 型号 | 描述 | 麦克风 | 备注 |
| ----- | --------------------------- | ---------- | ------------------------------- |
| 0x01  | 旧版 RGB 控制器 | 否 | 原始协议 |
| 0x03  | 旧版 CCT 控制器 | 否 | 原始协议 |
| 0x04  | UFO 控制器 RGBW | 否 | |
| 0x06  | 控制器 RGBW | 否 | |
| 0x07  | 控制器 RGBCW | 否 | |
| 0x08  | 带 MIC 的 RGB 控制器 | 是 | |
| 0x09  | CCT 吸顶灯 | 否 | |
| 0x0E  | RGBCW 落地灯 | 否 | |
| 0x10  | 圣诞灯 | 否 | |
| 0x16  | CCT 磁吸灯 | 否 | |
| 0x17  | 可调光磁吸灯 | 否 | |
| 0x1A  | 圣诞灯 | 否 | |
| 0x1C  | CCT 台灯 | 否 | |
| 0x1E  | RGBCW 吸顶灯 | 否 | |
| 0x21  | 可调光灯泡 | 否 | |
| 0x25  | 控制器 RGB/WW/CW | 否 | 支持 RGB、RGBW、RGBWW、CW、DIM |
| 0x33  | 控制器 RGB | 否 | |
| 0x35  | RGBCW 灯泡 | 否 | |
| 0x41  | 可调光控制器 | 否 | |
| 0x44  | RGBW 灯泡 | 否 | |
| 0x52  | CCT 灯泡 | 否 | |
| 0x54  | RGBW 筒灯 | 否 | |
| 0x62  | CCT 控制器 | 否 | |
| 0x93  | 单通道开关 | 否 | |
| 0x97  | 插座 | 否 | |
| 0xA1  | Addressable v1 | 否 | 支持 UCS1903、SM16703、WS2811、WS2812B、SK6812、INK1003、WS2801、LB1914 |
| 0xA2  | Addressable v2 | 是 | 支持 UCS1903、SM16703、WS2811、WS2811B、SK6812、INK1003、WS2801、WS2815、APA102、TM1914、UCS2904B |
| 0xA3  | Addressable v3 | 是 | 支持 WS2812B、SM16703、SM16704、WS2811、UCS1903、SK6812、SK6812RGBW (WS2814)、INK1003、UCS2904B |
| 0xA4  | Addressable v4 | 否 | 支持 WS2812B、SM16703、SM16704、WS2811、UCS1903、SK6812、SK6812RGBW (WS2814)、INK1003、UCS2904B |
| 0xA6  | Addressable v6 | 是 | 支持 WS2812B、SM16703、SM16704、WS2811、UCS1903、SK6812、SK6812RGBW (WS2814)、INK1003、UCS2904B |
| 0xA7  | Addressable v7 | 是 | 支持 WS2812B、SM16703、SM16704、WS2811、UCS1903、SK6812、SK6812RGBW (WS2814)、INK1003、UCS2904B |
| 0xE1  | CCT 吸顶灯 | 否 | |
| 0xE2  | 吸顶灯辅助 | 否 | 不支持辅助开关 |

### 未测试的型号

以下型号未经测试，但可能可以使用。

| 型号 | 描述 | 麦克风 | 备注 |
| ----- | --------------------------- | ---------- | ------------------------------- |
| 0x02  | 旧版可调光控制器 | 否 | 原始协议，已停产 |

### 不支持的型号

以下型号已确认不受支持。

| 型号 | 描述 | 麦克风 | 备注 |
| ----- | --------------------------- | ---------- | ------------------------------- |
| 0x18  | 植物生长灯 | 否 | |
| 0x19  | 带 2 个 USB 的插座 | 否 | |
| 0x1B  | 香薰灯 | 否 | |
| 0x1D  | 补光灯 | 否 | |
| 0x94  | 单通道带功率开关 | 否 | |
| 0x95  | 双通道开关 | 否 | |
| 0x96  | 四通道开关 | 否 | |
| 0xD1  | 数显时间灯 | 否 | |

### 故障排除

如果灯带控制器设备无法保持 WiFi 连接，或在调整颜色和效果时掉线，升级到更大电流的电源通常可以解决稳定性问题。

### 效果

Magic Home 灯光提供了其他灯光软件包中不包含的多种效果。这些效果可以在前端中选择，也可以通过 `light.turn_on` 命令的 effect 字段发送。

| 效果名称 | 描述 |
|--------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------|
| `colorloop` | 平滑地在彩虹色之间过渡。 |
| `colorjump` | 在七种不同的彩虹颜色之间跳变。 |
| `colorstrobe` | 循环频闪每种彩虹颜色。 |
| `red_fade`, `green_fade`, `blue_fade`, `yellow_fade`, `cyan_fade`, `purple_fade`, `white_fade` | 在效果名称所示颜色与黑色之间渐变。 |
| `rg_cross_fade` | 在红色和绿色之间渐变。 |
| `rb_cross_fade` | 在红色和蓝色之间渐变。 |
| `gb_cross_fade` | 在绿色和蓝色之间渐变。 |
| `red_strobe`, `green_strobe`, `blue_strobe`, `yellow_strobe`, `cyan_strobe`, `purple_strobe`, `white_strobe` | 频闪效果名称所示的颜色。 |
| `random` | 通过为 R、G、B 选择随机值来随机选择一种颜色。 |


{% include integrations/actions.md %}
