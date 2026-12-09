---
title: "红外"
connectivity: infrared
description: "红外使用不可见光向电视和空调等设备发送指令。它需要无遮挡的视线。"
related:
  - docs: /integrations/infrared/
    title: 红外集成
  - url: https://esphome.io/projects/?type=irrf
    title: ESPHome 红外代理项目
---

红外（IR）是一种不可见光，手持遥控器利用它向电视或空调等设备发送指令。红外只在视线范围内有效：信号无法穿透墙壁或家具。

您可以从 Home Assistant 控制红外控制的设备，例如电视、空调、功放或回音壁，而无需触碰手持遥控器。您也可以将手持遥控器的信号发送到 Home Assistant。Home Assistant 通过[红外遥控适配器](#infrared-remote-adapters)实现这一点。要了解这些集成如何协同工作，请参阅[红外](/home-assistant/integrations/infrared/) {% term integration %}。

本页介绍您可以使用哪些遥控适配器、如何设置红外控制，以及遥控适配器的摆放位置。

## 红外遥控适配器

红外遥控适配器是一种小型设备，代表 Home Assistant 发送和接收红外信号。它通过 Wi-Fi、以太网或其他技术连接到 Home Assistant。红外遥控适配器也被称为红外代理。

- 对于某些设备，有现成的红外代理项目，您可以直接从浏览器安装。要查看可用项目，请参阅 [ESPHome 红外代理项目](https://esphome.io/projects/?type=irrf)。
- 以下集成也提供红外遥控适配器：
  - [Zigbee Home Automation](/home-assistant/integrations/zha/)：Zigbee 红外发射器和接收器。
  - [Broadlink](/home-assistant/integrations/broadlink/#infrared)：带红外功能的 Broadlink 万能遥控器，例如 RM mini 和 RM4 pro。
  - [Shelly](/home-assistant/integrations/shelly/#shelly-ir-controller-gen4)：内置红外功能的 Shelly 设备，例如 Shelly IR Controller Gen4。
  - [SMLIGHT](/home-assistant/integrations/smlight/#infrared)：SLZB-Ultima 设备。
  - [MQTT](/home-assistant/integrations/infrared.mqtt/)：通过 MQTT 连接的红外发射器和接收器。

## 在 Home Assistant 中设置红外控制

您可以设置红外遥控适配器（代理），直接从 Home Assistant 控制设备。

前提条件：

- Home Assistant 的管理员权限。
- 一台红外控制的设备，例如电视、空调、功放或回音壁。
- 一个红外遥控适配器。可选设备请参阅[红外遥控适配器](#infrared-remote-adapters)。

1. 将红外遥控适配器放置在红外控制设备的视线范围内。红外信号无法穿透墙壁或其他物体。更多详情，请参阅[关于设备摆放与覆盖范围](#about-device-placement-and-coverage)。
2. 在 Home Assistant 中，为您的红外遥控适配器添加集成。Home Assistant 会为其提供的每个发射器和接收器创建一个单独的红外 {% term entity %}。
   - 要添加集成，请按照该集成文档中的步骤操作。
3. 为您的红外控制设备添加集成，例如 [LG Infrared](/home-assistant/integrations/lg_infrared/)。要查找所有此类集成，请浏览[红外控制类别](/home-assistant/integrations/#infrared-controlled)。
   - 要添加集成，请按照该集成文档中的步骤操作。
   - 在集成设置过程中，当询问使用哪个红外发射器时，请选择您的红外遥控适配器上的发射器。
4. 如果您的红外控制设备分布在不同房间，请在家中放置多个红外遥控适配器。
   - 在设置红外控制设备时，请选择距离该设备最近的遥控适配器。

## 查看您的红外遥控适配器

您可以在**红外**配置面板中集中查看所有红外遥控适配器。

1. 前往 {% my config_infrared title="**Settings** > **Connectivity** > **Infrared**" %}。
   - 顶部会显示状态摘要，展示当前有多少红外遥控适配器在线。
2. 选择**设备**以打开红外遥控适配器列表。对于每个适配器，您可以看到：
   - 适配器的名称。
   - 类型：发射器、接收器或两者兼有。
   - 上次使用时间。
3. 要查看更多详情，请选择一个红外遥控适配器以打开其设备页面。

## 关于设备摆放与覆盖范围

红外是一种视线技术。与基于无线电的技术不同，红外信号无法穿透墙壁、家具或其他物体。红外遥控适配器的摆放位置会直接影响设备响应的可靠性。

为获得最佳效果，请注意以下几点：

- 摆放每个红外遥控适配器时，确保其与所控制的设备之间有清晰、无遮挡的视线。
- 将适配器保持在适配器发射器强度和设备红外接收器灵敏度所支持的范围内。
- 将发射器对准设备的红外接收窗口。物理遥控器对准设备时效果最佳，红外遥控适配器也是如此。
- 避免将适配器放置在强烈阳光、荧光灯直射光或其他红外光源照射到设备接收器的位置，因为这些会干扰信号。

要覆盖多个房间的设备，请在每个房间使用单独的红外遥控适配器。红外信号无法在房间之间传播，因此单个适配器无法控制墙壁后面或其他空间中的设备。在设置每台红外控制设备时，请选择距离最近且视线清晰的遥控适配器。

## 红外术语

本节介绍 Home Assistant 文档中用于描述红外控制的关键术语。

### 红外遥控适配器（代理）

代表 Home Assistant 中继 <abbr title="Infrared">IR</abbr> 指令的设备。红外遥控适配器也被称为红外代理。

它具有以下特点：

- 红外遥控适配器是硬件设备。
- 红外遥控适配器包含一个或多个发射器，有时还包含接收器。
- 每个发射器和接收器在 Home Assistant 中显示为单独的 {% term entity %}。

要选择适配器，请参阅[红外遥控适配器](#infrared-remote-adapters)。

#### 红外发射器

遥控适配器中发送红外信号的组件。这与物理遥控器发送的信号类型相同。发射器是实际控制设备的部件。在 Home Assistant 中，每个发射器显示为一个红外 {% term entity %}，可供其他集成使用。

#### 红外接收器

遥控适配器中接收手持遥控器等设备发送的红外信号的组件。Home Assistant 可以使用这些信号，例如更新实体的 {% term state %} 或触发 {% term automations %}。每个接收器显示为一个红外 {% term entity %}。

### 红外控制的设备

您想要控制的电器，例如电视、空调、功放或回音壁。它监听红外信号，但不连接到您的网络。这些设备的集成列在[红外控制类别](/home-assistant/integrations/#infrared-controlled)中。

### 红外实体

单个发射器或接收器在 Home Assistant 中的表示。在为红外控制设备配置集成时，您选择的就是它。

## 故障排除

### 设备不响应指令

#### 症状：“指令已发送，但没有任何反应”

您从 Home Assistant 发送指令，红外发射器的 {% term state %} 已更新以显示其被使用，但红外控制的设备没有反应。


#### 解决方法

要解决此问题，请尝试以下步骤：

1. 确保发射器与设备之间的路径没有被阻挡：
   - 红外信号无法穿透墙壁、家具或柜门。
   - 移除发射器与设备之间的任何物体。
2. 检查发射器与设备之间的距离：
   - 将红外遥控适配器移近设备。
   - 可用范围取决于适配器的发射器强度和设备的接收器灵敏度。
3. 将发射器对准设备的红外接收窗口：
   - 像对准手持遥控器一样对准发射器。
4. 减少红外干扰：
   - 避免强烈阳光、荧光灯直射光或其他红外光源照射到设备的接收器。

更多详情，请参阅[关于设备摆放与覆盖范围](#about-device-placement-and-coverage)。

### 响应的是错误的设备，或其他房间的设备不响应

#### 症状：“指令到达了错误的设备”

指令控制了错误房间中的设备，或者某台设备不响应而另一台却响应了。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 检查红外控制设备选择了哪个发射器：
   - 打开您的红外控制设备的集成，例如 [LG Infrared](/home-assistant/integrations/lg_infrared/)。
   - 确认所选发射器属于与设备在同一房间的红外遥控适配器。
2. 如有需要，请选择距离设备最近的适配器上的发射器。
3. 如果您的设备分布在多个房间，请在每个房间使用单独的红外遥控适配器：
   - 红外信号无法在房间之间传播。

### 红外接收器接收不到信号

#### 症状：“接收器的状态从未更新”

您从手持遥控器发送信号，但红外接收器的 {% term state %} 没有更新以显示最近的时间戳。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 将手持遥控器直接对准红外接收器。
2. 靠近接收器，并确保路径没有被阻挡。
3. 如果信号微弱或不稳定，请更换手持遥控器的电池。
4. 减少接收器附近强烈阳光或其他红外源造成的红外干扰。
