---
title: "射频"
connectivity: rf
description: "射频控制使用无线电信号向设备（如遥控插座和车库门）发送命令。这些信号可以穿墙。"
related:
  - docs: /integrations/radio_frequency/
    title: 射频集成
  - url: https://esphome.io/projects/?type=irrf
    title: ESPHome 射频代理项目
---

射频（RF）控制使用无线电信号（例如 433&nbsp;MHz 频率）向设备发送命令。许多遥控插座、车库门和彩灯串都配有射频遥控器。与红外线不同，射频信号可以穿墙。

您可以在 Home Assistant 中控制射频控制的设备（如遥控插座、车库门或彩灯串），而无需触碰手持遥控器。Home Assistant 还可以接收手持射频（RF）遥控器发出的信号。Home Assistant 通过[射频遥控适配器](#radio-frequency-remote-adapters)实现这一点。要了解这些集成如何协同工作，请参阅[射频](/home-assistant/integrations/radio_frequency/){% term integration %}（integration）文档。

本页介绍您可以使用哪些遥控适配器、如何设置射频控制，以及遥控适配器的放置位置。

## 射频遥控适配器

射频遥控适配器是一种小型设备，代表 Home Assistant 发送和接收射频信号。它通过 Wi-Fi、以太网或其他技术连接到 Home Assistant。射频遥控适配器也称为射频代理（radio frequency proxy）。

- 对于某些设备，有现成的射频代理项目，可以直接从浏览器安装。要查看可用项目，请参阅 [ESPHome 射频代理项目](https://esphome.io/projects/?type=irrf)。
- [Broadlink](/home-assistant/integrations/broadlink/#radio-frequency) 集成也提供射频遥控适配器，支持 433&nbsp;MHz 和 315&nbsp;MHz。

请确保遥控适配器支持您的设备所使用的频率和调制方式，例如 433.92&nbsp;MHz 的 OOK（On-Off Keying，开关键控）。

## 在 Home Assistant 中设置射频控制

您可以设置射频遥控适配器（代理），直接从 Home Assistant 控制设备。

前提条件：

- Home Assistant 的管理员权限。
- 一个射频控制的设备，例如遥控插座、车库门或彩灯串。
- 一个支持您的设备所使用频率和调制方式的射频遥控适配器。可选设备请参阅[射频遥控适配器](#radio-frequency-remote-adapters)。

1. 将射频遥控适配器放置在射频控制设备的信号范围内。更多详情，请参阅[关于设备放置与覆盖范围](#about-device-placement-and-coverage)。
2. 在 Home Assistant 中，为您的射频遥控适配器添加集成。Home Assistant 会为其提供的每个发射器和接收器创建一个单独的射频{% term entity %}（实体）。
   - 要添加集成，请按照该集成的文档中的步骤操作。
3. 为您的射频控制设备添加集成，例如 [Honeywell String Lights](/home-assistant/integrations/honeywell_string_lights/)。要查找所有此类设备，请浏览[射频控制类别](/home-assistant/integrations/#radio-frequency-controlled)。
   - 要添加集成，请按照该集成的文档中的步骤操作。
   - 在集成设置过程中，当询问您使用哪个射频发射器时，请选择您的射频遥控适配器上的发射器。
4. 如果某些射频控制设备超出信号范围或响应不可靠，请将额外的射频遥控适配器放置在离它们更近的位置。
   - 在设置射频控制设备时，请选择在信号范围内且信号最可靠的遥控适配器。

## 关于设备放置与覆盖范围

射频是一种基于无线电的技术。与红外线不同，射频（RF）信号可以穿过墙壁、家具和其他物体，因此单个遥控适配器通常可以覆盖多个房间中的设备。但信号范围和可靠性仍取决于适配器的放置位置。

为获得最佳效果，请注意以下几点：

- 将射频遥控适配器放置在其发射器强度和设备接收器灵敏度所支持的范围内。
- 让适配器与大型金属物体保持一定距离，金属会阻挡或反射射频信号。
- 如果您的适配器带有天线，请调整其位置以获得最佳覆盖效果。天线的朝向会影响信号范围和强度。
- 避免将适配器放置在无线电干扰源附近，例如同频率的其他设备（如 433.92&nbsp;MHz）、Wi-Fi 路由器或 USB 3.0 硬件。要了解 USB 3.0 硬件对附近无线电设备的影响程度，请参阅[干扰导致的连接问题](https://support.nabucasa.com/hc/en-us/articles/26124431414557-Connectivity-issues-due-to-interference)。

如果某些设备超出信号范围或响应不可靠，请在其附近添加另一个射频遥控适配器。在设置每个射频控制设备时，请选择在信号范围内且信号最可靠的遥控适配器。

## 查看您的射频遥控适配器

您可以在**射频**配置面板中集中查看所有射频遥控适配器。

1. 前往 {% my config_radiofrequency title="**Settings** > **Connectivity** > **Radio frequency**" %}。
   - 顶部会显示状态摘要，显示当前有多少射频遥控适配器在线。
2. 选择**设备**以打开射频遥控适配器列表。对于每个适配器，您可以看到：
   - 适配器的名称。
   - 上次使用时间。
3. 要查看更多详情，请选择一个射频遥控适配器以打开其设备页面。

## 射频术语

本节介绍 Home Assistant 文档中用于描述射频控制的关键术语。

### 射频遥控适配器（代理）

一种代表 Home Assistant 中继射频（RF）命令的设备。射频遥控适配器也称为射频代理（radio frequency proxy）。

它具有以下特点：

- 射频遥控适配器是硬件设备。
- 射频遥控适配器包含一个或多个发射器，有时还包含一个接收器。
- 每个发射器和接收器在 Home Assistant 中都显示为单独的{% term entity %}（实体）。

要选择适配器，请参阅[射频遥控适配器](#radio-frequency-remote-adapters)。

#### 射频发射器

遥控适配器中发送射频信号的组件。它与物理遥控器发送的信号类型相同。发射器才是真正控制设备的组件。在 Home Assistant 中，每个发射器都显示为一个射频{% term entity %}（实体），供其他集成使用。

#### 射频接收器

遥控适配器中接收来自手持遥控器等设备的射频信号的组件。每当接收器接收到信号时，Home Assistant 都会更新该实体的{% term state %}（状态），射频控制设备的集成可以使用这些信号。在 Home Assistant 中，每个接收器都显示为一个射频{% term entity %}（实体）。

接收器实体只显示上次接收到信号的时间。它不会显示接收到的是哪个信号，例如按下了遥控器的哪个按钮。要对特定按钮做出响应，您需要使用该接收器的集成。

### 射频控制设备

您想要控制的电器，例如遥控插座、车库门或彩灯串。它监听射频信号，但不连接到您的网络。这些设备的集成列在[射频控制类别](/home-assistant/integrations/#radio-frequency-controlled)中。

### 射频实体

单个发射器或接收器在 Home Assistant 中的表示。在为射频控制设备配置集成时，您选择的就是它。
