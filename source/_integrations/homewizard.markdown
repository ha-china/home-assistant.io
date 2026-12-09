---
description: 将 HomeWizard 集成到 Home Assistant 的说明。
ha_release: 2022.2
ha_domain: homewizard
works_with:
  - local
---

用于 [HomeWizard](https://www.homewizard.com/) 平台的集成。它可以从 HomeWizard 产品本地收集数据，并在 Home Assistant 中将其创建为传感器。使用此集成来监控您的电力、燃气和用水量，以优化您的能源消耗。此集成收集的信息可供[能源仪表盘](/home-assistant/home-energy-management)使用。

## 适用于 Home Assistant 认证设备

{% include integrations/device_list.html brand="homewizard" %}

## 其他支持的设备

除认证设备外，还支持以下设备：

- [kWh Meter 3-Phase](https://www.homewizard.com/kwh-meter/)：用于电力输入/输出和能耗的传感器（型号：`HWE-KWH3`、`SDM630-wifi`）。

## 启用 API

您必须启用本地 API，才能让 Home Assistant 与您的设备通信。请在 HomeWizard 应用中进行以下操作：

{% tip %}
如果您正在配置以下设备之一，可以跳过此步骤：

- P1 Meter
- kWh Meter
- Plug-In Battery

这些产品使用不同的身份验证方法，无需启用本地 API。
{% endtip %}

  1. 前往**设置**（右上角的齿轮图标）。
  2. 前往**Meters**。
  3. 选择您的设备。
  4. 向下滚动并打开**Local API**。

{% include integrations/config_flow.md %}

{% configuration_basic %}
IP address:
  description: "您设备的 IP 地址。您可以在路由器中找到它。"
{% endconfiguration_basic %}

## 支持的功能

HomeWizard 集成提供关于设备正在测量或执行的操作的传感器。所有这些都作为{% term entities %}（实体）在 Home Assistant 中提供。以下是此集成提供的实体概览。

### P1 Meter

_并非所有智能电表都提供所有传感器，集成中仅显示可用的传感器。_

- **Energy import/export (kWh)**：自安装智能电表以来输入或输出的总能量。每个费率都有自己的传感器（例如 T1、T2），以及一个组合值的传感器。
- **Power (W)**：测量的有功消耗功率，每个相位都有自己的传感器。如果正在发电，传感器读数将为负值。
- **Voltage (V)**：测量的有功电压，每个相位都有自己的传感器。
- **Current (A)**：测量的有功电流，每个相位都有自己的传感器。
- **Tariff**：当前使用的费率。可用于在高峰时段尽量保持低消耗。
- **Frequency (Hz)**：电网频率。
- **Voltage sags and swells**：检测到电压骤降或骤升的次数。
- **Power failures**：两个传感器指示智能电表检测到的停电次数。一个用于所有停电，另一个用于“长时间”停电。
- **Peak demand**：比利时用户按每月峰值用量计费（参见 [capaciteitstarief](https://www.fluvius.be/thema/factuur-en-tarieven/capaciteitstarief)）。有两个传感器可用：一个显示当前季度平均值，另一个显示本月测得的峰值。两个传感器均直接由智能电表提供，可用于尽量保持低峰值。
- **Status light brightness**：控制绿色状态灯的亮度。即使亮度设置为 0，错误状态也始终会显示。

外部仪表（如燃气表或水表）可以连接到您的智能电表。每个设备都作为一个单独的{% term device %}（设备）公开，并带有自己的测量数据。

### kWh Meter

- **Energy import/export (kWh)**：kWh 电表测量的输入或输出总能量。
- **Power (W)**：测量的有功消耗功率，每个相位都有自己的传感器。如果正在发电，传感器读数将为负值。
- **Production power (W)**：测量的有功发电功率。如果正在耗电，读数将为负值。此传感器可在能源仪表盘中用作太阳能发电功率传感器。
- **Voltage (V)**：测量的有功电压，每个相位都有自己的传感器。
- **Current (A)**：测量的有功电流，每个相位都有自己的传感器。
- **Frequency (Hz)**：电网频率。
- **Reactive power (VAR)**：有功无功功率测量，每个相位都有自己的传感器。
- **Apparent power (VA)**：有功视在功率测量，每个相位都有自己的传感器。

### Energy Socket

- **Energy import/export (kWh)**：Energy Socket 测量的输入或输出总能量。
- **Power (W)**：测量的有功功率。如果正在发电，传感器读数将为负值。
- **Production power (W)**：测量的有功发电功率。如果正在耗电，读数将为负值。此传感器可在能源仪表盘中用作太阳能发电功率传感器。
- **Voltage (V)**：测量的有功电压。
- **Current (A)**：测量的有功电流。
- **Frequency (Hz)**：电网频率。
- **Reactive power (VAR)***：有功无功功率测量。
- **Apparent power (VA)***：有功视在功率测量。

{% note %}
并非所有硬件版本都提供无功功率和视在功率，这取决于内部的计量芯片。
{% endnote %}

Energy Socket 还有一个用于控制插座状态的开关，以及一个可控制的状态灯。

- **Switch**：控制 Energy Socket 的插座状态。当 _Switch Lock_ 开启时，此开关将永久处于开启状态。使用它来控制简单设备的电源，例如加热器或充电器。
- **Switch lock**：强制插座状态为 _on_ 位置，并禁用物理按钮。当插座用于不能关闭的设备（如冰箱）时，此选项非常有用。
- **Status light brightness**：控制绿色状态灯的亮度。当开关开启时，此灯会亮起。

### Watermeter

- **Water usage (L/min)**：当时测量的水流量。
- **Total water usage (m³)**：自安装 Watermeter 以来的总用水量。

### Plug-In Battery

- **Energy import/export (kWh)**：电池输入或输出的总能量。
- **Power (W)**：电池消耗或产生的有功功率。如果正在发电，传感器读数将为负值。
- **Production power (W)**：测量的有功发电功率。如果正在耗电，传感器读数将为负值。此传感器应在能源仪表盘中用作电池功率传感器。
- **Voltage (V)**：测量的有功电压。
- **Current (A)**：电池消耗或产生的有功电流。
- **Frequency (Hz)**：电网频率。
- **Cycles**：电池经历的充电循环次数。
- **State of charge (%)**：电池当前的充电状态。
- **Status light brightness**：控制 LED 灯带的亮度。即使亮度设置为 0，错误状态也始终会显示。

Plug-In Battery 提供一些特殊的组级实体，帮助您管理电池：

- **Battery group charging strategy**：让您控制 Plug-In Battery 组的充电和放电方式。
- **Battery group power**：显示所连接的 Plug-In Battery 组消耗或产生的总功率。
- **Battery group target power**：显示该组试图达到的目标功率。

您可以在管理电池的设备上找到这些实体。这是您的 P1 Meter 或 kWh Meter，具体取决于在 HomeWizard 应用中哪个被设置为您的市电连接。这些实体不能直接在电池本身上使用。如果您在初始设置后添加 Plug-In Battery，这些实体可能默认被禁用。有关如何启用它们的信息，请参阅[我找不到电压、电流、电池组充电策略或电池组目标功率等实体](#i-cant-find-entities-like-voltage-current-or-battery-group-charging-strategy)。

#### 电池组充电策略

可以使用**Battery group charging strategy**选择实体以不同模式控制所连接的 Plug-In Battery 组：

- **Net zero**：在此充电策略下，Plug-In Battery 努力使您家庭的净用电或发电量尽可能接近零。电池将自动充电或放电以保持平衡的电力流动。这是默认设置，可帮助您最大化自用并最小化与电网的交互。
- **Net zero (charge only)**：Plug-In Battery 将仅充电以吸收多余的太阳能发电，目标是使您家庭的发电量保持为零。在此模式下禁用放电。如果您想储存太阳能以备后用（例如在晚上或能源价格较高时），这非常有用。
- **Net zero (discharge only)**：Plug-In Battery 将仅在您家庭的用电量超过太阳能发电量时放电以供电，目标是使您家庭的用电量保持为零。在此模式下禁用充电。当能源价格较高且您更愿意使用储存的能源或将多余的太阳能发电出售给电网时，这会很有帮助。
- **One-time full charge**：无论您家庭的用电/发电量如何，所有连接的 Plug-In Battery 都将充电至 100%。当所有电池充满电后，Plug-In Battery 将切换到待机模式。
- **Standby**：Plug-In Battery 将进入待机模式。这意味着 Plug-In Battery 既不充电也不放电。
- **Smart charging**：使用此策略，Plug-In Battery 会根据您的发电量、用电量和当地天气，持续预测充电和放电的最佳时机。这有助于使您所在地区的电网更加稳定和可持续，并让您通过动态能源合同节省更多费用。注意：智能充电需要[云连接](#cloud-communication)来请求预测计划。

阅读更多关于 [HomeWizard 充电策略（荷兰语）](https://helpdesk.homewizard.com/nl/articles/14209959-hoe-bepaalt-de-batterij-wanneer-hij-gaat-laden-en-ontladen)的信息。

{% tip %}
**Smart charging** 适用于以下设备：

- 固件版本为 6.0400 或更高的 P1 Meter
- 固件版本为 5.0200 或更高的 kWh Meter

要了解如何将设备更新到最新版本，请参阅[如何检查我的 HomeWizard 产品是否拥有最新软件？](https://helpdesk.homewizard.com/en/articles/9167578-how-do-i-check-if-i-have-the-latest-software-on-my-homewizard-product)
{% endtip %}

#### 电池组功率和电池组目标功率

**Battery group power** 实体显示所连接的 Plug-In Battery 组消耗或产生的总功率。**Battery group target power** 实体显示电池组的目标功率，由当前的电池组充电策略决定。这些值以瓦特（W）表示。负值表示电池组正在尝试发电，正值表示电池组正在尝试耗电。

## 识别

可以按下识别按钮，让状态灯闪烁几秒钟。
_此功能不适用于 kWh Meter。_

## 云通信

HomeWizard 设备设计为与 HomeWizard 应用配合使用，并需要与 HomeWizard 云通信才能在应用中正常工作。“Cloud connection”配置开关可用于关闭与 HomeWizard 云的所有通信，使设备完全本地化。设备将无法与应用通信，并且设备将不会收到任何未来的固件更新。

此功能不适用于 Plug-In Battery。当开关再次打开时，云通信将恢复。恢复出厂设置或将设备置于配对模式后，云通信也会恢复。

## 示例

### 洗衣机完成时发送通知

如果您了解洗衣机的能耗特性，您可以创建一个自动化，当能耗降至某个阈值以下时发送通知。这可以在洗衣机完成时通知您。您可以使用以下蓝图：

- [Appliance Power Monitor Blueprint With Elapsed Time and Energy Used Variables](https://community.home-assistant.io/t/549073)，由 [@Jhonattan-Souza](https://community.home-assistant.io/u/jhonattan-souza) 创建。

### 将您的能源数据添加到能源仪表盘

HomeWizard 集成提供可在能源仪表盘中使用的数据。要将您的数据添加到能源仪表盘，请按照[能源仪表盘文档](/home-assistant/home-energy-management)中的步骤操作。

## 数据获取间隔

此集成每 5 秒{% term polling %}（轮询）一次新数据。对可以向设备发出的请求数量或频率没有限制。

{% include common-tasks/define_custom_polling.md %}

## 已知限制

### Watermeter 不能与电池一起使用

Watermeter 可以通过 USB-C 线缆供电，也可以使用电池供电。使用电池时，它每隔几个小时才连接一次 Wi-Fi。因此，只有在通过 USB-C 线缆供电时才能使用 API。当 Watermeter 由电池供电时，无法使用此集成。

### P1 Meter 可能更新缓慢

P1 Meter 由智能电表更新，智能电表通常每 1 或 10 秒更新一次。这意味着 P1 Meter 的更新速度可能不如其他设备快。

## 故障排除

### 我的设备没有显示

可能会出现找不到您的设备或设备未在集成设置中显示的情况。这可能由以下原因造成：

- 设备未连接到网络。您必须先通过 HomeWizard 应用将新设备连接到网络。
- 确保您已将设备更新到最新固件。请按照此指南了解如何更新您的设备：[如何检查我的 HomeWizard 产品是否拥有最新软件？](https://helpdesk.homewizard.com/en/articles/9167578-how-do-i-check-if-i-have-the-latest-software-on-my-homewizard-product)
- 确保您已通过 HomeWizard 应用在设备设置中启用了本地 API。
- 确保 Home Assistant 和设备在同一网络上。

### 配置设备时我需要按下哪个按钮？

1. 在设置过程中，可能会要求您按下设备上的一个按钮，以便与 Home Assistant 进行身份验证。  
    - **P1 Meter**：按下 P1 Meter 正面的白色按钮。  
    - **Plug-In Battery**：按下设备正面的黑色触摸按钮。您会听到一声蜂鸣。
    - **kWh Meter**：按住带有 Wi‑Fi 图标的按钮两秒钟。在显示屏显示“AP”之前松开按钮。
    - **Energy Socket** 和 **Watermeter**：它们不需要此步骤。
2. 按下按钮后，设置将自动继续。您有五分钟的时间按下按钮。
    - 如果您没有及时按下按钮，请选择**Submit**重试。
    
## 我找不到电压、电流或电池组充电策略等实体

某些实体默认被禁用。您可以在集成设置中启用它们。有关更多信息，请参阅[启用或禁用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)文档。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

删除集成后，如果没有其他集成在使用本地 API，请前往 HomeWizard 应用将其禁用。
