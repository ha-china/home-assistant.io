---
description: 将您的 SFR Box 宽带路由器集成到 Home Assistant 的说明。
ha_release: 2023.2
ha_domain: sfr_box
---

**SFR Box** {% term integration %} 集成通过本地网络将您的 **SFR** 宽带路由器连接到 Home Assistant。它会显示您的互联网连接状态、DSL 或光纤线路的详细信息，以及电话线路的状态。您可以从 Home Assistant 重启该盒子。

例如，您可以在断网后互联网连接恢复时收到通知、长期跟踪 DSL 线路质量，或者在连接持续中断时自动重启盒子。

## 支持的设备

该集成使用盒子的本地 API。已知以下型号提供此 API：

- NB4
- NB5
- NB6
- NB6V
- NB6VAC

## 不支持的设备

以下设备不受支持：

- NCC 型号：这些型号似乎不提供该集成所使用的本地 API。

## 前提条件

- 您的 SFR Box 和 Home Assistant 必须位于同一本地网络中。
- 要使用电话线路实体和重启按钮，您需要盒子网页界面的用户名和密码。默认用户名为 `admin`。默认密码是印在盒子标签上的 Wi-Fi 安全密钥。

{% include integrations/config_flow.md %}

输入主机地址后，Home Assistant 会询问您是否要设置凭据。凭据是可选的，但它们可以启用电话线路实体和重启按钮。选择 **Set credentials (recommended)**（设置凭据（推荐））以输入凭据，或选择 **Skip authentication**（跳过身份验证）以不使用凭据继续。

{% configuration_basic %}
Host:
  description: "您的 SFR Box 的主机名、IP 地址或完整 URL。例如，`192.168.1.1` 或 `https://sfrbox.example.com`。默认值为 `192.168.0.1`。"
Username:
  description: "可选。用于访问 SFR Box 网页界面的用户名。默认值为 `admin`。"
Password:
  description: "可选。用于访问 SFR Box 网页界面的密码。默认值为设备标签上的 Wi-Fi 安全密钥。"
{% endconfiguration_basic %}

## 支持的功能

**SFR Box** 集成提供以下实体。

某些实体取决于互联网线路的类型，集成会在启动时检测线路类型：

- DSL 实体仅在盒子使用 DSL 线路时可用。
- **FTTH status**（FTTH 状态）实体仅在盒子使用光纤线路时可用。
- 电话线路（VoIP）实体和 **Restart**（重启）按钮仅在您设置了凭据时可用。

### 二进制传感器

- **DSL status**（DSL 状态）
  - **描述**：DSL 线路是否已连接
  - **备注**：仅在 DSL 线路上可用
- **FTTH status**（FTTH 状态）
  - **描述**：光纤线路是否已连接
  - **备注**：仅在光纤线路上可用
- **VoIP call history active**（VoIP 通话记录已启用）
  - **描述**：盒子中是否开启了通话记录
  - **备注**：需要凭据
- **VoIP phone hook status**（VoIP 电话摘挂机状态）
  - **描述**：连接到盒子的电话是 **On-hook**（挂机）还是 **Off-hook**（摘机）
  - **备注**：需要凭据
- **VoIP status**（VoIP 状态）
  - **描述**：电话线路是否已连接
  - **备注**：需要凭据
- **WAN status**（WAN 状态）
  - **描述**：盒子是否已连接到互联网

### 按钮

- **Restart**（重启）
  - **描述**：重启 SFR Box
  - **备注**：需要凭据

### 传感器

- **DSL attenuation down**（DSL 下行衰减）和 **DSL attenuation up**（DSL 上行衰减）
  - **描述**：DSL 线路的信号衰减，单位为 dB，分为下行和上行
  - **备注**：仅在 DSL 线路上可用。这些实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)
- **DSL connect count**（DSL 连接次数）
  - **描述**：DSL 连接尝试次数
  - **备注**：仅在 DSL 线路上可用。此实体默认禁用
- **DSL CRC error count**（DSL CRC 错误计数）
  - **描述**：DSL 线路上的传输错误数量
  - **备注**：仅在 DSL 线路上可用。此实体默认禁用
- **DSL line mode**（DSL 线路模式）
  - **描述**：线路使用的 DSL 标准
  - **备注**：仅在 DSL 线路上可用。此实体默认禁用
