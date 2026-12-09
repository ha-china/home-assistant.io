---
description: 通过原生 ESPHome API 支持 ESPHome 设备。
featured: true
ha_release: 0.85
ha_domain: esphome
---

## 概述

**ESPHome** {% term integration %} 集成允许 [ESPHome](https://esphome.io) 设备通过[原生 ESPHome API](https://esphome.io/components/api/) 直接连接到 Home Assistant。

ESPHome 是一个固件生成器和配置系统，能够将微控制器转变为完全可定制的智能家居设备。通过一个简单的 YAML 配置文件，ESPHome 允许用户定义传感器、执行器和外围设备等硬件组件。这些配置随后会被编译成自定义固件，并刷写到目标设备上。

### 主要特性

- **YAML 配置**：使用简洁直观的 YAML 语法指定硬件组件、传感器、执行器和集成。
- **自定义固件生成**：ESPHome 将提供的配置编译成高度优化的、针对特定设备的固件镜像，随时可以刷写到微控制器上。
- **无缝集成**：刷写完成后，ESPHome 设备可以通过 ESPHome 原生 API 与 Home Assistant 无缝集成。本文档页面重点介绍[原生 API](https://esphome.io/components/api/)，它允许设备直接与 Home Assistant 通信，实现实时自动化和监控。对于其他集成方式（如 MQTT 或 HTTP），请参阅 [ESPHome 文档](https://esphome.io/)的相关章节。

ESPHome 不仅支持 ESP 系列，还支持多种微控制器，包括：

- **ESP32**：一款功能强大的微控制器，具备 Wi-Fi 和蓝牙功能。
- **ESP8266**：一款支持 Wi-Fi 的低成本微控制器。
- **BK72xx**：博通集成（Beken）的一系列微控制器，常用于智能家居应用。
- **RP2040**：由 Raspberry Pi 开发的微控制器，以其灵活性和高性价比而闻名。
- **RTL87xx**：Realtek 的一系列微控制器，支持多种无线通信协议。

有关官方支持的微控制器和设备列表，请参阅 [ESPHome 设备数据库](https://devices.esphome.io/)。请注意，该数据库仅代表生态系统的一部分——许多其他设备和外围设备也受支持，但可能未出现在数据库中。

如需完整、即用型配置的灵感和示例，请查看 [ESPHome 现成项目](https://esphome.io/projects/)。其中包括代理（proxy），可以扩展 Home Assistant 的覆盖范围。更多详情，请参阅 [ESPHome 远程适配器（代理）](#about-esphome-remote-adapters-proxies)。

如果您在寻找预构建的解决方案，[Voice PE](/home-assistant/voice-pe/) 是一个很好的例子。它是一款由 ESPHome 驱动的预构建语音助手设备，提供了一种将语音控制集成到 Home Assistant 系统中的简便方式。许多预构建解决方案（如 Voice PE）都是开源且可定制的，让您可以灵活地根据需求进行调整。

有关配置不受支持或自定义设备的详细信息，请查阅官方 [ESPHome 文档](https://esphome.io/)，其中提供了在预配置设备之外扩展和自定义您的设置深入指南。

{% include integrations/config_flow.md %}

### 所需手动输入

要配置 ESPHome 设备，请输入以下信息：

{% configuration_basic %}

host:
  description: "ESPHome 设备的 IP 地址或主机名。<br> 如果设备是自动发现的，此项将预先填好。"
port:
  description: "ESPHome 原生 API 使用的端口（默认：6053）。<br> 如果设备是自动发现的，此项将预先填好。"
noise_psk:
  description: "用于加密的预共享密钥。<br> 这是一个 32 字节的 base64 编码字符串。如果未启用原生加密，请留空。"
password:
  description: "设备密码（已弃用）。<br> 请改用 Noise PSK（加密密钥）——密码支持将在未来的版本中移除。"

{% endconfiguration_basic %}

更多信息，请参阅 [ESPHome 原生 API 组件文档](https://esphome.io/components/api/)。

{% include integrations/option_flow.md %}

这些选项默认禁用且非必需——仅在特别需要时才设置。

{% configuration_basic %}
Allow the device to perform Home Assistant actions:
  description: "否/是 <br> 启用后，ESPHome 设备可以执行 Home Assistant 动作，例如调用服务或发送事件。仅在您信任该设备时才启用此选项。"
Subscribe to logs from the device:
  description: "否/是 <br> 启用后，设备将向 Home Assistant 发送日志，您可以在日志面板中查看。"
{% endconfiguration_basic %}

## 支持的设备

ESPHome {% term integration %} 集成适用于运行 ESPHome 固件并通过[原生 ESPHome API](https://esphome.io/components/api/) 公开其功能的设备。该 API 专为与 Home Assistant 紧密、高效的集成而设计，使 ESPHome 设备能够以**近实时**方式将更新直接推送到 Home Assistant。

## 关于 ESPHome 远程适配器（代理）

ESPHome 设备可以充当远程适配器，也称为代理（proxy）。它在您的设备所在位置接收信号或连接，并通过网络将其提供给 Home Assistant。这样，您就可以使用远离运行 Home Assistant 的系统的设备。

ESPHome 设备可以为以下集成提供功能：

- **蓝牙**集成：扩展 Home Assistant 的覆盖范围，使其能够看到并连接您家中各处的蓝牙设备。更多详情，请参阅[蓝牙](/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies)集成。
- **红外**集成：向红外控制的设备（如电视和空调）发送命令，并接收来自手持遥控器的信号。更多详情，请参阅[红外](/home-assistant/integrations/infrared/)集成。
- **射频**集成：向使用 sub-GHz 射频频段的设备（如遥控插座和灯串）发送命令，并接收来自手持遥控器和传感器等设备的信号。更多详情，请参阅[射频](/home-assistant/integrations/radio_frequency/)集成。
- **串口**集成：通过网络共享 ESPHome 设备的一个串口，使集成能够访问串口连接的设备，如 AV 功放或电表。更多详情，请参阅[串口代理](/home-assistant/connectivity/serial/#serial-proxy)。

将 ESPHome 设备添加到 Home Assistant 后，其代理功能即可供相关集成使用。您仍需配置使用该功能的集成，例如选择共享的串口。

要设置代理，请在 ESPHome 设备的配置中添加相应的组件：

- [蓝牙代理](https://esphome.io/components/bluetooth_proxy/)，它也有[现成项目](https://esphome.io/projects/?type=bluetooth)，可以从浏览器安装
- [红外和射频代理](https://esphome.io/components/ir_rf_proxy/)，它也有[现成项目](https://esphome.io/projects/?type=irrf)
- [串口代理](https://esphome.io/components/serial_proxy/)，它也有[现成项目](https://esphome.io/projects/?type=serial)

## 更新数据

Home Assistant 不是轮询传感器值或设备状态，而是使用原生 API 与每个 ESPHome 设备保持持久连接。这使得状态变化——例如温度传感器更新、按钮按下或二进制传感器触发——能够在发生时立即发送，从而降低延迟并提高自动化的响应速度。

### 其他技术细节

- **高效通信协议**：ESPHome 使用一种基于 TCP 的轻量级双向协议，专为微控制器优化。该协议在 [aioesphomeapi](https://github.com/esphome/aioesphomeapi) 中实现，这是 Home Assistant 用来处理与 ESPHome 设备实时通信的异步 Python 库。它支持低延迟更新和近乎即时的命令执行。
- **自动重连**：Home Assistant 与每个 ESPHome 设备保持持久连接，并在连接丢失时自动尝试重新连接。这包括对"嗜睡"或电池供电设备的支持，这些设备会定期从深度睡眠中唤醒。当此类设备上线时，Home Assistant 会快速重新建立连接——尤其是在 **mDNS**（多播 DNS）可用时——使设备无需静态 IP 或手动配置即可被发现和连接。

与传统的基于轮询的集成相比，这种实时行为可以实现快速、响应灵敏的自动化和流畅的用户体验。

## 支持的功能

### 实体

可用实体取决于每个设备的 ESPHome YAML 配置中定义的组件。这些实体通过[原生 API 组件](https://esphome.io/components/api/)公开。

### 在 Home Assistant 事件总线上触发事件

在 Home Assistant 中使用原生 API 时，您可以直接从 ESPHome 在 Home Assistant 事件总线上触发事件。更多详情，请参阅 [homeassistant.event 动作](https://esphome.io/components/api/#homeassistantevent-action)。

### 动作

每个设备都可以根据其 ESPHome YAML 配置定义 Home Assistant 动作。更多信息，请参阅[原生 API 组件](https://esphome.io/components/api/)文档中的[动作](https://esphome.io/components/api/#actions)部分。

### 从 Home Assistant 检索数据

ESPHome 可以使用[原生 API](https://esphome.io/components/api/) 和[用户自定义动作](https://esphome.io/components/api/#user-defined-actions)检索 Home Assistant 实体的状态。

### Home Assistant 动作

ESPHome 设备可以调用任何 [Home Assistant 动作](https://esphome.io/components/api/#homeassistantaction-action)。此功能对于新添加的设备默认未启用，但可以通过选项流程按设备启用。

### 标签扫描支持

[原生 API 组件](https://esphome.io/components/api/)还支持向 Home Assistant 发送标签扫描事件。更多信息，请参阅 [homeassistant.tag_scanned 动作](https://esphome.io/components/api/#homeassistanttag_scanned-action)。

### 蓝牙代理扫描模式

对于在较新固件上运行[蓝牙代理](https://esphome.io/components/bluetooth_proxy/)的 ESPHome 设备，您可以选择代理扫描蓝牙设备的方式。默认为**自动**，推荐用于大多数设置。要更改它，请在 {% my integrations title="**Settings** > **Devices & services**" %} 中打开该设备，选择**配置**，然后选择**蓝牙扫描模式**：

- **自动**：大部分时间被动监听，仅在设备或集成需要更多详细信息时短暂切换到主动扫描。与持续主动扫描相比，这可以节省蓝牙设备上约 95% 到 96% 的与扫描相关的电池消耗，同时仍能快速发现设备和更新。
- **主动**：持续向设备请求完整信息。更新最快，但会消耗您周围设备更多的电量。
- **被动**：仅监听；从不向设备请求额外信息。对您的设备电量消耗最少，但某些细节可能会缺失，因为某些集成需要主动扫描才能工作。

Home Assistant 首次连接到代理时，如果设备的 YAML 模式设置为被动，则遵循该模式；否则代理以**自动**模式启动。此后，保存在 Home Assistant 中的选择将接管运行模式，更改设备 YAML 中的 `bluetooth_proxy:` `mode:` 将不再影响运行模式。

### 语音定时器

支持 Assist 定时器的 ESPHome 语音卫星设备（如 [Home Assistant Voice Preview Edition](/home-assistant/voice-pe/)）会为其语音定时器公开一个[定时器列表](/home-assistant/integrations/timer_list/)实体。您可以通过[定时器列表卡片](/home-assistant/dashboards/timer-list/)或在自动化和脚本中查看活动定时器，并启动、暂停、增加时间或取消它们。

语音定时器仅保存在内存中。重新加载 ESPHome 集成会清除卫星设备上活动和暂停的定时器，Home Assistant 重启时定时器也会丢失。

## 实体命名和 ID

By default, Home Assistant shows each entity of an ESPHome device with the device name, followed by the entity name:

- The device name is the `friendly_name` from the `esphome:` block of the device configuration. If `friendly_name` isn't set, Home Assistant uses `name`.
- The entity name is the `name` of the component, such as a sensor.
- An entity without a name of its own, such as a component with `name: None`, is the main entity of the device. Home Assistant shows it with the device name only.

To keep names short, follow the [recommendations on entity naming](/home-assistant/docs/configuration/customizing-entities/#recommendations-on-entity-naming-and-related-elements).
Give the device a name for what it is, and set its location with the [`area`](https://esphome.io/components/esphome/#area-configuration) option instead of adding the room to the device name.
When Home Assistant first adds the device, it assigns the device to that area, and creates the area if it doesn't exist yet.
After that, you can change the area of the device in Home Assistant.

Home Assistant generates the entity ID of a new entity from the [entity ID format](/home-assistant/docs/configuration/customizing-entities/#changing-the-entity-id-format-for-new-entities).
By default, the entity ID of an entity on the ESPHome device combines the area, the device name, and the entity name.
Unicode characters are transliterated to their closest ASCII equivalents.

Example with `friendly_name` and `area` set:

```yaml
esphome:
  name: "desk"
  friendly_name: "Desk"
  area: "Living room"

sensor:
  name: "Temperature"
```

The device is assigned to the `Living room` area.
The entity is shown as `Desk Temperature`, and with the default entity ID format, its entity ID is `sensor.living_room_desk_temperature`.

未设置 `friendly_name` 的示例：

```yaml
esphome:
  name: "desk"
  area: "Living room"

sensor:
  name: "Temperature"
```

The entity is shown as `desk Temperature`, and with the default entity ID format, its entity ID is `sensor.living_room_desk_temperature`.

包含 Unicode 字符的示例：

```yaml
esphome:
  name: "klima"
  friendly_name: "Klíma"
  area: "Hálószoba"

sensor:
  name: "Árvíztűrő tükörfúrógép"
```

The entity is shown as `Klíma Árvíztűrő tükörfúrógép`, and with the default entity ID format, its entity ID is `sensor.haloszoba_klima_arvizturo_tukorfurogep`.
The Unicode characters are transliterated rather than replaced with underscores.

### Sub-devices

An ESPHome device can group its entities into [sub-devices](https://esphome.io/components/esphome/#sub-devices) with the `devices` option.
Home Assistant adds each sub-device as a device of its own, depending on its `relation`:

- `child`: The sub-device is a part of the ESPHome device, such as one zone of a controller. Home Assistant adds it as a [child device](/home-assistant/docs/configuration/customizing-entities/#parent-and-child-devices) of the ESPHome device. Its entities are shown with the name of the ESPHome device in front, unless the sub-device has its own area. The same applies to the default entity IDs of these entities.
- `via`: The sub-device is a separate device that Home Assistant reaches through the ESPHome device, such as a sensor connected over radio frequency. Home Assistant adds it as a separate device connected through the ESPHome device.

If you set `area_id` for a sub-device, Home Assistant assigns the sub-device to that area when it first adds it.

## 故障排除

### 查看实时日志

要对 ESPHome 设备进行故障排除，无论您使用的是 [**ESPHome Device Builder**](https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome&repository_url=https%3A%2F%2Fgithub.com%2Fesphome%2Fhome-assistant-addon) 还是 **ESPHome CLI**，都可以轻松查看实时日志。日志包含详细信息，例如 Wi-Fi 连接状态、错误和调试消息，可以帮助您识别和解决设备问题。

#### 使用 [**ESPHome Device Builder**](https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome&repository_url=https%3A%2F%2Fgithub.com%2Fesphome%2Fhome-assistant-addon)

1. 在 [**ESPHome Device Builder**](https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome&repository_url=https%3A%2F%2Fgithub.com%2Fesphome%2Fhome-assistant-addon) 应用中，找到您正在使用的设备。
2. 点击 **LOGS** 按钮打开日志视图。

#### 使用 **ESPHome CLI**

如果您使用的是 **ESPHome CLI**，请按照 [logs 命令](https://esphome.io/guides/cli/#logs-command)的说明访问日志。

### 从设备获取日志

如果您希望设备发送日志而无需您主动监控，请按照以下步骤操作：

1. 要让设备向 Home Assistant 发送日志，请在[选项流程](#options)中启用 `Subscribe to logs from the device`。
   - 这些日志将以等效级别记录在 `homeassistant.components.esphome` 日志记录器下。

2. 要调整日志级别，有两种选择：
    - 启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，
    - 或使用**设置** > **工具**中的[动作选项卡](/home-assistant/docs/tools/dev-tools/#actions-tab)调用 [`logger.set_level`](/home-assistant/integrations/logger/#action-set-level) 动作来指定所需的级别：

      ```yaml
      action: logger.set_level
      data:
        homeassistant.components.esphome: debug
      ```

## 重新配置和设备更换

此集成支持重新配置，即使在设备已经设置完成后，您也可以进行更改——例如更新 IP 地址。

### 名称冲突解决

如果 Home Assistant 检测到多个设备具有相同的[**名称**](https://esphome.io/components/esphome/#configuration-variables)，它将自动启动**名称冲突解决**。此过程旨在帮助您用新硬件无缝替换故障或退役的设备，同时根据需要保留您现有的配置。

此过程为您提供两个选项：

- **迁移**：将现有实体配置转移到新设备。这会保留您的所有设置、实体名称和历史记录。当您更换硬件但保留相同的 YAML 配置时，请使用此选项。
- **覆盖**：用新设备替换现有配置。
  **注意：** 这将**擦除旧设备的所有现有设置**，包括实体名称、自定义设置，历史记录也将丢失。仅当新设备完全不同且您不需要之前设置中的任何内容时才使用此选项。

{% tip %}
如果您在新设备上使用相同的 YAML 文件，请选择**迁移**。如果这是一个完全不同的设备（即使它共享相同的名称），**覆盖**是更安全的选择。
{% endtip %}

---

### 名称冲突解决的要求

要触发名称冲突解决，必须满足以下所有条件：

- 新设备必须运行 **ESPHome 2025.4.0 或更高版本**。
- 新设备必须使用相同的[**名称**](https://esphome.io/components/esphome/#configuration-variables)（而不仅仅是友好名称）。
- 原始（旧）设备必须处于**离线**状态。

---

### 如何触发名称冲突解决

您可以通过多种方式触发名称冲突解决：

- 连接具有相同名称和**静态 IP 地址**的新设备将自动启动修复流程。
- 使用 UI 中的**重新配置**选项指向托管同名设备的不同 IP。
- 配置使用相同名称的**新发现的设备**。
- 通过集成设置**手动添加**具有相同名称的设备。

## 已知限制

每个 ESPHome 设备必须有一个**唯一的名称**。此名称对于 mDNS 通告非常重要，可确保设备能够被正确发现、在上线或从深度睡眠中唤醒时（对于支持深度睡眠的设备）快速重新连接，并正确关联到 [**ESPHome Device Builder**](https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome&repository_url=https%3A%2F%2Fgithub.com%2Fesphome%2Fhome-assistant-addon) 应用。如果 mDNS 不可用，它对于 **DHCP 发现**也至关重要。

使用重复的名称可能导致连接问题、发现失败，以及集成和 Home Assistant 应用（以前称为附加组件）的意外行为。

## 移除集成

此集成遵循标准的集成移除流程；无需额外步骤。

{% include integrations/remove_device_service.md %}
