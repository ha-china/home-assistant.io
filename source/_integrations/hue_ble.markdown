---
description: 在 Home Assistant 中设置 Philips Hue 蓝牙灯的说明。
ha_release: 2025.12
ha_domain: hue_ble
---

**Hue BLE** {% term integration %} 集成允许您通过 Home Assistant 控制 Philips Hue 蓝牙灯。

## 前提条件

在尝试将灯连接到 Home Assistant 之前，您必须将灯置于配对模式，有两种方法可以实现。

### Alexa/Google 配对模式

Hue 应用可以使用配对到语音助手功能将灯置于配对模式。这样您可以继续使用 Hue 应用以及 Home Assistant 控制灯。

1. 在 Philips Hue 应用（[Android](https://play.google.com/store/apps/details?id=com.philips.lighting.hue2)、[iOS](https://apps.apple.com/us/app/philips-hue/id1055281310)）中，前往 **Settings** > **Voice Assistants** > **Amazon Alexa** 或 **Google Home** > **Make Discoverable**。
2. 灯进入配对模式后，您可以将其连接到 Home Assistant。
3. 要查看发现的灯，请在 Home Assistant 中前往 {% my integrations title="**Settings** > **Devices & services**" %}。它们会显示在 **Discovered** 部分。

### 恢复出厂设置

[恢复出厂设置](https://www.philips-hue.com/en-us/support/article/how-to-factory-reset-philips-hue-lights/000004) Hue 灯会自动将其置于配对模式。Home Assistant 可以直接连接它，无需使用 Hue 应用。

{% include integrations/config_flow.md %}

## 支持的型号

此 {% term integration %} 集成经测试可与以下型号配合使用：

| 型号 | 产品名称                                     |
|--------------|--------------------------------------------------|
| LCA004       | Hue White and Color 800                          |
| LCA006       | Hue White and Color 1100                         |
| LCA011       | Hue White and Color ambiance 1100                |
| LCL009       | Hue Solo Lightstrip                              |
| LCX029       | Hue Festavia globe bulb string lights            |
| LWA021       | Hue Filament Bulb White                          |
| LWA031       | Hue White 1600                                   |
| LTO002       | Hue White ambiance filament globe bulb           |
| LOM007       | Hue Smart Plug EU                                |
| 未知      | Hue White and Color Ambiance Infuse ceiling lamp |
| 未知      | Hue White and Color Ambiance Go portable accent light  |

**Philips Hue BLE** 集成的设计也支持其他型号。如果您有其他型号并且可以正常工作，请告诉我们。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}


## 已知限制

如果您对 Hue 灯[恢复出厂设置](https://www.philips-hue.com/en-us/support/article/how-to-factory-reset-philips-hue-lights/000004)，即使它之前已连接到 Home Assistant 或被忽略，它也会被发现为新设备。这是因为 Hue 灯的蓝牙地址是随机生成的，恢复出厂设置后会改变。

通过 Zigbee 连接的 Hue 灯仍然可以被此集成发现和控制，即使它们已连接到其他 Zigbee 网络或绑定到 Zigbee 开关。这意味着您可以同时使用 Zigbee 和蓝牙。具体做法是先将灯与 Zigbee 网关或开关配对，然后使用 Hue 应用通过灯侧面的二维码通过蓝牙连接到灯，再按照上述 Alexa/Google 配对步骤操作。

此集成需要活动的蓝牙连接来控制灯，并非所有蓝牙适配器都能提供。有关哪些适配器可以提供活动连接的更多信息，请参阅[蓝牙文档](/home-assistant/integrations/bluetooth/)。

如果与灯的连接在较长时间内丢失，集成将不会重新尝试连接该灯，必须重启或重新加载集成才能使灯再次可用。

如果您有多个蓝牙适配器/代理，只有设置期间用于与灯配对的适配器/代理才能控制该灯。如果此适配器/代理不可用，您将无法使用其他适配器/代理来控制该灯，除非重新设置。Home Assistant 会自动使用信号最强的适配器/代理，如果由于某种原因这不是设置灯时所用的适配器/代理，它将无法连接。可以通过让其他代理不可用并重新设置灯，直到所有所需的代理都与灯配对，从而将灯与多个代理配对来解决此问题，这需要使用 Alexa/Google 配对模式设置。