- **DSL line status**（DSL 线路状态）
  - **描述**：DSL 线路的当前状态：**No defect**（无故障）、**Loss of frame**（帧丢失）、**Loss of signal**（信号丢失）、**Loss of power**（电源丢失）或 **Loss of signal quality**（信号质量丢失）
  - **备注**：仅在 DSL 线路上可用。此实体默认禁用
- **DSL noise down**（DSL 下行噪声）和 **DSL noise up**（DSL 上行噪声）
  - **描述**：DSL 线路的噪声容限，单位为 dB，分为下行和上行
  - **备注**：仅在 DSL 线路上可用。这些实体默认禁用
- **DSL rate down**（DSL 下行速率）和 **DSL rate up**（DSL 上行速率）
  - **描述**：DSL 线路的同步速率，单位为 kbit/s，分为下行和上行
  - **备注**：仅在 DSL 线路上可用
- **DSL training**（DSL 训练）
  - **描述**：DSL 线路同步的当前步骤，例如 **Idle**（空闲）或线路同步完成时的 **Showtime**（展示）
  - **备注**：仅在 DSL 线路上可用。此实体默认禁用
- **Network infrastructure**（网络基础设施）
  - **描述**：盒子使用的互联网线路类型：**ADSL**、**FTTH** 或 **GPRS**
  - **备注**：此实体默认禁用
- **Temperature**（温度）
  - **描述**：盒子的内部温度
  - **备注**：此实体默认禁用
- **Voltage**（电压）
  - **描述**：盒子的电源电压，单位为 mV
  - **备注**：此实体默认禁用
- **VoIP infrastructure**（VoIP 基础设施）
  - **描述**：电话服务使用的线路类型：**ADSL**、**FTTH** 或 **GPRS**
  - **备注**：需要凭据。此实体默认禁用
- **WAN mode**（WAN 模式）
  - **描述**：盒子连接到互联网的方式，例如 **ADSL (PPP)** 或 **FTTH (Routed)**
  - **备注**：此实体默认禁用

## SFR Box 自动化示例

**WAN status**（WAN 状态）二进制传感器和 **Restart**（重启）按钮让您可以在互联网连接中断时做出反应。
以下是一些帮助您入门的思路。

{% include docs/paste_yaml_tip.md %}

### 自动化：互联网连接恢复时收到通知

当您的互联网连接中断时，发送到手机的通知无法送达。此自动化会在连接恢复后立即发送通知，让您知道曾发生过断网。请将示例中的实体 ID 替换为您盒子和手机的实体 ID。

- **触发器**：状态改变
  - **目标**：您盒子的 **WAN status**（WAN 状态）二进制传感器
  - **从**：Off
  - **到**：On
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "互联网连接恢复时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the internet connection comes back"
  triggers:
    - trigger: state
      entity_id: binary_sensor.sfr_box_wan_status
      from: "off"
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The internet connection is back after an outage."
{% endexample %}

{% enddetails %}

### 自动化：互联网连接持续中断时重启盒子

重启盒子通常可以修复无法自行恢复的连接。此自动化会在连接中断持续 15 分钟后按下 **Restart**（重启）按钮。**Restart**（重启）按钮仅在您设置了凭据时可用。如果断网是 SFR 方面的问题，盒子会每 15 分钟重启一次，直到连接恢复。请将示例中的实体 ID 替换为您盒子的实体 ID。

- **触发器**：状态改变
  - **目标**：您盒子的 **WAN status**（WAN 状态）二进制传感器
  - **到**：Off
  - **至少持续**：`00:15:00`
- **动作**：按下按钮
  - **目标**：您盒子的 **Restart**（重启）按钮

{% details "连接持续中断时重启盒子的 YAML 示例" %}

{% example %}
automation: |
  alias: "Restart the SFR Box when the internet connection stays down"
  triggers:
    - trigger: state
      entity_id: binary_sensor.sfr_box_wan_status
      to: "off"
      for:
        minutes: 15
  actions:
    - action: button.press
      target:
        entity_id: button.sfr_box_restart
{% endexample %}

{% enddetails %}

## 数据更新

