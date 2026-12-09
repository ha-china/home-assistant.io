---
description: 关于如何在 Home Assistant 中集成 Rain Bird LNK WiFi 模块的说明。
ha_release: 0.61
ha_domain: rainbird
---

**Rain Bird** {% term integration %} 集成允许在 Home Assistant 中与 Rain Bird 灌溉系统的 [LNK WiFi](https://www.rainbird.com/products/lnk-wifi-module) 模块进行交互。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [按钮](#button)
- [日历](#calendar)
- [数字](#number)
- [传感器](#sensor)
- [开关](#switch)

Home Assistant 允许您控制灌溉阀门、记录设备详细信息（包括可选的雨水传感器），并允许您在日历上查看即将进行的灌溉计划。

## 前提条件

1. 按照 Rain Bird 的说明设置您的洒水系统
1. 按照安装指南安装您的 LNK WiFi 模块
1. 在 Rain Bird 应用中完成必要的步骤
1. Home Assistant 应该会根据 MAC 地址自动发现网络上的设备。否则，您需要知道设备在网络上的 IP 地址，以便让 Home Assistant 知道如何连接到它。

{% include integrations/config_flow.md %}


{% configuration_basic %}
Host:
  description: "您的 Rain Bird 设备的 IP 地址。您可以在 Rain Bird 应用的设备页面 **Controller Settings** > **Network Info** 下找到该 IP 地址。"
Password:
  description: "**控制器密码**，即您首次配置 Rain Bird WiFi 控制器时设置的密码。这不是您的 Rain Bird 账户密码。它由 4-8 个字母或数字组成；如果您使用 Rain Bird 2.0 应用进行设置，则为 6 位数字 PIN 码。"
{% endconfiguration_basic %}

控制器密码特定于控制器，用于保护其网络和共享设置。Rain Bird 在此处提供了相关文档：

- [WiFi 控制器密码及其保护的内容](https://wifi.rainbird.com/articles/wifi-controller-password-and-what-it-protects/)
- [如何更改我的控制器密码？](https://wifi.rainbird.com/articles/how-do-i-change-my-controller-password/)
- [忘记控制器密码](https://wifi.rainbird.com/articles/forgotten-controller-passwords/)

## 配置选项

该集成提供以下配置选项：

{% configuration_basic %}
Default irrigation time:
  description: 打开区域（zone）开关时灌溉运行的分钟数。默认为 6 分钟。可以通过动作（action）覆盖此设置（见下文）。
{% endconfiguration_basic %}

## 数据更新

Rain Bird 集成会获取一次可用的灌溉区域，然后每分钟轮询一次以检查每个阀门的当前状态。灌溉计划每 15 分钟才获取一次，且仅在日历或程序下次运行传感器启用时才会获取。

## 支持的功能

### 实体

Rain Bird 集成提供以下实体。

#### 二进制传感器

- **雨水传感器**
  - **描述**：雨水传感器会告知您设备是否检测到降雨。
  - **适用设备**：雨水传感器是从 Rain Bird 购买的设备可选配件。

#### 按钮

- **运行程序**
  - **描述**：为控制器支持的每个程序创建一个按钮（Run PGM A、Run PGM B 等）。按下该按钮会立即启动该程序，使用存储在控制器上的区域和运行时间，与在控制器上手动启动程序相同。您可以在自动化中将其与 `button.press` 动作一起使用。
  - **适用设备**：全部。按钮的数量取决于您的控制器型号支持多少个程序。

- **同步时间**
  - **描述**：将控制器的日期和时间设置为您的 Home Assistant 时区的当前时间。用于校正已经漂移的控制器时钟，例如在断电或夏令时变更之后。该按钮[默认禁用](/home-assistant/docs/configuration/customizing-devices/#disabling-or-enabling-an-entity)。要使用它，请从控制器的设备页面启用它。
  - **适用设备**：全部

#### 日历

- **控制器灌溉计划**
  - **描述**：为在 Rain Bird 应用中配置的每个计划创建一个灌溉计划{% term calendar %}实体。您可以在 Home Assistant 日历 UI 中查看程序计划，或基于灌溉开始或结束时间触发其他自动化。每个事件的描述列出了程序浇水的区域以及每个区域的运行时间（以分钟为单位），例如 `Zone 1: 25 min`。在自动化中，它以 `trigger.calendar_event.description` 的形式提供。
  - **适用设备**：仅适用于 Rain Bird 设备的灌溉计划。

#### 数字

- **雨水延迟**
  - **描述**：允许您设置和查看自动灌溉计划因降雨而延迟的天数（如有）。您可以将该数字实体与自动化结合使用，例如在 Home Assistant 中结合另一个天气预报集成来增加灌溉延迟的天数。
  - **适用设备**：仅适用于 Rain Bird 设备的灌溉计划。

#### 传感器

- **程序下次运行**
  - **描述**：每个程序一个传感器（例如，**PGM A next run**），显示程序计划启动的下一次时间，并考虑任何雨水延迟。一旦某次运行开始，它就会切换到下一次运行。如果程序没有启动时间或区域，则该传感器为未知状态。这些传感器默认禁用。要使用其中一个，请从控制器的设备页面启用它。
  - **适用设备**：仅适用于带有灌溉程序的 Rain Bird 设备。

#### 开关

- **灌溉区域**
  - **描述**：会为已配置控制器的所有可用区域自动添加开关。打开开关将打开该区域的灌溉阀门。
  - **适用设备**：全部

{% include integrations/actions.md %}

## 已知限制

由 Rain Bird 2.x 应用和更新固件更新的控制器通过 HTTPS 而非 HTTP 提供其本地 API。Home Assistant 2026.3.1 或更高版本会同时尝试两者，因此支持这些控制器，并且仍然在本地进行控制，无需云端。在较早的版本上，设置会因连接错误而失败。

Rain Bird LNK WiFi 一次只能接收一个传入请求。当您同时在使用 Rain Bird 应用时，Home Assistant 可能无法向设备发送命令。Home Assistant 会谨慎地限制与设备的连接，以避免失败。

## 移除集成

可以通过以下步骤移除此集成：

{% include integrations/remove_device_service.md %}
