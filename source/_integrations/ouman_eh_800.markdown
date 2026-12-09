---
description: 有关如何将 Ouman EH-800 供暖控制器与 Home Assistant 集成的说明。
ha_release: 2026.6
ha_domain: ouman_eh_800
related:
  - url: https://ouman.fi/en/product/ouman-eh-800-and-eh-800b/
    title: Ouman EH-800 制造商网站
  - url: https://ouman.fi/wp-content/uploads/2022/04/XM1054B-N-00.pdf
    title: Ouman EH-800 用户手册
---

**Ouman EH-800** {% term integration %} 集成将 [Ouman EH-800](https://ouman.fi/en/product/ouman-eh-800-and-eh-800b/) 供暖控制器与 Home Assistant 集成。它允许您通过本地网络直接从 Home Assistant 监控和控制您的 EH-800 设备。

Ouman EH-800 是一款用于水暖中央供暖系统的供暖控制器。它支持最多两个供暖回路（H1 和 H2），并根据室外温度使用控制曲线。

## 支持的设备

以下设备受此集成支持：

- **Ouman EH-800**

Ouman EH-800B **不受支持**，因为它不具备网络连接功能。

## 前提条件

在设置 Ouman EH-800 集成之前，请确保：

- 您的 Ouman EH-800 控制器已连接到本地网络。
- 设备具有可访问的 <abbr title="Internet Protocol">IP</abbr> 地址、子网掩码，以及已配置的用户名和密码。设置说明请参阅[设备手册](https://ouman.fi/wp-content/uploads/2022/04/XM1054B-N-00.pdf#page=41)。
- 设备的 Web 界面（`http://<ip_address>:<port>`）可以从 Home Assistant 访问。

{% warning %}
Ouman EH-800 仅支持未加密的 <abbr title="HyperText Transfer Protocol">HTTP</abbr>，不符合现代安全标准。此外，该设备会将其所有值暴露给任何能够通过网络访问它的人。读取操作无需身份验证，只有写入操作需要。请将设备仅保留在本地网络中。强烈不建议将设备直接暴露到互联网上。
{% endwarning %}

{% include integrations/config_flow.md %}

### 配置参数

{% configuration_basic %}
URL:
  description: Ouman EH-800 Web 界面的 <abbr title="Uniform Resource Locator">URL</abbr>，例如 `http://192.168.1.100`。
Username:
  description: 在 Ouman EH-800 设备上配置的用户名。
Password:
  description: 在 Ouman EH-800 设备上配置的密码。
{% endconfiguration_basic %}

## 支持的功能

该集成为控制器创建一个 **Ouman EH-800** 设备，并为每个活动的供暖回路创建一个子设备。子设备命名为 **Heating circuit 1** 和 **Heating circuit 2**（在本文档和控制器上分别称为 H1 和 H2），如果控制器上配置了回路名称，则会附加在名称后面（例如，`Heating circuit 1 Radiator heating`）。气候（climate）、数字（number）、选择（select）、传感器（sensor）、二进制传感器（binary sensor）和阀门（valve）实体被分配到它们所属的设备。

### 气候实体

该集成为每个安装了房间传感器的活动供暖回路暴露一个气候实体。该实体报告房间温度，并允许您调整房间温度设定点。

气候卡片上显示的 HVAC 模式反映了供暖回路的运行模式：当控制器运行使用房间温度设定点的模式时为 **Heat**（制热），否则为 **Off**（关闭）。使用设定点的三种供暖子模式（**Auto**（自动）、**Temperature drop**（温度下降）、**Big temperature drop**（大幅温度下降））作为 **Preset mode**（预设模式）暴露。将 HVAC 模式切换为 **Heat** 时，预设模式默认为 **Auto**。

HVAC 动作反映当前的供暖状态：混合阀打开时为 **Heating**（供暖中），关闭时为 **Idle**（空闲），回路未使用设定点时为 **Off**（关闭）。

{% note %}
三种供暖子模式以外的运行模式（例如 **Nominal temperature**（标称温度）和 **Manual valve control**（手动阀门控制））会忽略房间温度设定点。气候实体对这些模式报告 **Off**。使用运行模式选择实体将回路切换到这些模式之一。
{% endnote %}

### 数字实体

该集成为设备的可配置数字设定点暴露数字实体。具体集合取决于您的设备上激活了哪些功能和回路。

默认启用（归类为配置）：

- **H1/H2 Water out minimum/maximum temperature**：供水温度的下限和上限。
- **H1/H2 Curve -20°C / -10°C / 0°C / 10°C / 20°C temperature**：供暖曲线上每个室外温度点对应的供水温度。点的集合取决于控制器配置为 3 点曲线还是 5 点曲线。
- **H1/H2 Temperature drop**、**Big temperature drop**：自动降低激活时应用于目标的偏移量。
- **H1/H2 Room temperature fine tuning**：房间温度目标的手动偏移量。
- **H1 Constant temperature setpoint**（仅当供暖模式为恒温控制器时）：目标供水温度。
- **Autumn drying outdoor temperature limit**（在主设备上）：秋季干燥激活时的 24 小时平均室外温度阈值。该设置由 H1 和 H2 共享。
- **H1/H2 Autumn drying setpoint**：秋季干燥激活期间，房间温度（有房间传感器时）或供水温度（无房间传感器时）的提升量。

默认禁用（请参阅[启用或禁用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）：

- **Trend sampling interval**（在主设备上）：控制器趋势记录器使用的轮询间隔，单位为秒。

### 选择实体

该集成为设备的模式控制暴露选择实体。具体集合取决于您的设备上激活了哪些功能：

- **Home/Away mode**（在主设备上）：在 **Home**（在家）、**Away**（离家）和 **Off**（关闭）之间切换。
- **H1/H2 Operation mode**（在每个供暖回路上）：在 **Auto**、**Temperature drop**、**Big temperature drop**、**Nominal temperature**、**Standby**（待机）和 **Manual valve control** 之间切换。
- **Relay control**（在主设备上，当继电器配置为温度、温差、H1 阀门位置或时间程序模式时）：在 **Auto**、**On**（开）和 **Off** 之间切换。
- **Pump summer stop**（在主设备上，当继电器配置为水泵夏季停用模式时）：在 **Auto**、**Stop**（停止）和 **Run**（运行）之间切换。

### 传感器

传感器的具体集合取决于您的设备上激活了哪些功能和回路。默认启用的传感器包括：

- **Outside temperature**：控制器测量的室外温度。
- **H1/H2 supply water temperature**：供暖回路的当前供水温度。
- **H1/H2 supply water temperature setpoint**：控制器计算的目标供水温度。
- **H1/H2 valve position**：混合阀的当前位置，以百分比表示。
- **H1/H2 room temperature**：房间传感器测量的房间温度（安装时）。
- **H1/H2 room temperature setpoint**：目标房间温度。
- **Return water temperature**、**Accumulator temperature**、**Boiler temperature**（在主设备上，仅当有测量通道分配给该测量时）：可选传感器测量的温度。

还暴露了其他诊断传感器，但默认禁用。如有需要，请参阅[启用或禁用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)来启用它们：

- **H1/H2 curve supply water temperature**：由供暖曲线得出的供水温度。
- **H1/H2 delayed room temperature**：经过平滑/延迟处理的房间温度读数。
- **H1 fine adjustment effect**：手动微调产生的温度偏移量。
- **H1 room sensor potentiometer**：房间传感器调节旋钮产生的房间温度偏移量。
- **H2 delayed outdoor temperature effect**：应用于 H2 设定点的延迟室外温度效应。
- **H1/H2 autumn drying effect**：秋季干燥当前应用于房间温度（有房间传感器时）或供水温度（无房间传感器时）的温度提升量。

### 二进制传感器实体

- **H1 Summer function**：当控制器的夏季功能保持 H1 混合阀关闭时为 **On**。控制器根据室外温度自动启用和禁用夏季功能。
- **Circulation pump**（在主设备上，当继电器配置为水泵夏季停用模式时）：当继电器驱动循环泵时为 **Running**（运行中）。
- **Relay**（在主设备上，当继电器配置为温度、温差、H1 阀门位置或时间程序模式时）：当继电器接通时为 **On**。

### 阀门实体

该集成为每个活动供暖回路的混合阀暴露一个阀门实体：

- **H1/H2 Valve position setpoint**：混合阀位置，以百分比表示。

{% note %}
只有当相应的供暖回路处于**手动阀门控制**模式时，阀门设定点才会影响设备。在其他运行模式下，控制器会自动计算阀门位置，设定点不起作用。
{% endnote %}

## 数据更新

此集成使用本地 {% term polling %} 每 60 秒从 Ouman EH-800 控制器获取一次数据。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