**SFR Box** 集成每分钟{% term polling "polling 轮询" %}一次盒子的数据。

## 已知限制

- 该集成仅在您的本地网络中工作。它无法通过 SFR 的在线服务连接到盒子。
- Home Assistant 不会自动发现盒子。您需要在设置过程中输入其主机地址。
- 集成会在启动时检测互联网线路的类型。如果您的线路类型发生变化，例如从 DSL 变为光纤，请重新加载集成以获取相应的实体。
- 报告其他线路类型（如 FTTB）的盒子不会获得 DSL 或光纤实体。
- 该集成不提供 Wi-Fi 设置或已连接设备列表。

## 故障排除

{% details "Home Assistant 无法连接到盒子" %}

### 症状：设置失败并出现连接错误

在设置集成时，您收到一个错误，提示 Home Assistant 无法连接到盒子。

#### 描述

Home Assistant 无法使用您输入的主机地址访问盒子的本地 API。

#### 解决方案

1. 检查盒子是否已开启，以及 Home Assistant 是否位于同一本地网络中。
2. 检查您是否可以在网络中的浏览器上使用相同的主机地址打开盒子的网页界面。
3. 如果您使用完整 URL，请检查它是否以 `http://` 或 `https://` 开头。
4. 检查您的型号是否列在[支持的设备](#supported-devices)下。

{% enddetails %}

{% details "Home Assistant 报告凭据无效" %}

### 症状：Home Assistant 要求您重新输入凭据

您会看到以下情况之一：

- 在设置过程中，您收到身份验证无效的错误。
- 设置完成后，**SFR Box** 出现在 **Settings**（设置）> **Devices & services**（设备与服务）中的 **Attention required**（需要注意）下。
- 当您按下 **Restart**（重启）按钮时，Home Assistant 显示 **The provided credentials are invalid.**（提供的凭据无效。）

#### 描述

盒子不接受 Home Assistant 使用的用户名和密码。这通常发生在您在盒子的网页界面中更改密码之后。Home Assistant 会在设置过程中、数据更新期间以及您按下 **Restart**（重启）按钮时注意到这一点，然后要求您重新输入凭据。

#### 解决方案

1. 检查您是否可以使用相同的用户名和密码登录盒子的网页界面。
2. 如果您从未更改过它们，请使用 `admin` 作为用户名，并使用盒子标签上的 Wi-Fi 安全密钥作为密码。
3. 在盒子的网页界面中，检查是否允许使用密码登录。
4. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
5. 在 **Attention required**（需要注意）下，在 **SFR Box** 卡片上选择 **Reconfigure**（重新配置），并输入新的凭据。
   - 如果 **SFR Box** 未列在其中，请选择 **SFR Box**，然后选择条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，并选择 **Reconfigure**（重新配置）。确认主机地址，选择 **Set credentials (recommended)**（设置凭据（推荐）），并输入新的凭据。

{% enddetails %}

{% details "某些实体缺失" %}

### 症状：您找不到本页列出的某些实体

[支持的功能](#supported-functionality)下列出的某些实体没有出现在 Home Assistant 中。

#### 描述

许多传感器默认禁用。其他实体仅存在于某些线路类型，或仅在您设置了凭据时才存在。

#### 解决方案

1. 要启用已禁用的实体，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **SFR Box**，然后选择该实体并在其设置中开启 **Enabled**（已启用）。
2. 对于电话线路实体和 **Restart**（重启）按钮，请添加凭据。选择条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，选择 **Reconfigure**（重新配置），确认主机地址，然后选择 **Set credentials (recommended)**（设置凭据（推荐））。
3. 如果您的线路类型发生了变化，请从三个点 {% icon "mdi:dots-vertical" %} 菜单重新加载集成。

{% enddetails %}

{% details "盒子的 IP 地址发生了变化" %}

### 症状：所有实体都变为不可用

盒子的所有实体都变为不可用，但您仍然可以在新地址打开盒子的网页界面。

#### 描述

该集成连接到您在设置过程中输入的主机地址。如果盒子的地址发生变化，Home Assistant 将无法再访问它。

#### 解决方案

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **SFR Box**。
3. 选择条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，并选择 **Reconfigure**（重新配置）。
4. 输入新的主机地址并按照步骤操作。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
