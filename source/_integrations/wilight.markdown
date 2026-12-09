---
description: 将 WiLight 设备集成到 Home Assistant 的说明。
ha_release: 0.115
ha_domain: wilight
---

**WiLight** {% term integration %} 用于将 [WiLight](http://www.wilight.com.br) 设备与 Home Assistant 集成。

目前 Home Assistant 支持以下设备类型：

- 窗帘（Cover）（WiLight 型号 C-103）。
- [风扇](#fan)（WiLight 型号 V-104）。
- 灯（Light）（WiLight 型号 I-100、I-102、I-107、I-110 和 I-112）。
- [灌溉](#irrigation)/开关（Switch）（WiLight 型号 R-105）。

{% include integrations/config_flow.md %}

## 风扇

**WiLight** {% term integration %} 允许您在 Home Assistant 中控制您的风扇。

该风扇使用标准的[风扇动作](/home-assistant/integrations/fan/#actions)。您可以设置风速百分比、设置方向、切换风扇状态、关闭或打开风扇。WiLight 风扇有三个风速级别：33%、66% 和 100%。如果您设置了一个中间的百分比，Home Assistant 会使用下一个更高的 WiLight 风速级别。将速度设置为 0% 会关闭风扇。

## 灌溉

**WiLight** {% term integration %} 允许您在 Home Assistant 中控制您的灌溉设备。它通过 Home Assistant 中的开关（switch）呈现。
灌溉有两种开关类型：`watering switch`（浇水开关）和 `pause switch`（暂停开关）。
`watering switch` 可以打开和关闭灌溉阀门，而 `pause switch` 可以禁用/启用 `watering switch` 的动作。
`Triggers`（触发器）会在设定的时间激活（打开）`watering switch`（灌溉阀门）。触发器可以设置为在一周的某一天运行，或仅运行一次（今天）。

{% include integrations/actions.md %}

浇水开关和暂停开关也使用标准的[开关动作](/home-assistant/integrations/switch/#actions)。

触发器规则：
- 由 8 个十进制字符（"0" 到 "9"）组成的字符串。
- 前三个字符（String[0,3]）表示一个 0 到 127 之间的整数，对应以下位域（Bitfield）：1 - 星期日，2 - 星期一，4 - 星期二，8 - 星期三，16 - 星期四，32 - 星期五，64 - 星期六。设置为零时，触发器仅对今天有效。
- String[3,5] 表示触发器的小时，从 0 到 23。
- String[5,7] 表示触发器的分钟，从 0 到 59。
- String[7,8] 表示触发器的启用状态，0 - 禁用，1 - 启用。
