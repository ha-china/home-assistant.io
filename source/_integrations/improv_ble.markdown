---
description: 通过蓝牙将您的 Wi-Fi 信息发送到支持 Improv 的 Wi-Fi 设备（例如运行 ESPHome 的 ESP32 设备），使其加入您的 Wi-Fi 网络。
ha_release: 2023.11
ha_domain: improv_ble
---

**Improv via BLE** {% term integration %} 集成通过蓝牙将您的 Wi-Fi 网络名称和密码发送到 Wi-Fi 设备，使该设备能够加入您的 Wi-Fi 网络。它适用于支持开放 [Improv via BLE](https://www.improv-wifi.com/ble/) 标准的 Wi-Fi 设备，例如许多搭载 ESP32 芯片并运行 [ESPHome](/home-assistant/integrations/esphome/) 的设备。设备加入您的 Wi-Fi 网络后，将通过 Wi-Fi 与 Home Assistant 通信。

## Improv via BLE 设备与其他蓝牙设备的区别

Improv via BLE 设备和其他蓝牙设备都使用蓝牙，但方式不同：

- Improv via BLE 设备是 Wi-Fi 设备。它们只使用一次蓝牙，用于接收您的 Wi-Fi 网络名称和密码。之后，它们通过 Wi-Fi 与 Home Assistant 通信，您需要使用它们各自的集成（例如 [ESPHome](/home-assistant/integrations/esphome/)）来添加它们。
- 其他蓝牙设备（例如 BLE 温度计或植物传感器）则始终通过蓝牙发送数据。它们不会加入您的 Wi-Fi 网络，也不使用 Improv via BLE。您需要使用它们各自的集成（例如 [Xiaomi BLE](/home-assistant/integrations/xiaomi_ble/)）来添加它们。

如果您的设备支持 Improv via BLE，在它尚未连接到 Wi-Fi 网络时，Home Assistant 会在**已发现**下将其显示为 **Improv via BLE**。

## 前提条件

- 必须已设置并正常工作 [Bluetooth](/home-assistant/integrations/bluetooth) 集成，除非您使用伴侣（Companion）应用。
- 该 Wi-Fi 设备支持 Improv via BLE，且尚未连接到 Wi-Fi 网络。
- 以下之一需在 Wi-Fi 设备的蓝牙范围内。它将您的 Wi-Fi 信息发送到设备：
  - Home Assistant 服务器的蓝牙适配器。
  - 支持主动连接的[蓝牙代理](/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies)。
    - Home Assistant 需要与 Wi-Fi 设备建立[连接](/home-assistant/connectivity/bluetooth/#connection)才能发送您的 Wi-Fi 信息。ESPHome 蓝牙代理支持此功能。在 ESP32 设备上，主动连接默认开启。Shelly 和 SMLIGHT 代理仅监听蓝牙设备，因此无法使用。
  - 您安装了 [Home Assistant 伴侣应用](https://companion.home-assistant.io/)的手机，前提是该应用具有蓝牙访问权限。
    - 在应用中，前往 {% my integrations title="**Settings** > **Devices & services**" %}。手机发现的 Wi-Fi 设备会显示在**已发现**下，名称为 **Improv via BLE**。
    - 当您在应用中开始设置时，应用会自行发送 Wi-Fi 信息，即使 Home Assistant 也发现了该设备。
- 准备好您的 Wi-Fi 网络名称（SSID）和密码。
  - 大多数搭载 ESP32 芯片的设备只能连接 2.4 GHz Wi-Fi 网络。大多数路由器默认提供 2.4 GHz 网络。通常，它与 5 GHz 网络同名。通常情况下，您无需更改任何设置。

{% include integrations/config_flow.md discovery=true %}

如果设备能够识别自身，会先打开一个菜单：

- 要确认您正在设置的是哪台设备，请选择**识别设备**。设备会闪烁或发出蜂鸣声。选择**提交**以返回菜单。
- 要继续，请选择**将设备连接到 Wi-Fi 网络**。

{% configuration_basic %}
SSID:
  description: 设备应加入的 Wi-Fi 网络的名称。
Password:
  description: 该 Wi-Fi 网络的密码。如果网络没有密码，请留空。
{% endconfiguration_basic %}

如果设备要求授权，请按下设备上的授权按钮。详情请参阅设备手册。

设备加入您的 Wi-Fi 网络后，请使用该设备对应的集成将其添加到 Home Assistant。例如，对于运行 ESPHome 的设备，会立即打开**已发现的 ESPHome 设备**。要添加该设备，请选择**提交**。其他设备会显示在**已发现**下，并带有它们各自的集成，或显示其设置说明的链接。

## 已知限制

- Improv via BLE 只将您的 Wi-Fi 信息发送到 Wi-Fi 设备。
  - 它不会将 Wi-Fi 设备添加到 Home Assistant，也不会出现在您的集成列表中。
  - 您需要使用 Wi-Fi 设备自身的集成来添加它，例如 [ESPHome](/home-assistant/integrations/esphome/)。
- Improv via BLE 仅适用于尚未连接到 Wi-Fi 网络的 Wi-Fi 设备。
- 如果 Improv via BLE 使用蓝牙代理，该代理必须支持[主动连接](/home-assistant/connectivity/bluetooth/#connection)，例如 ESPHome 代理。Shelly 和 SMLIGHT 代理无法建立连接。

## 故障排除

{% details "Wi-Fi 设备无法加入您的 Wi-Fi 网络" %}

### 症状：“设备无法连接到 Wi-Fi 网络”

输入您的 Wi-Fi 信息后，表单显示消息“设备无法连接到 Wi-Fi 网络。请检查 SSID 和密码是否正确，然后重试。”

#### 描述

Wi-Fi 设备收到了您的 Wi-Fi 信息，但无法使用这些信息加入您的 Wi-Fi 网络。

#### 解决方法

1. 检查 **SSID** 是否与您的 Wi-Fi 网络名称完全一致，包括大小写字母。
2. 检查**密码**。
3. 确保您的路由器提供 2.4 GHz Wi-Fi 网络。大多数搭载 ESP32 芯片的设备只能连接 2.4 GHz Wi-Fi 网络。
4. 确保 Wi-Fi 设备在您的 Wi-Fi 网络覆盖范围内。
5. 重新输入您的 Wi-Fi 信息，然后选择**提交**。

{% enddetails %}

{% details "设置停止，并显示 Wi-Fi 设备已连接的消息" %}

### 症状：“设备已连接到 Wi-Fi，或已无法连接到 Wi-Fi”

在设置过程中，停止并显示消息“设备已连接到 Wi-Fi，或已无法连接到 Wi-Fi。如果您想将其连接到其他网络，请先尝试将其恢复出厂设置。”

#### 描述

Wi-Fi 设备不再通过蓝牙接受 Wi-Fi 信息。通常这是因为它已连接到 Wi-Fi 网络。

#### 解决方法

- 如果 Wi-Fi 设备已在您的 Wi-Fi 网络上，则无需使用 Improv via BLE。请使用设备自身的集成添加它，例如 [ESPHome](/home-assistant/integrations/esphome/)。
- 要将 Wi-Fi 设备连接到其他 Wi-Fi 网络，请先将其恢复出厂设置。具体步骤请参阅设备手册。然后重新进行设置。

{% enddetails %}

{% details "设置停止，并显示 Failed to connect 消息" %}

### 症状：“Failed to connect”

在设置过程中，停止并显示消息“Failed to connect”。

#### 描述

Home Assistant 无法与 Wi-Fi 设备建立蓝牙连接。要发送您的 Wi-Fi 信息，Home Assistant 需要与设备建立连接。

#### 解决方法

- 将 Wi-Fi 设备移近您的 Home Assistant 服务器，或移近 ESPHome 蓝牙代理。
- 如果范围内唯一的蓝牙代理是 Shelly 或 SMLIGHT 代理，请使用其他方式发送 Wi-Fi 信息。这些代理无法建立连接。有关选项，请参阅[前提条件](#prerequisites)。
- 然后，重新开始设置。

{% enddetails %}

{% details "Wi-Fi 设备一直显示在已发现下" %}

### 症状：同一台 Improv via BLE 设备一直显示在**已发现**下

一台 Wi-Fi 设备一直显示在**已发现**下，名称为 **Improv via BLE**，即使重启 Home Assistant 后也是如此，而您并不想设置它。

#### 描述

该 Wi-Fi 设备未连接到 Wi-Fi 网络，因此它不断通过蓝牙广播自己支持 Improv via BLE。例如，它可能是一台备用设备、蓝牙范围内邻居的设备，或丢失了 Wi-Fi 网络的设备。一旦设备连接到 Wi-Fi，它就会自行停止显示在**已发现**下。

#### 解决方法

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在**已发现**下，在 Wi-Fi 设备的卡片上，选择**忽略**。
   - 结果：Home Assistant 不再在**已发现**下显示该设备。

{% enddetails %}

## 移除集成

无需移除任何内容。Improv via BLE 不会在您的集成列表中保留条目，因为它只是将您的 Wi-Fi 信息发送到 Wi-Fi 设备。

要移除通过 Improv via BLE 设置的 Wi-Fi 设备，请从其自身的集成中移除它，例如 [ESPHome](/home-assistant/integrations/esphome/)。
