---
description: 使用 MQTT 将 Victron Energy GX 设备连接到 Home Assistant 的说明
ha_release: '2026.5'
ha_domain: victron_gx
related:
  - url: https://www.victronenergy.com/communication-centres/cerbo-gx
    title: Cerbo GX 通信中心
  - url: https://github.com/tomer-w/victron_mqtt
    title: Victron MQTT Python 库
  - url: https://tomer-w.github.io/victron_mqtt/
    title: 支持的实体文档
---

**Victron GX 集成**通过 MQTT 连接到 [Victron Energy](https://www.victronenergy.com/) GX 设备，为您的 Victron 系统提供实时监控和控制，包括逆变器、太阳能充电器、电池系统、电网电表和 <abbr title="electric vehicle">EV</abbr>（电动汽车）充电器。

## 支持的设备

此集成支持运行 Venus OS 并启用了 MQTT 的 Victron Energy 设备，包括：

- Cerbo GX
- Venus GX
- Color Control GX
- MultiPlus 逆变器
- Quattro 逆变器
- 太阳能充电控制器
- 电池监视器
- <abbr title="electric vehicle">EV</abbr>（电动汽车）充电站

## 前提条件

- 一台运行 Venus OS 并启用了 MQTT 的 Victron Energy GX 设备。
- 您的 Home Assistant 实例与 Victron 设备之间的网络连接。
- 对于不支持令牌配对的安全安装：您在 Victron 设备上配置的 MQTT 密码。

{% include integrations/config_flow.md %}

当 Home Assistant 发现您的 Victron GX 设备时，它首先尝试通过端口 `8883` 使用 TLS 连接。如果 TLS 不可用，它会尝试通过端口 `1883` 进行未加密连接。

如果需要身份验证且您的设备支持 MQTT 令牌配对，Home Assistant 会提示您启用配对模式：

1. 使用以下任一方法启用配对模式：
  - 在 GX 设备上，前往 **Settings**（设置）> **Integrations**（集成）> **MQTT Devices**（MQTT 设备）> **Pairing mode**（配对模式）。
  - 在没有内置屏幕的 GX 设备上，快速按两次内置按钮。
2. 在 Home Assistant 中，于 120 秒内选择 **Submit**（提交）。

Home Assistant 会自动请求并存储令牌凭据。如果您的设备不支持令牌配对，请在提示时输入在 GX 设备上配置的密码。

手动设置集成时，您需要根据 Victron 设备的安全配置文件提供连接详细信息。

在 Victron 设备上，前往 **Settings**（设置）> **General**（常规），检查 **Local Network Security Profile**（本地网络安全配置文件）设置。它可以是 **Unsecured**（不安全）、**Weak**（弱）或 **Secured**（安全）。如果设置为 **Weak** 或 **Secured**，您在配置此选项时必须已指定密码。

{% configuration_basic %}
Host:
  description: "您的 Victron 设备的主机名或 IP 地址。默认值为 `venus.local`。"
Port:
  description: "MQTT 端口号。不安全连接使用 `1883`，安全连接使用 `8883`。"
Username:
  description: "对于不安全和弱/安全配置文件，请留空。仅当 Venus OS 已 root 且启用了 SSH 访问时才使用 `root`。"
Password:
  description: "对于不安全配置文件，请留空。如果将安全配置文件设置为 **Weak** 或 **Secured**，请输入您在设置时定义的密码。"
SSL:
  description: "安全连接（端口 8883）请启用。不安全连接（端口 1883）请禁用。"
{% endconfiguration_basic %}

### 重新身份验证

如果您的 MQTT 密码发生更改，或 Victron 设备上的安全配置文件被更新，Home Assistant 会提示您重新进行身份验证：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，找到 **Victron GX** 集成。它会显示 **Re-authenticate**（重新身份验证）消息。
2. 选择 **Reconfigure**（重新配置）按钮或 **Re-authenticate**（重新身份验证）提示。
3. 输入您更新后的 **Password**（密码）。
4. 选择 **Submit**（提交）。

成功后，集成会自动重新加载。

## 数据更新

实体仅在从设备接收到新值时才会更新。该集成使用根据指标类型自动选择的更新节奏。

## 减少 Recorder 存储

[Recorder 集成](/home-assistant/integrations/recorder/)将状态变化存储在数据库中，因此 Victron GX 实体可能会生成大量历史数据。

如果您不需要每个实体，请前往 {% my integrations title="**Settings** > **Devices & services** > **Integrations**" %}，选择 **Victron GX**，选择 **Entities**（实体），然后禁用您不使用的实体。

您还可以通过使用 [Recorder 过滤器](/home-assistant/integrations/recorder/#configure-filter)排除特定的高频变化的 Victron GX 实体来减少 Recorder 数据的增长。如果您需要保留更多数据，可以在 {% term "`configuration.yaml`" %} 文件中设置 Recorder 选项，例如 [`commit_interval`](/home-assistant/integrations/recorder/#commit_interval) 和 [`purge_keep_days`](/home-assistant/integrations/recorder/#purge_keep_days)，以适合您的设置。

例如，要将一个 Victron GX 实体从 Recorder 中排除：

```yaml
recorder:
  exclude:
    entities:
      - sensor.victron_venus_system_heartbeat
```

## 支持的功能

该集成会自动发现并为系统上所有受支持的 Victron 设备创建实体。可用的具体实体取决于您的特定 Victron 硬件配置。

### 实体

**Victron GX** 集成提供以下类型的实体：

#### 传感器

用于监控系统指标的只读传感器，例如：

- 电池电压、电流、功率、温度和充电状态
- 太阳能电池板电压、电流、功率和每日发电量
- 电网电压、电流、功率和能耗
- 逆变器输入和输出功率、频率和状态
- <abbr title="electric vehicle">EV</abbr>（电动汽车）充电器状态、功率和会话能量

#### 二进制传感器

各种系统状态的状态指示器，例如：

- 报警和警告
- 连接状态
- 继电器状态

#### 数字（number）

用于微调设备参数的可调数值设置，例如：

- 电池充电电流限制
- <abbr title="Energy Storage System">ESS</abbr>（储能系统）的电网设定点
- 最低充电状态限制
- <abbr title="electric vehicle">EV</abbr>（电动汽车）充电器电流限制

#### 选择（select）

用于控制设备行为的可配置选项，例如：

- 逆变器模式（开启、关闭、仅充电器、仅逆变器）
- 太阳能充电器模式
- 继电器功能配置
- <abbr title="electric vehicle">EV</abbr>（电动汽车）充电器充电模式（自动、手动或定时充电）
- <abbr title="Energy Storage System">ESS</abbr>（储能系统）模式（带或不带相位补偿的优化模式，或外部控制）
- <abbr title="Dynamic Energy Storage System">DESS</abbr>（动态储能系统）模式（auto/VRM、buy、sell、off 或 Node-RED）
- <abbr title="Energy Storage System">ESS</abbr>（储能系统）定时充电时段日期

#### 设备跟踪器

配备 GPS 的 Victron 设备（例如带有内置或连接的 GPS 模块的设备）会作为设备跟踪器实体公开，提供：

- 纬度和经度
- 海拔、航向和速度（如果可用）

#### 开关

用于启用或禁用设备功能的切换控件，例如：

- <abbr title="electric vehicle">EV</abbr>（电动汽车）充电器启动/停止
- 发电机自动启动和手动启动
- 发电机静音时段和条件启动触发器（<abbr title="state of charge">SoC</abbr>（充电状态）、温度、电压）
- <abbr title="Energy Storage System">ESS</abbr>（储能系统）禁用充电和禁用馈电
- <abbr title="Energy Storage System">ESS</abbr>（储能系统）仅电池关键负载和定时充电时段启用
- GX 设备、Multi RS 和太阳能充电器上的继电器状态
- 数字输入反转和可切换输出状态
- PV 直流过压馈电
- VE.Bus PowerAssist、忽略交流输入和电网失电报警设置

#### 时间

可配置的每日时间设置，例如：

- <abbr title="Energy Storage System">ESS</abbr>（储能系统）BatteryLife 定时充电开始时间

#### 按钮

- **Reboot device**（重启设备）
  - **描述**：重启 GX 设备。

#### 更新

**Venus OS 固件**更新实体显示您的 GX 设备已安装和可用的固件版本。当有可用更新时，您可以从 Home Assistant 安装它并监控安装进度。

## 已知限制

- 该集成通过 MQTT 推送接收更新，并应用根据指标类型自动选择的去抖动间隔。这意味着快速变化的值可能会出现短暂的延迟。

## 示例

### 电池电量低时发送通知

您可以使用此自动化在电池充电状态低于某个阈值时接收通知。将 `sensor.battery_soc` 替换为您实际的电池电量实体。

```yaml
automation:
  - alias: "Notify when battery is low"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.battery_soc
        below: 20
    actions:
      - action: notify.notify
        data:
          title: "Low battery warning"
          message: >
            Your Victron battery charge is at
            {{ states('sensor.battery_soc') }}%.
```

## 故障排除

### 无法连接

#### 症状：设置期间连接失败

#### 描述

集成无法建立与您的 Victron 设备的连接。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 确认您的 Victron 设备已开机并连接到您的网络。
2. 检查主机名或 IP 地址是否正确。
3. 确保您的 Victron 设备上已启用 MQTT。
4. 通过打开终端并运行以下命令，从 Home Assistant 测试连接性：

   ```bash
   nc -zv <VICTRON_IP> <MQTT_PORT>
   ```

   将 `<VICTRON_IP>` 替换为您设备的 IP 地址，将 `<MQTT_PORT>` 替换为 MQTT 端口（通常为 `1883` 或 `8883`）。如果出现超时或错误，则说明存在网络连接问题。

5. 如果 Venus OS 已 root（启用了 SSH 访问）：
   - 使用端口 `8883`
   - 启用 SSL
   - 使用用户名 `root`
   - 使用您为保护实例而定义的密码

### 身份验证失败

#### 症状：设置期间出现身份验证错误

#### 描述

提供的凭据不正确。

#### 解决方法

1. 如果启用了身份验证，请仔细检查用户名和密码。
2. 这些是在 Victron 设备上配置的设备凭据，而不是 <abbr title="Victron Remote Monitoring">VRM</abbr> 门户凭据。
3. 在您的 Victron 设备上，检查 **Settings**（设置）> **General**（常规）> **Local Network Security Profile**（本地网络安全配置文件）中的安全配置文件设置。

### 令牌配对失败

#### 症状：设置期间配对失败

#### 描述

Home Assistant 无法从 Victron GX 设备请求令牌凭据。

#### 解决方法

1. 在 GX 设备上启用配对模式。
2. 在 120 秒内在 Home Assistant 中提交配对表单。
3. 如果配对模式已过期，请重新启用它并重试表单。

### 没有传感器出现

#### 症状：集成已设置但未创建任何实体

#### 描述

集成无法从 MQTT 主题发现或创建实体。

#### 解决方法

1. 确认您的 Victron 设备正在发布 MQTT 主题。
2. 在 **Settings**（设置）> **System**（系统）> **Logs**（日志）下检查 Home Assistant 日志，查看是否有任何错误消息。
3. 确保 Victron 设备上的 MQTT 服务正在运行且配置正确。
4. 尝试在集成设置中增加 **Elevated tracing**（增强跟踪）选项以获取更详细的日志。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
