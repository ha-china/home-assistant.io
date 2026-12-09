---
description: 将用于智能地暖控制的 Airobot 智能温控器集成到 Home Assistant 的说明。
ha_release: 2025.12
ha_domain: airobot
related:
  - url: https://airobothome.com/
    title: Airobot
  - url: https://airobothome.com/heat-control-products/
    title: Airobot 热控产品
---

**Airobot** {% term integration %} 让您可以通过本地 REST API 控制和监控用于智能地暖控制的 [Airobot](https://airobothome.com/) 智能温控器。该温控器采用带有 <abbr title="Time Proportional Integral">TPI</abbr> 算法的自适应学习来维持稳定的温度并优化能效。可选的內置二氧化碳和湿度传感器可监测室内空气质量，营造更健康的居住环境。

使用场景：创建基于在家状态的供暖自动化，使用 BOOST 在到家前快速暖房，监测空气质量以触发通风提醒，并跟踪供暖运行模式以优化能源。

## 支持的设备

该集成支持以下设备：

- 固件版本为 1.8 或更高版本的 Airobot 智能温控器 TE1

## 前提条件

在设置集成之前，请确保您的 Airobot 温控器已正确配置：

1. 验证您的温控器固件版本为 1.8 或更高版本。您可以在温控器设置菜单中查看固件版本。
2. 将温控器连接到您的本地 Wi-Fi 或以太网网络。
3. 至少连接一次互联网，以向 Airobot 服务器注册。在此初始连接期间，温控器会获得其设备 ID（用户名）和密码。
4. 在温控器设置菜单中，前往 **Connectivity** > **Local API** > **Enable** 以启用本地 REST API（默认禁用）。
5. 在温控器菜单的 **Connectivity** > **Mobile app** 屏幕中记下您的设备 ID 和密码。您在设置过程中将需要这些信息。这与用于配对移动应用的凭据相同。

初始设置后，温控器与 Home Assistant 配合工作无需互联网连接。

{% include integrations/config_flow.md %}

当温控器位于同一网络时，该集成可以通过 DHCP 自动发现。如果自动发现不起作用，您可以手动添加集成。

{% configuration_basic %}
Host:
    description: "您的 Airobot 温控器的主机名或 IP 地址。您可以在路由器设置中找到它，或使用主机名格式 `airobot-thermostat-t01xxxxxx`（将 `t01xxxxxx` 替换为您的小写设备 ID）。"
Device ID:
    description: "温控器设备 ID（例如 T01XXXXXX）。您可以在温控器菜单的 **Connectivity** > **Mobile app** 屏幕中找到它。这与用于配对移动应用的凭据相同。"
Password:
    description: "温控器密码。您可以在温控器菜单的 **Connectivity** > **Mobile app** 屏幕中找到它。这与用于配对移动应用的凭据相同。"
{% endconfiguration_basic %}

## 重新配置

如果您需要更新温控器的连接设置（例如更改 IP 地址、设备 ID 或密码），您可以重新配置集成，而无需删除并重新添加它：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在 **Airobot** 集成上，选择三点菜单并选择 **Reconfigure**。
3. 根据需要更新连接设置。
4. 选择 **Submit** 以保存新设置。

这在以下情况下很有用：

- 您温控器的 IP 地址已更改（例如，路由器重启或 DHCP 租约续期后）。
- 您需要更新设备 ID 或密码。
- 您想在 IP 地址和主机名之间切换。

## 支持的功能

**Airobot** 集成提供以下实体。

### 气候

温控器表示为一个气候 {% term entity %}，具有以下能力。

- **当前温度**
  - **Description**：显示房间内测得的温度。
  - **Remarks**：如果连接了地板温度传感器，则显示地板温度（用于地暖控制）。否则，显示空气温度。

- **当前湿度**
  - **Description**：显示房间内测得的相对湿度。

- **目标温度**
  - **Description**：显示并允许您设置所需温度（范围 5°C 至 35°C）。
  - **Remarks**：在 HOME 模式下，控制 HOME 温度设定值。在 AWAY 模式下，控制 AWAY 温度设定值。

- **HVAC 模式**
  - **Description**：对于此仅供暖温控器，始终设置为 Heat。

- **HVAC 动作**
  - **Description**：显示温控器是在主动供暖还是空闲。

- **预设模式**
  - **Description**：选择温控器的工作模式。
  - **Options**：Home（使用 HOME 温度设定值）、Away（使用 AWAY 温度设定值，通常较低以节省能源）、Boost（临时提升供暖 1 小时，然后返回之前的模式）。

### 传感器

该集成提供以下传感器实体，用于监测您的温控器和环境。

#### 环境传感器

- **空气温度**
  - **Description**：房间内测得的空气温度。
  - **Unit**：°C

- **地板温度**
  - **Description**：测得的地板温度。
  - **Unit**：°C
  - **Remarks**：仅在温控器连接了地板温度传感器时可用。

- **湿度**
  - **Description**：房间内测得的相对湿度。
  - **Unit**：%

- **二氧化碳**
  - **Description**：房间内测得的二氧化碳浓度。
  - **Unit**：ppm
  - **Remarks**：仅在温控器具有可选二氧化碳传感器时可用。

- **空气质量指数**
  - **Description**：基于二氧化碳水平计算出的空气质量指数。
  - **Remarks**：仅在温控器具有可选二氧化碳传感器时可用。

#### 诊断传感器

以下诊断传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。如有需要，您可以在实体设置中启用它们。

- **设备运行时间**
  - **Description**：温控器上次重启的时间戳。

- **供暖运行时间**
  - **Description**：自温控器上次重启以来供暖处于活动状态的累计时间。
  - **Unit**：小时

#### 系统传感器

- **错误**
  - **Description**：温控器当前的错误计数。值为 0 表示正常运行。

### 数字

该集成提供一个配置实体，用于调整温控器的高级设置：

- **迟滞带**：配置供暖控制的温度迟滞（死区）（范围 0.0-0.5°C）。此设置决定温度必须低于设定值多少才会启动供暖。较小的值提供更严格的温度控制，但可能导致更频繁的供暖循环。较大的值减少供暖循环，但允许更大的温度波动。

### 按钮

该集成提供用于设备管理的按钮实体：

- **重启**：重启温控器设备。这会执行温控器的软重启，可用于排查连接问题或应用配置更改。重启过程中温控器将暂时不可用（通常 5-10 秒）。
- **重新校准 CO₂**：通过将当前空气设为新的 400 ppm 参考值来启动手动二氧化碳传感器校准。仅在温控器具有可选二氧化碳传感器时可用。不建议在典型使用中启用，因为二氧化碳传感器默认启用了自动校准算法。仅当空气清洁（新鲜室外空气）且需要手动覆盖自动校准时才启用此功能。

### 开关

该集成提供用于控制温控器功能的开关实体：

- **童锁**：启用或禁用温控器上的童锁功能。启用后，温控器上的物理按钮将被锁定，以防止意外或未经授权的设置更改。
- **禁用执行器 Exercising**：启用或禁用执行器 exercise 功能。为防止阀门卡滞，执行器 exercise 至少每 96 小时会定期关闭阀门 8 分钟。此实体默认禁用。

## 示例

您可以使用 Airobot 集成创建的自动化示例。

### 空气质量警报

当空气质量超过指定阈值时发送通知。

<!-- markdownlint-disable MD034 -->
{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/air-quality-alert-notification-airobot/994072" %}
<!-- markdownlint-enable MD034 -->

{% details "示例 YAML 配置" %}


```yaml
alias: "Airobot Air Quality Alert"
description: >-
  Sends a notification when the Airobot air quality sensor exceeds
  a threshold.

triggers:
  - trigger: numeric_state
    entity_id: sensor.airobot_air_quality
    above: 1000

conditions:
  - >-
    {{
      trigger.from_state.state | float(0)
      < trigger.to_state.state | float(0)
    }}

actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "Poor Air Quality"
      message: >-
        Air quality in {{ area_name(trigger.entity_id) }} is
        {{ trigger.to_state.state }} (threshold: {{ trigger.above | int }})

```


{% enddetails %}

## 数据更新

**Airobot** 集成每 30 秒从温控器{% term polling polls %}数据。此间隔与温控器的内部测量周期相匹配，确保高效的数据同步而不会使设备过载。

## 已知限制

- **仅本地 API**：该集成仅支持本地 REST API。不支持通过 Airobot 云服务进行基于云的控制。
- **手动启用 API**：必须先手动在温控器上启用本地 REST API，集成才能连接。出于安全原因，它默认禁用。
- **固件要求**：仅支持固件版本 1.8 或更高版本。较旧的固件版本不提供本地 REST API。
- **仅供暖**：该温控器仅设计用于地暖控制，不支持制冷模式。
- **可选传感器**：二氧化碳和地板温度传感器仅在您的温控器型号安装了相应硬件时可用。

## 故障排除

{% details "无法连接到温控器" %}

**Symptom：** 无法连接到您的 Airobot 温控器

尝试设置集成时，配置流程显示错误"Cannot connect to your Airobot thermostat"。

此错误表明 Home Assistant 无法建立与温控器本地 REST API 的连接。这可能由网络设置不正确、本地 API 被禁用或网络连接问题引起。

要解决此问题，请尝试以下步骤：

1. **验证 IP 地址或主机名**：
   - 确保您输入了正确的 IP 地址或主机名。
   - 您可以在路由器设置中找到 IP 地址。
   - 主机名格式为 `airobot-thermostat-t01xxxxxx`（将 `t01xxxxxx` 替换为您的小写设备 ID）。

2. **检查网络连接**：
   - 确保温控器已通电并连接到您的网络。
   - 验证 Home Assistant 和温控器位于同一网络或可以相互通信。
   - 尝试从 Home Assistant 主机 ping 温控器：`ping <thermostat-ip>`。

3. **启用本地 API**：
   - 在温控器上，前往 **Connectivity** > **Local API** > **Enable**。
   - 等待几秒钟，让 API 变为活动状态。

4. **重启温控器**（如需要）：
   - 如果本地 API 刚刚启用，请尝试重启温控器以确保 API 服务正常启动。

{% enddetails %}

{% details "身份验证失败" %}

**Symptom：**"Invalid authentication"

输入凭据时，配置流程显示"Invalid authentication"错误。

提供的设备 ID（用户名）或密码不正确，或与温控器的凭据不匹配。

1. **验证凭据**：
   - 在温控器上，前往设置菜单中的 **Connectivity** > **Mobile app** 屏幕。
   - 检查设备 ID（例如 T01XXXXXX）是否与您输入的完全一致（区分大小写）。
   - 检查密码是否与您输入的完全一致（区分大小写）。

2. **重新输入凭据**：
   - 仔细检查是否有输入错误。
   - 设备 ID 应以"T"开头，后跟数字。

3. **确保初始注册**：
   - 温控器必须至少连接过一次互联网以注册并获取凭据。
   - 如果您从未将温控器连接到互联网，请先连接，然后再次检查凭据。

{% enddetails %}

{% details "温控器变为不可用" %}

**Symptom：** 一段时间后温控器实体变为不可用

集成与温控器失去连接，导致实体变为不可用。这可能由网络问题、温控器断电或设备进入睡眠模式引起。

1. **检查电源和网络**：
   - 确保温控器已通电并连接到网络。
   - 检查您是否可以在浏览器中直接访问温控器的 Web 界面。

2. **验证网络稳定性**：
   - 如果使用无线连接，请检查是否存在 Wi-Fi 信号强度问题。
   - 考虑使用有线以太网连接以获得更可靠的连接。

3. **检查本地 API 状态**：
   - 确保温控器上的本地 API 仍处于启用状态。
   - 前往 **Connectivity** > **Local API** 并验证其已启用。

4. **重置 Wi-Fi 设置**：
   - 在温控器上，前往 **Connectivity** > **WiFi**。
   - 重置 Wi-Fi 设置并重新连接到您的本地网络。

{% enddetails %}

## 移除集成

该集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}

移除集成后，您可以选择通过前往 **Connectivity** > **Local API** > **Disable** 在温控器上禁用本地 API。
