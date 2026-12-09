---
description: 集成 Shelly 设备
ha_release: 0.115
ha_domain: shelly
featured: true
---

将 [Shelly 设备](https://shelly.com)集成到 Home Assistant 中。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "Shelly 设备的主机名或 IP 地址。您可以在路由器中找到它。"
Port:
    description: "设备的自定义 TCP 端口。仅当设备通过 Shelly Range Extender 连接时才需要更改。"
Verify SSL:
    description: "通过 HTTPS（端口 443，Gen2+）连接时验证 SSL/TLS 证书。仅当设备使用的证书由您的 Home Assistant 实例信任的证书颁发机构签名时才启用此选项。"
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Bluetooth scanner mode:
  description: "选择 Shelly 扫描蓝牙设备的方式。<br> 大多数情况下推荐使用 **Auto**。Shelly 被动监听，仅在需要时短暂切换到主动扫描，可为您蓝牙设备节省约 95% 的扫描相关电量消耗，同时仍能快速发现设备和更新。<br> **Active** 持续向设备请求完整信息。更新最快，但会消耗您周围设备更多的电量。<br> **Passive** 仅监听，从不向设备请求额外信息。对您的设备电量消耗最少，但某些细节可能缺失，因为部分集成需要主动扫描才能工作。<br> **Disabled** 关闭 Shelly 蓝牙扫描器。"
{% endconfiguration_basic %}

## Shelly 设备世代

共有四个世代的设备，本集成支持所有世代。不同世代之间在设备配置方式以及实体和设备的命名上存在一些差异。

Shelly BLU 系列设备（例如 Shelly BLU H&T）不受支持；请使用 BTHome 集成将此类设备配置到 Home Assistant。例外情况是 Shelly BLU TRV，它可通过 Shelly BLU Gateway Gen3 或 Shelly IR Controller Gen4 由本集成支持。

## Shelly 增强安全性（Enhanced Security）

增强安全性是 Gen2+ 设备的 2.0.0 版固件功能，可启用符合欧盟无线电设备指令（RED）合规要求所需的额外安全措施。启用后，设备将使用 HTTPS 并强制安全通信。出厂预装 2.0.0+ 固件的设备已默认启用 HTTPS，使用由 Shelly 内部 PKI 签发的证书。升级到 2.0.0+ 固件的设备（出厂时并非预装该固件）没有出厂预置的证书，默认仅提供纯 HTTP 服务，因此您必须手动启用增强安全性并上传自己的证书才能启用 HTTPS。有关创建和安装证书的说明，请参阅[官方指南](https://shelly-api-docs.shelly.cloud/gen2/General/CustomHTTPSCertificates/)。增强安全性也可以在不上传 HTTPS 证书的情况下启用，从而保持与仅支持 HTTP 的第三方集成的兼容性。

Shelly 集成会自动检测设备上是否配置了 HTTPS，并始终通过端口 443 使用 HTTPS 与该设备通信。如果您上传了由您的 Home Assistant 实例信任的证书颁发机构签名的证书，请启用 **Verify SSL**；否则请保持禁用。

## 数据更新

Shelly 设备会在设备所有主要功能发生变化时向 Home Assistant 推送更新。为了使推送更新正常工作，某些设备需要额外配置：

### Shelly 设备配置（第 1 代）

第 1 代设备使用 `CoIoT` 协议与集成通信。必须在设备设置中启用 `CoIoT`。导航到 Shelly 设备的本地 IP 地址，进入 **Internet & Security** > **ADVANCED - DEVELOPER SETTINGS**，并勾选 **Enable CoIoT**。

我们建议使用 `unicast` 进行通信。要启用此功能，请在 **CoIoT peer** 字段中输入 Home Assistant 服务器的本地 IP 地址和端口 `5683`，然后点击 **SAVE** 按钮。**对于电池供电的设备这是必须的**（即使通过 USB 供电）。更改 **CoIoT peer** 后，需要手动重启 Shelly 设备。

如果来自该设备的推送更新未到达 Home Assistant 服务器，Home Assistant 将为该 Shelly 设备显示修复问题。

以下列表可帮助您诊断和解决问题：

- 检查您的 Shelly 设备是否正确配置了 `CoIoT peer`。
- 如果在设备的网页面板中找不到 `CoIoT peer` 设置，则设备可能使用的是非常旧的固件版本，您应将其更新到当前版本。
- 如果 Shelly 设备与 Home Assistant 服务器位于不同的子网中，您应确保这些子网之间在 `UDP` 端口 `5683` 上可以通信。
- 如果 Home Assistant 作为虚拟机或服务运行在 Home Assistant OS 以外的操作系统上，您应在设备的防火墙上打开 `UDP` 端口 `5683`，并/或确保来自该端口的通信被重定向到 Home Assistant 服务。
- 推送更新缺失可能与 WiFi 网络覆盖范围有关。如果使用具有多个接入点的 WiFi 网络，请启用 **Internet & Security** >> **WiFi Client AP Roaming** 选项。考虑将 Shelly 设备移近 WiFi 接入点。考虑添加另一个 WiFi 接入点，以改善与设备的连接质量。
- 如果您认为您的 Shelly 设备工作正常，且不想更改网络/配置，可以忽略该修复问题。但您必须知道，这意味着您放弃了在 Home Assistant 中使用第一代 Shelly 设备的最佳体验。

### Shelly 设备配置（第 2 代及以后）

第 2 代及以后的设备使用 `RPC` 协议与 Home Assistant 通信。默认情况下无需额外配置。

**仅电池供电的设备**（即使通过 USB 供电）可能需要手动配置出站 WebSocket，如果 Home Assistant 无法正确确定您实例的内部 URL，或者出站 WebSocket 之前是为另一个 Home Assistant 实例配置的。在这种情况下，导航到 Shelly 设备的本地 IP 地址，进入 **Settings** > **Connectivity** > **Outbound WebSocket**，并选择 **Enable Outbound WebSocket**。在 **Server** 下输入以下地址：

`ws://` + `Home_Assistant_local_ip_address:Port` + `/api/shelly/ws`（例如：`ws://192.168.1.100:8123/api/shelly/ws`），点击 **Apply** 保存设置。
如果您的安装配置为使用 SSL 加密（带证书的 HTTP**S**），则还需要在 WebSocket 协议中添加一个 `s`，使其变为 `wss://`（例如：`wss://192.168.1.100:8123/api/shelly/ws`）。

{% note %}
集成直接与设备通信；无需云连接。
{% endnote %}

### 从设备轮询数据的 Shelly 实体（第 1 代）

以下默认禁用的实体每 60 秒{% term polling poll %}一次设备数据：

- 云连接传感器
- RSSI 传感器
- 运行时间传感器
- 固件更新

### 从设备轮询数据的 Shelly 实体（第 2 代及以后）

以下默认禁用的实体每 60 秒{% term polling poll %}一次设备数据：

- 设备温度传感器
- RSSI 传感器
- 运行时间传感器

## 蓝牙支持

Shelly Gen 2 及更新设备（电池供电型号除外）可以充当蓝牙代理，转发广播数据。您可以通过设备的选项流程启用主动或被动监听。

{% tip %}
Shelly 设备**不**支持代理主动（GATT）连接。
{% endtip %}

更多详情，请参阅[蓝牙集成](/home-assistant/integrations/bluetooth)中的[远程适配器](/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies)。

## Range Extender 支持

非电池供电的 Shelly 第 2 代及以后设备可以充当 Range Extender。
相同世代的设备可以通过这些 Range Extender 进行配置，在配置流程中指定自定义 TCP 端口。
目前，主设备仅支持静态 IP 或 DHCP 保留 IP。

## 实体命名（第 1 代）

如果设备只有一个继电器（通道）或没有继电器，集成将使用以下策略为其设备和实体命名：

- 如果设备中设置了 `Device Name`，集成将使用它生成设备名称和实体名称。
- 如果未设置 `Device Name`，集成将使用 `Device ID` 生成设备名称和实体名称。

如果设备有多个继电器，集成会为每个继电器（通道）创建一个子设备。多通道灯具（如白色模式下的 Shelly RGBW2）以及电能表通道也是如此。子设备是父设备的一部分，例如多继电器开关中的一个继电器。子设备共享父设备的型号和固件，并跟随其所在区域，除非您为它们分配自己的区域。如果设备不在区域中，子设备的实体 ID 将以父设备名称开头。集成使用以下策略为设备和实体命名：

- 如果设备中设置了 `Device Name`，集成将使用它生成父设备名称和分配给父设备的实体名称。
- 如果未设置 `Device Name`，集成将使用 `Device ID` 生成父设备名称和分配给父设备的实体名称。
- 如果设备中设置了 `Channel Name`，集成将使用它生成子设备名称和分配给该子设备（通道/继电器）的实体名称。
- 如果设备中未设置 `Channel Name`，集成将使用通道/继电器编号（例如 `Channel 1`）生成子设备名称和分配给该子设备（通道/继电器）的实体名称。在 Shelly 3EM 上，子设备以相位命名，例如 `Phase A`。

示例：

| Device Name | Channel Name   | Parent Device Name    | Child Device Name | Entity Name    | Entity ID                                     |
| ----------- | -------------- | --------------------- | ----------------- | -------------- | --------------------------------------------- |
| `Not set`   | `Not Set`      | shellyswitch25-ABC123 | Channel 1         | Channel 1      | `switch.shellyswitch25_abc123_channel_1`      |
| `Not set`   | Kids Room Bulb | shellyswitch25-ABC123 | Kids Room Bulb    | Kids Room Bulb | `switch.shellyswitch25_abc123_kids_room_bulb` |
| Kitchen     | `Not Set`      | Kitchen               | Channel 1         | Channel 1      | `switch.kitchen_channel_1`                    |
| Bedroom     | Round Bulb     | Bedroom               | Round Bulb        | Round Bulb     | `switch.bedroom_round_bulb`                   |

名称可在设备网页上设置：

- 设备名称可在 **Settings** >> **DEVICE NAME** 中设置
- 单通道设备的通道名称可在 **Settings** >> **CHANNEL NAME** 中设置
- 多通道设备的通道名称可在选择通道后，点击通道名称，在 **Settings** >> **CHANNEL NAME** 中设置

## 实体命名（第 2 代及以后）

如果设备只有一个继电器（通道）或没有继电器，集成将使用以下策略为其设备和实体命名：

- 如果设备中设置了 `Device Name`，集成将使用它生成设备名称和实体名称。
- 如果未设置 `Device Name`，集成将使用 `Device ID` 生成设备名称和实体名称。
- 如果设备中设置了 `Channel Name`，集成会将其作为后缀添加到实体名称中。

示例：

| Device Name | Channel Name   | Integration Device Name | Entity Name                           |
| ----------- | -------------- | ----------------------- | ------------------------------------- |
| `Not set`   | `Not Set`      | shelly1g3-aabbccddeeff  | shelly1g3-aabbccddeeff                |
| `Not set`   | Kids Room Bulb | shelly1g3-aabbccddeeff  | shelly1g3-aabbccddeeff Kids Room Bulb |
| Kitchen     | `Not Set`      | Kitchen                 | Kitchen                               |
| Bedroom     | Round Bulb     | Bedroom                 | Bedroom Round Bulb                    |

如果设备有多个继电器，集成会为每个继电器（通道）创建一个子设备。其他多通道组件也是如此，例如卷帘、灯具、电能表、电能表相位和灌溉区域。子设备是父设备的一部分，例如插线板上的一个输出。子设备共享父设备的型号和固件，并跟随其所在区域，除非您为它们分配自己的区域。如果设备不在区域中，子设备的实体 ID 将以父设备名称开头。集成使用以下策略为设备和实体命名：

- 如果设备中设置了 `Device Name`，集成将使用它生成父设备名称和分配给父设备的实体名称。
- 如果未设置 `Device Name`，集成将使用 `Device ID` 生成父设备名称和分配给父设备的实体名称。
- 如果设备中设置了 `Channel Name`，集成将使用它生成子设备名称和分配给该子设备（通道/继电器）的实体名称。
- 如果设备中未设置 `Channel Name`，集成将使用组件类型和通道编号（例如 `Output 0`）生成子设备名称和分配给该子设备（通道/继电器）的实体名称。
- 电能表相位始终以相位命名，例如 `Phase A`，即使在设备中为电能表设置了名称。

示例：

| Device Name | Channel Name   | Parent Device Name       | Child Device Name | Entity Name    | Entity ID                                        |
| ----------- | -------------- | ------------------------ | ----------------- | -------------- | ------------------------------------------------ |
| `Not set`   | `Not Set`      | shelly2pmg3-aabbccddeeff | Output 0          | Output 0       | `switch.shelly2pmg3_aabbccddeeff_output_0`       |
| `Not set`   | Kids Room Bulb | shelly2pmg3-aabbccddeeff | Kids Room Bulb    | Kids Room Bulb | `switch.shelly2pmg3_aabbccddeeff_kids_room_bulb` |
| Kitchen     | `Not Set`      | Kitchen                  | Output 0          | Output 0       | `switch.kitchen_output_0`                        |
| Bedroom     | Round Bulb     | Bedroom                  | Round Bulb        | Round Bulb     | `switch.bedroom_round_bulb`                      |

集成还会为每个 IR 设备创建一个子设备，即使只有一个。子设备以 IR 设备命名，如果 IR 设备没有名称，则命名为 `IR Device` 加上其 ID。

{% note %}
Shelly BLU TRV 设备不是子设备。BLU TRV 是一个独立的物理设备，Home Assistant 通过 Shelly BLU Gateway Gen3 或 Shelly IR Controller Gen4 访问它。集成将其创建为通过该 Shelly 设备连接的子设备。与子设备不同，BLU TRV 拥有自己的型号和固件，并且不会继承其所连接的 Shelly 设备的区域。
{% endnote %}

## 卷帘实体
Shelly 2PM Gen3 支持 `cover` 实体的 `tilt`。要启用此功能，您需要配置设备：

- 将设备配置文件更改为 `Cover`（**Settings** > **Device profile**）
- 校准卷帘（**Home** > **Cover** > **Calibration** > **Start**）
- 启用并配置 **Slat control**（**Home** > **Cover** > **Slat control**）

要通过单条命令将卷帘及其倾斜角度移动到目标位置，请使用 [**Set cover position and tilt**](/home-assistant/actions/shelly.set_cover_position_and_tilt/) 动作。

## 风扇实体

带有风扇组件的第二代及更新设备会创建一个 `fan` 实体。

风扇实体允许您打开或关闭风扇，并以百分比设置其速度。它还有两种预设模式：

- **Manual**：您自己控制风扇，通过打开或关闭风扇并设置速度。
- **Auto**：设备自动控制风扇。

从 Home Assistant 打开或关闭风扇，或设置速度，会将其切换到 **Manual** 模式。要让设备重新控制风扇，请选择 **Auto** 预设模式。当您从 **Auto** 切换到 **Manual** 时，风扇会保持当前的开关状态和速度，直到您进行更改。

该集成还会为风扇创建以下实体：

- **Boost**：一个 `switch` 实体，用于打开或关闭设备的增强功能。仅在风扇处于 **Auto** 模式时可用。
- **Illuminance level**：一个 `sensor` 实体，具有 **Dark**、**Twilight** 和 **Bright** 状态。
- **Humidity level**：一个 `sensor` 实体，具有 **Low**、**Medium**、**High** 和 **Very high** 状态。
- **Energy**：一个 `sensor` 实体，显示风扇消耗的总能量，默认单位为 kWh。

## 二进制输入传感器

### 二进制输入传感器（第一代）

根据设备按钮类型的配置方式，集成会创建与这些输入对应的二进制传感器。当按钮类型为 `momentary` 或 `momentary_on_release` 时，不会创建二进制传感器；对于这些类型，您需要在自动化中使用事件。

### 二进制输入传感器（第二代及更新）

对于第二代及更新的硬件，可以选择设备的输入连接的是按钮还是开关。仅当 **Input Mode** 设置为 `Switch` 时才会创建二进制传感器。当 **Input Mode** 设置为 `Button` 时，您需要在自动化中使用事件。

## 输入锁定

带有物理输入的第二代及更新设备提供一个 **Input lock** 开关。当它开启时，设备会忽略对其物理输入的所有更改。输出仍然可以从 Home Assistant、Shelly 应用和自动化中进行控制。

该开关会为每个支持此功能的开关或卷帘通道创建。此实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。在 Shelly 应用或网页界面中所做的更改也会反映到 Home Assistant 中。

## 开关使用计数器

报告使用计数器的第二代及更新开关通道会获得以下诊断传感器：

- **Total runtime**：输出已开启的时长。
- **Switching cycles**：输出被开启的次数。
- **Runtime above power threshold**：输出在功率高于设备上设置的阈值时保持开启的时长。

运行时长传感器默认以小时显示。集成只会创建设备固件报告的传感器。这些实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

## 插座和插排的 LED 模式

带有 LED 设置的第二代及更新插座和插排提供一个 **LED mode** 选择实体。使用它来选择 LED 显示的内容：

- **Power consumption**：LED 显示功耗。
- **Switch state**：LED 显示输出是开启还是关闭。
- **Off**：LED 关闭。

在 Shelly 应用或网页界面中所做的更改会反映到 Home Assistant 中，无需重新加载设备。

## 媒体播放器实体

固件版本为 2.2 或更新版本的 Wall Display 设备可以用作媒体播放器。集成会为它们创建媒体播放器实体。

Wall Display 媒体播放器可以播放以下音频格式：

- 上传到 Wall Display 媒体库的本地音频文件
- 添加到您收藏夹的网络电台

这些音频文件和您收藏的电台在 Home Assistant 媒体浏览器中可见。

### 使用 `media_player.play_media` 动作播放媒体

此动作将开始播放 ID 为 `2` 的您收藏的电台：

```yaml
action: media_player.play_media
data:
  media:
    media_content_id: 2
    media_content_type: radio
target:
  entity_id: media_player.shelly_wall_display
```

此动作将开始播放 ID 为 `15` 的您的音频文件：

```yaml
action: media_player.play_media
data:
  media:
    media_content_id: 15
    media_content_type: audio
target:
  entity_id: media_player.shelly_wall_display
```

## Wall Display 亮度

固件版本为 2.6.2 或更新版本的 Wall Display 设备提供用于控制屏幕亮度的实体：

- **Auto display brightness** 开关：开启时，设备会根据环境光线自动调节亮度。
- **Display brightness**（0–100%）：自动亮度关闭时的屏幕亮度。当自动亮度开启时，此实体不可用，因为设备会自行设置亮度。
- **Minimum auto display brightness**（1–50%）：自动亮度使用的最低亮度。此实体仅在设备报告支持该功能时可用。

## 事件实体

### 事件实体（第一代）

如果连接到设备的开关的 **BUTTON TYPE** 设置为 `Momentary` 或 `Detached Switch`，集成会为该开关创建一个事件实体。您可以在自动化中使用此实体。

### 事件实体（第二代及更新）

如果连接到设备的开关的 **Input Mode** 设置为 `Button`，集成会为该开关创建一个事件实体。您可以在自动化中使用此实体。

每个使用 [Shelly.emitEvent()](https://shelly-api-docs.shelly.cloud/gen2/Scripts/ShellyScriptLanguageFeatures#shellyemitevent) 生成事件的脚本也会获得一个对应的事件实体。此实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。更改脚本后，需要手动重新加载设备，新的事件类型才会显示。

{% note %}
为避免启动时间增加，脚本仅下载并分析前 5 KB。如果您的脚本超过 5 KB，请将事件发送函数放在开头，以确保它被处理。
{% endnote %}

例如，以下脚本会在设备上的输入（按钮或开关）每次发生变化时发送一个事件。

```javascript
// Example shelly script
function eventHandler(event, userdata) {
  if (
    typeof event.component === "string" &&
    event.component.substring(0, 5) === "input"
  ) {
    let id = Number(event.component.substring(6));
    Shelly.emitEvent("input_event", { id: id });
  }
}
Shelly.addEventHandler(eventHandler);
```

## 事件

当开关被使用时，如果满足以下条件，集成会以 `shelly.click` 类型触发事件：
- 连接到设备的开关的 **BUTTON TYPE** 设置为 `Momentary` 或 `Detached Switch` —— 适用于第一代设备。
- 连接到设备的开关的 **Input Mode** 设置为 `Button` —— 适用于第二代及更新设备。

您可以在自动化中使用这些事件。

此外，有些设备不会为按钮/开关添加实体。例如，Shelly Button1 只有一个电池电量实体，没有按钮本身的实体。要基于按钮按压触发自动化，请使用 `shelly.click` 事件。

### 监听事件

您可以在[工具](/home-assistant/docs/tools/dev-tools/)的 **Events** 标签页中订阅 `shelly.click` 事件类型，以查看事件数据 JSON，从而找到在自动化中使用的正确参数。例如，当您按下 Shelly Button1 时，`shelly.click` 返回的事件数据 JSON 类似于以下内容。

```json
Event 0 fired 9:53 AM:
{
    "event_type": "shelly.click",
    "data": {
        "device_id": "e09c64a22553484d804353ef97f6fcd6",
        "device": "shellybutton1-A4C12A45174",
        "channel": 1,
        "click_type": "single",
        "generation": 1
    },
    "origin": "LOCAL",
    "time_fired": "2021-04-28T08:53:12.755729+00:00",
    "context": {
        "id": "e0f379706563aaa0c2c1fda5174b5a0e",
        "parent_id": null,
        "user_id": null
    }
}
```

`generation` 值表示作为事件来源的设备的代数。

### 自动化

创建自动化最简单的方法是使用 Home Assistant 自动化编辑器。例如，要设置一个由特定 Shelly Button1 双击触发的自动化：

1. 在自动化的触发器部分，将触发器类型设置为 `Device`。
2. 在设备下拉菜单中，找到 Shelly Button1。
3. 在触发器下拉菜单中，选择 `Button double clicked`。
4. 设置任意条件和动作以完成您的自动化。

您也可以使用 YAML 创建自动化，例如：

```yaml
- alias: "Toggle living room light"
  triggers:
    - trigger: event
      event_type: shelly.click
      event_data:
        device: shellyswitch25-AABBCC
        channel: 1
        click_type: single
  actions:
    - action: light.toggle
      target:
        entity_id: light.living_room

- alias: "Toggle living room lamp"
  triggers:
    - trigger: event
      event_type: shelly.click
      event_data:
        device: shellyswitch25-AABBCC
        channel: 2
        click_type: long
  actions:
    - action: light.toggle
      target:
        entity_id: light.lamp_living_room
```

### `click_type` 的可能值

| Shelly 输入事件 | Click Type    |
| ------------------ | ------------- |
| `S`                | `single`      |
| `SS`               | `double`      |
| `SSS`              | `triple`      |
| `L`                | `long`        |
| `SL`               | `single_long` |
| `LS`               | `long_single` |

第二代和第三代设备使用 `btn_down`、`btn_up`、`single_push`、`double_push`、`triple_push` 和 `long_push` 作为 `click_type`。

{% note %}
并非所有设备都支持所有输入事件。您可以在 [Shelly API Reference](https://shelly-api-docs.shelly.cloud/) 网站上查看您的设备支持哪些类型的 Shelly 输入事件。
{% endnote %}

## 电器类型（第一代）

Shelly 设备继电器默认作为 `switch` 实体添加到 Home Assistant。如果设备 WebUI 中 **Settings** >> **APPLIANCE TYPE** 的值设置为 `light`，继电器可以作为 `light` 实体添加。

## 用电类型（第二代及更新）

Shelly 设备继电器默认作为 `switch` 实体添加到 Home Assistant。如果设备 WebUI 中 **EXTERNAL CONSUMPTION TYPE** 的值设置为 `light`，继电器可以作为 `light` 实体添加。

## 灯光过渡

支持灯光过渡的 Shelly 灯具：

- Shelly Bulb RGBW
- Shelly DUO
- Shelly Dimmer
- Shelly Dimmer 2
- Shelly RGBW2
- Shelly Vintage

{% note %}
固件将过渡时间限制为 5 秒。
{% endnote %}

## 设备动作

该集成提供可通过配置按钮触发的设备动作。

### OTA 固件更新

触发设备 OTA 固件更新。

#### 更新实体

- 固件更新
  - 触发 OTA 固件更新过程，更新到最新稳定版本
- Beta 固件更新（_默认禁用_）
  - 触发 OTA 固件更新过程，更新到最新 beta 版本

### 重启

触发设备重启。

#### 按钮

- Reboot
  - 触发重启

{% include integrations/actions.md %}

## Shelly 摄像头

该集成为每个可用的流创建一个摄像头实体。流 1 默认禁用。

该集成使用 <abbr title="real-time streaming protocol">RTSP</abbr> 流。要使用它们，请在设备网页面板的 **Camera** > **Settings** 下启用 **RTSP Streaming**。

### 浏览录像和快照

您可以在 Home Assistant 媒体浏览器中浏览保存在摄像头存储上的录像和快照，并从那里播放或查看它们。

1. 在侧边栏中，转到 {% my media_browser title="**Media**" %}。
2. 选择 **Shelly**，然后选择您的摄像头。
3. 选择一个视频或图像进行播放或查看。要在浏览器中查看，请选择 **Web browser** 作为播放器。更多详情，请参阅[浏览您的媒体](/home-assistant/integrations/media_source/#browsing-your-media)。

每个摄像头显示为一个以设备命名的文件夹。只有当设备报告其存储（例如 microSD 卡）已挂载并就绪时，才会列出该摄像头。

文件夹中列出视频（录像）和图像（快照），最新的排在最前面。它最多显示最近的 500 个项目，如果设备提供缩略图则会显示缩略图。

每个项目的标题显示 Home Assistant 时区的日期和时间、设备报告的触发事件，以及设备报告时的持续时间（以秒为单位）。例如，`2025-06-15 15:13:40 - motion_detected - 5s`。没有触发事件的项目显示 `manual`。

如果 Home Assistant 无法读取存储，媒体浏览器会显示错误 "Storage unavailable for"，后跟设备名称。

## Shelly 断路器

Shelly 断路器会创建一个 `switch` 实体，让您可以控制断路器。当设备的安全开关被锁定时，此实体显示为 `unavailable`。

该集成还会创建两个二进制传感器：

- 安全开关锁定状态。锁定时，设备无法被远程控制。
- 输出状态。

## Shelly IR Controller Gen4

[Shelly IR Controller Gen4](https://kb.shelly.cloud/knowledge-base/shelly-ir-controller-gen4) 发送红外（IR）信号以控制电视、空调和音响系统等电器。
它还可以从您现有的手持遥控器学习红外代码。

### IR 设备和 IR 代码

在 Shelly 应用或设备的网页界面中，您可以添加 IR 设备（例如电视），并为每个设备存储 IR 代码。
集成会为每个 IR 设备创建一个子设备，并为该 IR 设备存储的每个 IR 代码创建一个 `button` 实体。
按下按钮会将 IR 代码发送到您的电器。

当您在 Shelly 设备上添加、重命名或删除 IR 设备或 IR 代码时，Home Assistant 会自动更新子设备和按钮。

### 红外实体

该集成还会为 Shelly IR Controller Gen4 创建红外实体：

- **Infrared emitter**：允许其他集成通过 Shelly 设备发送 IR 命令。
- **Infrared receiver**：允许其他集成接收 Shelly 设备拾取的 IR 信号，例如来自手持遥控器的信号。

借助这些实体，您可以将 Shelly IR Controller Gen4 用作[红外遥控适配器](/home-assistant/connectivity/infrared/#infrared-remote-adapters)，供控制红外设备的集成使用，例如 [LG Infrared](/home-assistant/integrations/lg_infrared/) 或 [Samsung Infrared](/home-assistant/integrations/samsung_infrared/)。
更多详情，请参阅 [Infrared](/home-assistant/integrations/infrared/) 集成。

**Infrared receiver** 实体仅在 Shelly 设备上启用 RAW 接收时才会创建。
如果 RAW 接收被禁用且设备运行最新固件，Home Assistant 会为该设备显示一个修复问题。
要从 Home Assistant 启用 RAW 接收，请打开修复问题并选择 **Enable RAW receive**。

## Shelly 温控阀（TRV）

Shelly TRV 生成 2 个可用于控制设备行为的实体：`climate` 和 `number`。
前者允许指定温度，后者用于指定阀门位置的百分比。

**注意**：如果您更改了阀门位置，自动温度控制将被禁用。
一旦您更改温度，它将重新启用。

## 带阀门附加组件的 Shelly Gas
如果您将阀门加载项连接到 Shelly Gas，该集成将为阀门创建两个实体。`valve` 实体允许您控制阀门，`sensor` 实体显示阀门的精确状态。

## CoAP 端口（第 1 代）

在某些情况下，可能需要自定义 Home Assistant 实例监听的 CoAP UDP 端口（默认：`5683`）。

要更改它，请将以下键添加到您的 {% term "`configuration.yaml`" %}：

```yaml
# Example configuration.yaml entry
shelly:
  coap_port: 12345
```

## 虚拟组件

Shelly 第 2 代设备（固件为 1.4.0 或更高版本的 Pro 型号）和第 3 代设备（固件为 1.2.0 或更高版本）允许创建虚拟组件。虚拟组件是一组特殊的组件，它们最初并不存在于设备上，而是由用户动态创建以与 Shelly 脚本交互。您可以在设备 Web 面板的 **Components** 部分将虚拟组件添加到设备配置中。

该集成支持以下虚拟组件：

- `toggle` 模式的 `boolean`，会为其创建一个 `switch` 平台实体
- `label` 模式的 `boolean`，会为其创建一个 `binary_sensor` 平台实体
- `button` 模式的 `button`，会为其创建一个 `button` 平台实体
- `dropdown` 模式的 `enum`，会为其创建一个 `select` 平台实体
- `label` 模式的 `enum`，会为其创建一个 `sensor` 平台实体
- `field` 模式的 `number`，会为其创建一个 `box` 模式的 `number` 平台实体
- `slider` 模式的 `number`，会为其创建一个 `slider` 模式的 `number` 平台实体
- `label` 模式的 `number`，会为其创建一个 `sensor` 平台实体
- `field` 模式的 `text`，会为其创建一个 `text` 平台实体
- `label` 模式的 `text`，会为其创建一个 `sensor` 平台实体

## 脚本（第 2 代及更高版本）

对于每个设备脚本，该集成都会创建一个 `switch` 实体，允许您控制该脚本。这些实体默认处于禁用状态。

## 附加信息

Shelly 设备依赖 [SNTP](https://en.wikipedia.org/wiki/Network_Time_Protocol#SNTP) 来实现功率测量等功能。
请从设备 Web UI 检查所配置的服务器是否可访问。

## 故障排除

### 收集调试日志

1. [启用调试日志记录](/home-assistant/docs/configuration/troubleshooting/#enabling-debug-logging)。
2. 采取必要的步骤/操作来重现该问题。
3. [禁用调试日志记录并下载日志](/home-assistant/docs/configuration/troubleshooting/#disable-debug-logging-and-download-logs)。

{% details "Unsupported firmware" %}

### 症状："Unsupported firmware for device"

Home Assistant 显示一个名为 **Unsupported firmware for device** 的修复问题，后跟设备名称。您可以在 {% my repairs title="**Settings** > **System** > **Repairs**" %} 中找到它。

#### 描述

每个 Shelly 型号都需要最低固件版本才能与 Home Assistant 配合使用，而您的设备运行的是较旧的固件。

- 对于始终在线的设备，该集成仅创建固件更新实体。
- 对于电池供电的设备，在固件更新之前，实体不会接收新数据。

#### 解决方法

- 对于始终在线的设备，打开该修复问题并选择 **Submit**。设备将更新到最新的稳定固件。如果设备未提供更新，请检查它是否可以访问互联网，包括其网关、DNS 服务器和时间设置，然后重启设备。
- 电池供电的设备大部分时间处于休眠状态，因此 Home Assistant 无法为它们启动更新。请从 Shelly 应用或设备的 Web 界面更新固件。

在设备运行受支持的固件后，该集成会自动完成设备设置并创建所有实体。您无需执行任何其他操作。

{% enddetails %}

## 已知问题和限制

- 第 1 代设备仅支持固件 1.9 及更高版本
- 第 2 代设备仅支持固件 1.0 及更高版本
- 以下第 1 代设备仅支持固件 1.11 及更高版本（由于 API 不兼容）：
  - Shelly DUO
  - Shelly Bulb RGBW
  - Shelly Dimmer
  - Shelly Dimmer 2
  - Shelly RGBW2
  - Shelly Vintage
- 不支持第 1 代的 Shelly 4Pro 和 Shelly Sense（基于旧 CoAP v1 协议的设备）。
- 不支持 Shelly AZ H&T（该设备不支持 Outbound WebSocket，而这是与集成进行实时通信所必需的）。
- 在设置之前，必须通过按下设备上的按钮来唤醒电池供电的设备。
- 对于电池供电的设备，`update` 平台实体仅告知固件更新的可用性，但无法触发更新过程。
- 无法对属于电池供电设备的实体使用 `homeassistant.update_entity` 动作，因为这些设备大部分时间处于休眠状态（离线）。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
