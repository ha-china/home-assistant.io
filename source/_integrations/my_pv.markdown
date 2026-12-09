---
description: 将 my-PV 设备集成到 Home Assistant 的说明。
ha_release: '2026.10'
ha_domain: my_pv
---

**my-PV** {% term integration "integration 集成" %} 让您可以从 Home Assistant 控制和监控 [my-PV](https://www.my-pv.com/) 生产的设备。my-PV 制造的电力电子设备可将多余的太阳能电力转化为热能，例如驱动热水箱中的加热元件。

该集成通过您的本地网络直接与设备通信。无需云账户。

## 使用场景

- 在仪表盘或能源相关卡片上监控水箱温度、加热功率和光伏（PV）功率。
- 从 Home Assistant 更改热水目标温度，例如在晴天储存更多热量。
- 通过 {% term automation "automation 自动化" %} 开启或关闭热水加热，或启用或禁用增压模式，例如在您外出度假时。

## 支持的设备

以下设备受此集成支持：

- AC ELWA 2
- AC•THOR 系列
- HEA•THOR IoT
- SOL•THOR

## 不支持的设备

以下设备不受此集成支持：

- AC ELWA-E
- ELWA 浸入式加热器
- WiFi Meter

如果您尝试添加不受支持的设备，设置将停止，并显示设备不受支持的消息。

## 前提条件

- my-PV 设备必须与 Home Assistant 连接到同一网络，如果设备未被自动发现，您需要知道其 IP 地址或主机名。
- 根据固件版本，您的设备可能需要密码。如果您未设置自定义密码，请改用**设备密钥**。您可以在 my-PV 设备的 {% icon "mdi:information-outline" %} **Info** 菜单中找到设备密钥。对于 HEA•THOR IoT，设备密钥印在设备标签上。

您可以通过 my-PV 设备的网页界面更改密码。

{% include integrations/config_flow.md %}

Home Assistant 可以使用 DHCP 和 zeroconf 自动发现网络上的 my-PV 设备。被发现的设备会显示在 **设置** > **设备与服务** 下，您可以在其中选择 **添加** 来进行设置。如果您的设备未被发现，您可以手动添加。

{% configuration_basic %}
Host:
  description: "my-PV 设备的 IP 地址或主机名。您可以在路由器或设备的网页界面中找到它。"
Password:
  description: "my-PV 设备的密码或设备密钥。仅当您的设备需要身份验证时才会要求输入。"
{% endconfiguration_basic %}

## 支持的功能

该集成为每台 my-PV 设备添加一个设备。设备信息包括型号、序列号、固件和硬件版本，以及指向设备网页界面的链接。

创建哪些实体取决于您的设备型号、其固件以及配置方式。该集成仅为设备报告的值创建实体。

### 热水器

当设备配置为热水加热并连接了温度传感器时，会创建一个[热水器](/home-assistant/integrations/water_heater/)实体。它提供：

- **当前温度**：温度传感器测量的温度。
- **目标温度**：热水目标温度。
- **运行模式**：`Off` 或 `Electric`。您还可以使用开启和关闭动作。

### 空调（Climate）

当设备配置为空间加热并连接了温度传感器时，会创建一个[空调（climate）](/home-assistant/integrations/climate/)实体。它提供：

- **当前温度**：温度传感器测量的温度。
- **目标温度**：空间目标温度。
- **HVAC 模式**：`Off` 或 `Heat`。您还可以使用开启和关闭动作。

### 开关

- **热水加热**：当设备配置为热水加热但未连接温度传感器时，会创建一个以设备命名的开关，而不是热水器实体。用它来开启或关闭加热。
- **增压模式**：在提供简单开/关设置的设备上启用或禁用增压模式。这不会启动或停止增压加热本身；它只是设置设备是否允许增压。

### 选择

- **增压模式**：在可以通过不同输出进行增压的设备上，选择增压目标：`Off`（禁用增压模式）、`On`（主负载，通常是加热元件）、`Relay`、`SELV relay` 或 `AUX relay`。可用选项取决于您的设备。与开关一样，这是配置增压模式，不会启动或停止增压加热本身。

### 数字

- **增压目标温度**：增压期间热水被加热到的温度。
- **最小迟滞**：温度必须低于目标温度多少才会重新开始加热。默认禁用。
- **最大迟滞**：温度必须高于目标温度多少才会停止加热。默认禁用。

### 传感器

- **设备状态**：设备正在做什么：`Standby`、`Heat`、`Boost`、`Heating finished`、`No connection / Disabled`、`Failure` 或 `Block active`。
- **功率**：设备当前用于加热的功率。
- **温度 1** 到 **温度 4**：连接的传感器测量的温度。如果只有一个传感器可用，实体名称为 **Temperature**。
- **L1 相电流** 到 **L3 相电流**：每相的电流。在单相设备上，实体名称为 **Current**。
- **L1 相电压** 到 **L3 相电压**：每相的电压。在单相设备上，实体名称为 **Voltage**。
- **PV 功率** 和 **PV 电压**：直接连接到设备的太阳能电池板的功率和电压，适用于支持此功能的设备。

以下诊断传感器默认禁用：

- **设备温度**：设备功率级的内部温度。
- **市电频率**
- **网络模式**：`LAN`、`WLAN` 或 `AP`。
- **运行时间**
- **Wi-Fi 信号强度**

### 按钮

- **重启**：重启 my-PV 设备。

### 更新

- **固件**：显示设备上安装的固件版本以及可用的最新版本。当有较新版本可用时，您可以从 Home Assistant 安装它。在安装更新期间，实体会显示其进度。设备大约每天检查一次新固件。仅当设备同时报告其已安装和最新固件版本时才会创建此实体。

## 示例

以下是一些帮助您入门的想法。请将实体 ID 替换为您自己设备的实体 ID。

{% include docs/paste_yaml_tip.md %}

### 自动化：在晴朗的下午提高热水温度

在晴天，太阳能电力通常多于您的需求。通过在中午左右提高目标温度，您的热水箱可以将更多能量以热量的形式储存起来。此示例使用天气实体，因此您需要在 Home Assistant 中设置一个天气集成。

- **触发器**：时间：在 12:00
- **条件**：实体状态：您的天气实体为 `Sunny`
- **动作**：热水器：设置目标温度
  - **目标**：您的 my-PV 热水器
  - **温度**：65

温度单位为您的 Home Assistant 所使用的单位。此示例假设为摄氏度。如果您的 Home Assistant 使用华氏度，请改用 149。请确保该值在您设备的温度范围内。

目标温度将保持在新值，直到您更改它。要恢复到您常用的温度，请创建第二个自动化将其设置回去，例如在 18:00。

{% details "在晴朗的下午提高热水温度的 YAML 示例" %}

{% example %}
automation: |
  alias: "Raise hot water temperature on sunny afternoons"
  triggers:
    - trigger: time
      at: "12:00:00"
  conditions:
    - condition: state
      entity_id: weather.home
      state: "sunny"
  actions:
    - action: water_heater.set_temperature
      target:
        entity_id: water_heater.my_pv_ac_thor_9s
      data:
        temperature: 65
{% endexample %}

{% enddetails %}

### 自动化：外出时关闭热水加热

当您外出度假时，无需保持热水箱温暖。此示例使用一个开关型 {% term helper "helper 辅助元素" %} 来告诉 Home Assistant 您已外出。要创建一个，请前往 **设置** > **设备与服务** > **辅助元素**，选择 **创建辅助元素** > **开关（Toggle）**，并将其命名为例如 `Vacation mode`。离开时打开该开关。

- **触发器**：实体状态：`Vacation mode` 变为 `On`
- **动作**：热水器：关闭
  - **目标**：您的 my-PV 热水器

要在您返回时重新开启加热，请创建第二个自动化，在 `Vacation mode` 变为 `Off` 时触发，并对您的 my-PV 热水器使用 **热水器：开启** 动作。

{% details "外出时关闭热水加热的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off hot water heating when away"
  triggers:
    - trigger: state
      entity_id: input_boolean.vacation_mode
      to: "on"
  actions:
    - action: water_heater.turn_off
      target:
        entity_id: water_heater.my_pv_ac_thor_9s
{% endexample %}

{% enddetails %}

## 数据更新

**my-PV** 集成每 5 秒{% term polling "polling 轮询" %}一次设备。如果设备报告收到的请求过多，该集成会保留最后已知的值，并将轮询间隔放慢至每 10 秒。

## 重新配置

如果您设备的 IP 地址或主机名发生更改，您可以在不移除集成的情况下更新它。如果设备在新 IP 地址上被发现，Home Assistant 会自动更新它。

要手动更改：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **my-PV** 集成。
2. 在条目旁边，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **重新配置**。
3. 输入新的 IP 地址或主机名。如果设备要求输入 Home Assistant 尚未拥有的密码，系统会要求您输入。

新地址必须属于同一设备。如果您输入了另一台 my-PV 设备的地址，重新配置将停止，并显示序列号不匹配的消息。

## 已知限制

- 实体在集成设置时创建。如果您更改了设备的配置，例如连接额外的温度传感器或在热水和空间加热之间切换，请重新加载集成以更新实体。

## 故障排除

### 无法找到或连接到设备

- 检查设备是否已通电并连接到您的网络，以及您是否可以通过浏览器打开其网页界面。
- 确保 Home Assistant 和设备在同一网络上。除非您的网络转发 mDNS，否则发现功能无法跨 VLAN 或子网工作。
- 在路由器中为设备分配固定的 IP 地址，这样其地址就不会更改。

### 身份验证失败

- 检查您输入的是否为在设备上设置的自定义密码。如果未设置自定义密码，请使用 {% icon "mdi:information-outline" %} **Info** 菜单中的设备密钥，对于 HEA•THOR IoT，则使用设备标签上的设备密钥。
- 如果您在设置后更改了设备上的密码，Home Assistant 会通知您需要重新进行身份验证。按照 **设置** > **设备与服务** 下的通知操作，并输入新密码。所有实体和设置都会保留。

### 更改设置时出现“请求过多”

设备限制了接受请求的频率。请等待几秒钟后重试。

### 缺少实体

实体仅为设备报告的值创建。请在 my-PV 设备的网页界面中检查配置，然后重新加载集成。某些诊断实体默认禁用，需要先启用。

### 设备不可用

如果 Home Assistant 与设备失去连接，其实体将变为不可用。一旦设备响应，它们就会再次变为可用。检查设备是否已通电并且仍具有相同的 IP 地址。如果地址已更改，请按照[重新配置](#reconfiguration)中的说明进行更新。

### 报告问题

报告问题时，请包含该集成的诊断信息。前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **my-PV** 集成，选择条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **下载诊断数据**。密码、IP 地址、MAC 地址和序列号将从诊断文件中移除。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
