---
description: 有关如何将您的 LoJack by Spireon 车辆追踪账户与 Home Assistant 集成的说明。
ha_release: 2026.4
ha_domain: lojack
---

**LoJack** {% term integration "integration 集成" %} 将 Home Assistant 连接到配备了 [LoJack by Spireon](https://www.spireon.com/lojack/) GPS 追踪硬件的车辆。在您使用 Spireon/LoJack 账户凭据完成身份验证后，该集成会自动发现您账户下注册的每辆车辆，并为每辆车创建一个设备，同时创建一个设备追踪器实体（entity），在地图上显示车辆的当前或最后已知 GPS 位置。

LoJack/Spireon 是一项主要在美国提供的车辆追踪和寻回服务。该硬件通常在购车时由经销商安装。您需要一个有效的 Spireon/LoJack 账户，且账户中至少注册了一辆车辆，才能使用此集成。

## 支持的设备

该集成支持 Spireon/LoJack 账户中注册的任何车辆，包括：

- 配有出厂安装 LoJack 硬件的车辆
- 配有经销商安装 LoJack 设备的车辆
- 通过 Spireon 车队管理平台追踪的车辆（个人账户）

您账户下注册的每辆车辆在 Home Assistant 中都表示为一个独立的设备，以其年份、品牌和型号命名（例如，“2021 Toyota Camry”）。制造商显示为 Spireon LoJack，车辆的 VIN 用作序列号。

## 前提条件

在设置该集成之前，请确保您具备以下条件：

- 一个有效的 **Spireon/LoJack 账户**及有效凭据（用户名和密码）
- 账户中至少注册并激活了一辆车辆
- 可用的互联网连接（该集成需要与 Spireon 云端 API 通信）

Home Assistant 端无需额外的硬件。LoJack GPS 硬件安装在车辆中。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
  description: "您的 Spireon/LoJack 账户的用户名（通常是电子邮件地址）。"
Password:
  description: "您的 Spireon/LoJack 账户的密码。"
{% endconfiguration_basic %}

### 重新身份验证

如果您的凭据过期或您更改了密码，Home Assistant 会提示您重新进行身份验证：

1. 前往 {% my integrations title="**设置** > **设备与服务**" %}，找到 **LoJack** 集成。它会显示一条 **重新进行身份验证** 的消息。
2. 选择 **重新配置** 按钮或重新进行身份验证的提示。
3. 输入您的新 **密码**。
4. 选择 **提交**。

该集成会针对同一账户验证密码。在重新进行身份验证期间，用户名无法更改。成功后，集成会自动重新加载。

### 重新配置

如果您需要同时更新用户名和密码（例如，您更改了 Spireon 账户的电子邮件地址）：

1. 前往 {% my integrations title="**设置** > **设备与服务**" %}，找到 **LoJack** 集成。
2. 选择三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **重新配置**。
3. 更新您的 **用户名** 和/或 **密码**。
4. 选择 **提交**。

{% note %}
如果您将用户名更改为其他账户，重新配置将中止并显示“账户不匹配”错误。每个 LoJack 账户必须是一个单独的配置条目。
{% endnote %}

## 支持的功能

### 实体

**LoJack** 集成为每辆车辆提供以下实体。

#### 设备追踪器

每辆车辆都会获得一个以该车辆命名的设备追踪器实体。它使用 GPS 作为其来源类型，并根据车辆的 GPS 坐标报告 `home`、`not_home` 或地理位置区域（zone）名称。

#### 传感器

每辆车辆还会获得以下传感器。例如，`sensor.2021_toyota_camry_odometer`。

- **里程表**
  - **描述**：由追踪器报告的车辆里程表读数。该传感器以英里为单位，并按您的单位系统显示。
- **速度**
  - **描述**：车辆的当前速度。该传感器以英里/小时为单位，并按您的单位系统显示。
- **电池电压**
  - **描述**：车辆的电池电压。LoJack 设备报告的是电池电压，而非电量百分比。该传感器显示在设备页面的 **诊断** 下方。
- **最后报告位置的时间**
  - **描述**：车辆上次报告其位置的时间。该传感器显示在设备页面的 **诊断** 下方。

所有传感器会在每次轮询时与设备追踪器一起更新，并在无法访问 Spireon API 时变为不可用。

## 数据更新

**LoJack** 集成默认每 5 分钟从 Spireon 云端 API {% term polling "polling 轮询" %} 一次数据。每次轮询都会获取 Spireon 服务器上缓存的最新车辆数据（位置和遥测数据）。它_不会_命令车辆硬件获取新的 GPS 定位。服务器端缓存会在车辆的 LoJack 硬件定期报告时更新（报告间隔由 LoJack 硬件和固件决定，不可配置）。

调用 `homeassistant.update_entity` 动作会重新获取已存储在 Spireon 服务器上的最新车辆数据，同时刷新设备追踪器和传感器。这种方式快速且开销小，但只会返回服务器上已有的数据。如果车辆最近没有报告，您将获得过时的数据。当您希望以比每 5 分钟更高的频率检查车辆，或者需要快速、低开销的更新时，可以使用此方法。

## 示例

### 到达和离开通知

```yaml
automation:
  - alias: "Notify when vehicle arrives home"
    triggers:
      - trigger: state
        entity_id: device_tracker.lojack_camry
        to: "home"
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          message: "Your vehicle has arrived home."
```

## 已知限制

- 所有数据都通过 Spireon 云端 API 传输。如果 Spireon 服务器宕机，集成将无法获取位置数据。
- 该集成使用云端轮询。没有 webhook 或推送机制，因此位置更新取决于轮询间隔。
- LoJack 硬件的报告间隔由 LoJack 固件决定，用户或集成均无法配置。
- LoJack by Spireon 主要在美国提供。国际可用性可能有所不同。
- 该集成不支持创建或管理 LoJack 地理围栏。请改用 Home Assistant 的 {% term zones "zones 地理位置区域" %} 来实现地理围栏功能。
- 该集成不支持远程命令（不支持远程启动、锁定/解锁或类似的车辆命令）。
- 每个 LoJack/Spireon 账户都需要其自己的配置条目。您无法将多个账户的车辆合并到一个条目中。

## 故障排除

### 无法连接到 LoJack 服务器

#### 症状：“无法连接到 LoJack 服务器”

在尝试设置或使用该集成时，您看到“无法连接到 LoJack 服务器”的错误。

#### 描述

这意味着集成无法访问 Spireon 云端 API。问题可能出在您的互联网连接上，或者是 Spireon 服务器临时故障。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 确认您的互联网连接正常工作。
2. 通过尝试登录 Spireon 网站或移动应用，检查 Spireon/LoJack API 是否在线。
3. 如果 Spireon API 正在经历临时故障，请稍后重试。

### 凭据无效

#### 症状：“用户名或密码无效”

在尝试设置该集成时，您看到“用户名或密码无效”的错误。

#### 描述

您输入的凭据与任何有效的 Spireon/LoJack 账户都不匹配。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 确认您的凭据在官方 Spireon/LoJack 网站或移动应用上有效。
2. 确保您使用的用户名格式正确（通常是电子邮件地址）。
3. 如果您最近更改了密码，请使用[重新身份验证流程](#reauthentication)。

### 位置数据过时

如果位置数据看起来已过时：

1. 请记住，默认轮询间隔为 5 分钟，因此数据可能最多有 5 分钟的延迟。
2. 如果车辆的硬件最近没有报告，Spireon 服务器可能缓存了旧数据。车辆硬件按其自身的时间表报告，该时间表不可配置。
3. 使用 `homeassistant.update_entity` 动作从服务器重新获取最新的缓存位置。

### 车辆未显示

如果您账户中的某辆车辆没有出现在 Home Assistant 中：

1. 确认该车辆已在您的 Spireon/LoJack 账户中注册并激活。
2. 检查当您登录 Spireon 网站时该车辆是否显示。
3. 尝试移除并重新添加该集成。

### 启用调试日志

有关如何启用和使用调试日志的更多信息，请参阅[调试日志和诊断](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)文档。

要为 LoJack 集成启用调试日志，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 中：

```yaml
logger:
  default: info
  logs:
    homeassistant.components.lojack: debug
    lojack_api: debug
```

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

移除该集成会使 Home Assistant 与 Spireon/LoJack 服务断开连接。您的 Spireon/LoJack 账户和车辆注册不受影响。
