---
description: 将 Victron BLE 设备集成到 Home Assistant 的说明。
ha_release: '2025.12'
ha_domain: victron_ble
---

**Victron BLE** {% term integration %} 集成将支持**通过蓝牙即时读取**（蓝牙低功耗，即 BLE）的 [Victron Energy](https://www.victronenergy.com/) 设备接入 Home Assistant。

## 支持的设备

该集成支持以下 Victron 设备类型：

- **AC Charger**（Blue Smart IP22、Blue Smart IP65）
- **Battery Monitor**（SmartShunt、BMV 系列）
- **Battery Sense**
- **DC-DC Converter**（Orion TR Smart）
- **DC Energy Meter**
- **Inverter/Charger**（MultiPlus、Quattro、通过 VE.Bus 的 Inverter RS）
- **Lithium Superpack NG**
- **Lynx Smart BMS**
- **Orion XS**
- **Smart Battery Protect**
- **Smart Lithium**
- **Solar Charger**（SmartSolar、BlueSolar MPPT）

## 不支持的设备

以下设备类型尚不支持：

- **Inverter RS**（独立模式，非 VE.Bus 模式）
- **Multi RS**

如果您的设备通过 BLE 广播并带有 Victron 制造商数据，但不在上面的支持列表中，它可能会以仅带**信号强度**传感器的形式出现在 Home Assistant 中。这是因为该集成可以检测到任何 Victron BLE 设备，但只能从受支持的设备类型读取传感器数据。当添加对该设备类型的支持后，完整的传感器数据将变为可用。

{% include integrations/config_flow.md %}

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，Victron BLE 集成将自动发现设备。

## 添加设备

要配置已发现的设备，您需要提供该设备专属的加密密钥。

要获取加密密钥，请使用 VictronConnect 应用（[Android](https://play.google.com/store/apps/details?id=com.victronenergy.victronconnect)、[iOS](https://apps.apple.com/app/id943840744)、[Linux](https://www.victronenergy.com/support-and-downloads/software#victronconnect-app)、[macOS](https://apps.apple.com/app/id1084677271)、[Windows](https://www.victronenergy.com/support-and-downloads/software#victronconnect-app)）：

1. 安装 **VictronConnect** 应用，最好安装在您用于设置此集成的设备上，这样您就可以直接复制粘贴密钥。
2. 打开应用并与您的设备配对。
3. 从列表中选择您要监控的设备。
4. 要打开该设备的**设置**，请选择齿轮图标。
5. 打开菜单并选择 **Product Info**。
6. 向下滚动到 **Instant Readout via Bluetooth** 并启用该功能（如果尚未启用）。
7. 要显示加密密钥，请在 **Instant Readout Details** 旁边选择 **Show**。

## 故障排除

### 设备仅显示信号强度

如果您的设备出现在 Home Assistant 中但仅显示信号强度传感器，这可能意味着：

- **不支持的设备类型**：该设备类型尚不受集成支持。请参阅上面的[支持的设备](#supported-devices)列表。
- **加密密钥不正确**：密钥验证仅执行基本检查。如果密钥错误但通过了初始检查，集成将无法解密传感器数据。请尝试移除该设备，并使用 VictronConnect 应用中的正确加密密钥重新添加。

### 未发现设备

1. 确保在 VictronConnect 应用中为该设备启用了 **Instant Readout via Bluetooth**（请参阅上面的[添加设备](#adding-a-device)）。
2. 确保没有其他设备（例如运行 VictronConnect 的手机）正通过蓝牙主动连接到该设备，因为这可能会阻止 BLE 广播的发送。
3. 确保 [Bluetooth](/home-assistant/integrations/bluetooth) 集成已设置并正常工作。

## 数据更新

此集成订阅被动蓝牙更新，并将在收到更新时更新传感器。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
