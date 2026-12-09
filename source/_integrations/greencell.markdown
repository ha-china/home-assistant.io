---
description: 关于如何在 Home Assistant 中使用 Greencell EVSE 集成的说明。
ha_release: 2026.7
ha_domain: greencell
---

**Greencell** {% term integration %} 集成可让你通过 MQTT 将 Greencell 电动汽车充电设备连接到 Home Assistant。它会监控设备状态并测量电压、电流和功率等电气参数，提供实时遥测数据和充电会话数据，用于仪表盘和自动化。你还可以从 Home Assistant 启动和停止充电。

## 支持的设备

目前，该集成仅支持 [HabuDen](https://greencell.global/habuden) 设备。

## 前提条件

- Greencell GC App
- Greencell GC 账户
- [已将设备添加到 Greencell App](#to-add-a-device-to-the-greencell-gc-app)
- [已在 Greencell App 中配置设备](#configure-your-device-using-the-gc-app)

## 将设备添加到 Greencell GC App

### 前提条件

- 该应用通过低功耗蓝牙（BLE）连接，因此在设置过程中请将手机靠近设备。

### 将设备添加到 Greencell GC App

添加设备的说明可在[官方安装指南（PDF）](https://docs.greencell.global/manuals/GC-HabuDen-Installation.pdf)中找到。请参阅从**第 24 页**开始的第 8 章。

## 使用 GC App 配置设备

### 前提条件

- 在将设备添加到 Home Assistant 中的 Greencell 集成之前，必须先[将其添加到 Greencell GC App](#adding-a-device-to-the-greencell-gc-app)
- 该应用通过低功耗蓝牙（BLE）连接，因此在设置过程中请将手机靠近设备。
- 设备配置并添加完成后，日常使用不再需要该应用。

### 使用 Greencell GC App 配置设备

1. 打开 GC App，确保设备已**添加到你的账户**。
2. 进入设备的**设置**（点击设备卡片右上角的齿轮图标）。
   应用会显示**设置**界面：

   ![高级设置菜单](/home-assistant/images/integrations/greencell/main_menu_screen_greencell_hass.jpeg)

3. 在**设置**中，打开 **Home Assistant**。
   如果设备从未添加到 Home Assistant，或该集成之前被禁用，你将看到默认界面：

   ![默认 Home Assistant 集成界面](/home-assistant/images/integrations/greencell/default_screen_greencell_hass.jpeg)

4. 通过开关启用该集成。然后点击**更改配置数据**以打开 MQTT 设置界面：

   ![设备配置界面](/home-assistant/images/integrations/greencell/device_configuration_screen_greencell_hass.jpeg)

5. 填写 MQTT 连接详情：

   - **MQTT 服务器地址** – 你的 MQTT 代理（broker）的主机名或 IP（例如 `mqtt.local` 或 `192.168.1.10`）。
   - **MQTT 代理端口** – 代理的 TCP 端口（例如 `1883`）。
   - **用户名** *（可选）* – 如果你的代理需要身份验证，则填写 MQTT 用户名。
   - **密码** *（可选）* – 上述用户的 MQTT 密码。

6. 点击**保存**。设备会存储设置并尝试连接到 MQTT 代理。
   应用会显示进度界面：

   ![等待连接界面](/home-assistant/images/integrations/greencell/waiting_for_connection_screen_greencell_hass.jpeg)

7. 连接结果

    - **已连接** – 设备已成功连接到 MQTT 代理。
    - **连接中 → 约 30 秒后出错** – 会显示以下情况之一：
    - **网络错误** – 设备无法连接到 MQTT 代理（地址/端口错误、代理宕机，或网络/防火墙问题）。
    - **身份验证错误** – 设备已连接到服务器，但身份验证失败（用户名/密码错误）。

{% include integrations/config_flow.md %}

## 集成模式

Greencell 提供三个与 Home Assistant 集成的级别，以满足不同用户的需求。要更改集成模式，请在 Greencell GC App 中打开 Home Assistant 设置。有关如何在应用中找到此设置，请参阅[配置章节](#to-configure-a-device-using-the-greencell-gc-app)。

- **DISABLE**：集成已禁用 – 设备不连接到 MQTT 代理，所有实体均被禁用。
- **READ**：只读 – 设备发送测量数据（电压、电流、功率）和状态，并忽略在相关主题上收到的命令，`QUERY` 命令除外。**充电**开关会显示充电状态，但你无法用它来启动或停止充电。
- **EXECUTE**：完全访问 – 设备发送测量数据，并响应在相关主题上收到的命令（`START`、`STOP`、`SET_CURRENT`、`QUERY`）。所有受支持的实体均已启用。

## 支持的功能

**Greencell** {% term integration %} 集成提供以下实体。

### 传感器

- **充电功率**：EVSE 的瞬时充电功率（W）。
- **L1 相电流**：L1 相的电流测量值（A）。
- **L2 相电流**：L2 相的电流测量值（A）。
- **L3 相电流**：L3 相的电流测量值（A）。
- **L1 相电压**：L1 相的电压测量值（V）。
- **L2 相电压**：L2 相的电压测量值（V）。
- **L3 相电压**：L3 相的电压测量值（V）。
- **EVSE 状态**：EVSE 的当前状态。可能的值：
  - `UNAVAILABLE`
  - `IDLE`
  - `CONNECTED`
  - `WAITING_FOR_CAR`
  - `CHARGING`
  - `FINISHED`
  - `ERROR_CAR`
  - `ERROR_EVSE`

### 开关

- **充电**：启动或停止充电。当设备正在充电或等待车辆开始充电时，开关处于开启状态。控制充电需要设备以 **EXECUTE** [集成模式](#integration-modes)运行。

## 将新设备添加到 Home Assistant

要将新设备添加到 Home Assistant，请按照以下步骤操作：

1. 将 Greencell 设备添加到 Greencell GC App，并以 **DISABLE** 以外的模式配置设备。
2. 通过 MQTT 集成将 MQTT 代理添加到 Home Assistant。
3. 设备应会被自动发现，并创建所有可用实体。

## 已知限制

该集成尚不支持设置充电电流。

## 故障排除

### 无法设置设备

#### 症状：“没有设备响应发现请求”

在尝试设置集成时，表单显示消息“没有设备响应发现请求”。

#### 描述

在 30 秒内没有设备响应 Greencell 集成发送的广播发现消息。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 确保设备已连接到 Wi-Fi 网络。
2. 确认设备已在 GC App 中配置，并且 Home Assistant 集成已启用。
3. 检查 MQTT 代理设置：
   - 地址/主机名和端口正确。
   - 凭据（用户名/密码）正确（如需要）。
4. 确认你的 HA 主机可以访问该代理（防火墙、Docker 网络、VLAN）。
5. 确保没有软件（防火墙/IPS）阻止对代理的访问。

### 我的设备不可用

#### 描述

配置成功后，设备停止上报并变为不可用。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 检查设备是否已通电。
2. 确保设备保持连接到 Wi-Fi（信号强度、AP 漫游）。
3. 在 GC App 中确认设备显示**已连接**，并且 HA 集成已启用。
4. 检查 MQTT 代理日志中的断开连接/身份验证失败情况，并确认设备正在发布主题。
5. 如果以上方法无效，请联系 Greencell 支持。

### 无法启动或停止充电

#### 症状：“设备不允许 Home Assistant 执行命令”

当你打开或关闭**充电**开关时，Home Assistant 显示消息“设备不允许 Home Assistant 执行命令。请在设备设置中启用它。”

#### 描述

设备以 **READ** [集成模式](#integration-modes)运行，因此会忽略来自 Home Assistant 的启动和停止命令。

#### 解决方法

在 Greencell GC App 中，打开 Home Assistant 设置并将集成模式更改为 **EXECUTE**。有关如何在应用中找到此设置，请参阅[配置章节](#to-configure-a-device-using-the-greencell-gc-app)。

### 我的设备显示“车辆错误”或“EVSE 错误”状态

#### 描述

设备状态传感器指示**车辆错误**或 **EVSE 错误**。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 检查你的车辆是否有报告的充电错误或通知。
2. 在 GC App 中，查看设备报告的具体错误。
3. 联系 Greencell 支持，并附上上述收集到的错误详情。

## 诊断

该集成提供诊断信息以帮助排除故障。要下载诊断数据：

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 Greencell 集成。
3. 打开三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**下载诊断数据**。

下载的文件包括设备当前运行的[集成模式](#integration-modes)，以及通过 MQTT 接收到的最新值：电流、电压、功率和 EVSE 状态。设备的序列号会被脱敏，显示为 `**REDACTED**`。

如果你就集成问题联系 Greencell 支持，请将此文件附在你的消息中。

## 移除集成

该集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

删除集成后，请前往制造商的应用，并从那里也移除 Home Assistant 集成。
