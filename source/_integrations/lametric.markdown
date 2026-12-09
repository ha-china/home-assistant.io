---
description: 将 LaMetric TIME 和 SKY 集成到 Home Assistant 的说明。
ha_release: 0.49
ha_domain: lametric
related:
  - docs: /docs/configuration/troubleshooting/#debug-logs-and-diagnostics
    title: 调试日志和诊断
---

**LaMetric** {% term integration %} 集成可让您将 [LaMetric TIME](https://lametric.com/) 智能时钟或 LaMetric SKY 智能灯与 Home Assistant 集成，以便在设备上显示通知、图表和其他可视化更新。

此集成的用例包括：

- 当家中发生事件时向时钟发送通知，例如门铃响、快递到达或洗衣机完成。
- 显示家中最近能耗、温度或任何其他数值的图表。
- 通过自动化控制设备的亮度、音量和蓝牙状态。
- 循环切换时钟的应用或关闭通知，而无需触碰设备。

## 支持的设备

以下 LaMetric 设备已知受支持：

- [LaMetric TIME](https://lametric.com/)
- [LaMetric SKY](https://lametric.com/)

屏幕保护程序时间实体在 LaMetric SKY 上不可用。音量和蓝牙实体仅在设备报告支持音频和蓝牙时才会添加，而运行最新固件的 LaMetric SKY 不支持这些功能。

## 前提条件

您的 LaMetric 设备必须已通电，并与 Home Assistant 连接到同一本地网络。在大多数情况下，设备会被自动发现。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您的 LaMetric 设备的主机名或 IP 地址。仅在手动添加设备或通过按下设备按钮添加时才需要。"
API key:
  description: "设备 API 密钥，您可以在 LaMetric 开发者门户中找到。仅在手动添加设备时才需要。"
{% endconfiguration_basic %}

在设置过程中，您可以在三种方法之间进行选择：

- **按下按钮**：输入设备的主机名或 IP 地址，然后在设备要求时的一分钟内按下设备顶部的按钮。设备会自行提供其 API 密钥。此方法不需要 LaMetric 账户，适用于 2022 年及以后的设备。
- **自动**：使用您的 LaMetric 账户登录，让 Home Assistant 为您获取您的设备及其凭据。
- **手动**：输入设备的主机名或 IP 地址以及 API 密钥。此方法不需要 LaMetric 账户。

当 Home Assistant 发现您的设备，或要求您重新进行身份验证时，它会首先检查设备是否支持按钮按下。如果支持，设置将直接进入按下按钮的步骤。如果不支持（例如较旧的 LaMetric TIME），则仅提供其他两种方法。

## 支持的功能

### 按钮

- **下一个应用**
  - **描述**：切换到 LaMetric 设备上显示的下一个应用。
  - **实体类别**：配置
- **上一个应用**
  - **描述**：切换到 LaMetric 设备上显示的上一个应用。
  - **实体类别**：配置
- **关闭当前通知**
  - **描述**：关闭当前显示的通知。
  - **实体类别**：配置
- **关闭所有通知**
  - **描述**：关闭所有排队的通知。
  - **实体类别**：配置

### 数字

- **亮度**
  - **描述**：以百分比控制显示屏的亮度。
  - **实体类别**：配置
- **音量**
  - **描述**：以百分比控制设备的音量。
  - **实体类别**：配置

### 选择

- **亮度模式**
  - **描述**：选择亮度是手动设置还是根据环境光线自动设置。
  - **实体类别**：配置
- **屏幕保护程序模式**
  - **描述**：选择屏幕保护程序何时开启：在天黑时，或按照使用屏幕保护程序时间实体设置的时间表。仅提供设备支持的模式。要切换到时间表，请先设置其开始和结束时间。在 LaMetric SKY 上不可用。
  - **实体类别**：配置

### 传感器

- **Wi-Fi 信号**
  - **描述**：当前的 Wi-Fi 信号强度（百分比）。
  - **实体类别**：诊断

### 开关

- **蓝牙**
  - **描述**：打开或关闭设备的蓝牙无线电。
  - **实体类别**：配置
- **屏幕保护程序**
  - **描述**：打开或关闭屏幕保护程序。这会保持屏幕保护程序模式和时间表不变。在 LaMetric SKY 上不可用。
  - **实体类别**：配置

### 时间

- **屏幕保护程序开始时间**
  - **描述**：基于时间的屏幕保护程序开始的时间，使用您的 Home Assistant 时区。
  - **实体类别**：配置
- **屏幕保护程序结束时间**
  - **描述**：基于时间的屏幕保护程序结束的时间，使用您的 Home Assistant 时区。
  - **实体类别**：配置

更改时间只会更改时间表。如果屏幕保护程序设置为在天黑时开启，它将保持该设置。

设备只有在同时设置两个时间时才会接受。如果您从未在设备上设置过屏幕保护程序时间，设置其中一个时间会将两个时间都设置为该时间，直到您设置另一个时间。

设备以 UTC 存储这些时间。夏令时更改后，时间会偏移一小时，因此如有需要请重新设置。

这些实体在 LaMetric SKY 上不可用。

### 更新

该集成提供一个更新实体，用于显示您的 LaMetric 设备是否有固件更新可用。

{% include integrations/actions.md %}

## 通知

您可以通过两种方式向 LaMetric 设备发送通知：使用通知实体（推荐）或旧版通知操作。

### 通知实体

每个 LaMetric 设备都提供一个通知实体，您可以将其与 [`notify.send_message`](/home-assistant/actions/notify.send_message/) 操作一起使用。这是发送通知的推荐方式。

该实体以您的设备命名。例如，名为“My LaMetric”的设备提供实体 `notify.my_lametric`。

要发送消息，请指定该实体并提供消息文本：

```yaml
action: notify.send_message
target:
  entity_id: notify.my_lametric
data:
  message: "Hello from Home Assistant!"
```

通知实体仅支持消息文本。要使用下文描述的其他选项，请使用旧版通知操作。

### 旧版通知操作

添加到 Home Assistant 的每个 LaMetric 设备也有自己的 `notify.` 操作。操作名称与您在 LaMetric 账户中显示的设备名称相匹配。例如，如果您有一个名为“My LaMetric”的设备，则操作为 `notify.my_lametric`。

针对 LaMetric 设备的通知操作接受以下额外的可选参数：

{% configuration "notification" %}
icon:
  description: "图标或动画的 ID。完整的图标列表及其 ID 可在 [LaMetric 图标库](https://developer.lametric.com/icons) 中找到。"
  required: false
  type: string
cycles:
  description: "通知显示的次数。设置为 `0` 可使其一直显示在屏幕上，直到被关闭。"
  required: false
  type: integer
  default: 1
priority:
  description: "定义通知的优先级。允许的值为 `info`、`warning` 和 `critical`。"
  required: false
  type: string
  default: info
icon_type:
  description: "定义通知的性质。允许的值为 `none`、`info` 和 `alert`。"
  required: false
  type: string
  default: none
sound:
  description: "随通知播放的声音。有关支持的声音列表，请参阅[通知声音](#notification-sounds)。"
  required: false
  type: string
  default: none
sound_url:
  description: "随通知播放的 MP3 文件，而不是内置声音：可以是 Home Assistant 中文件的媒体源 ID，或该文件的 URL。如果同时提供了 `sound`，则在无法获取该文件时播放该声音。"
  required: false
  type: string
repeat:
  description: "随通知播放声音的次数。设置为 `0` 可持续播放，直到通知被关闭。不适用于从 URL 获取的声音。"
  required: false
  type: integer
  default: 1
{% endconfiguration %}

## 数据更新

该集成每 30 秒通过本地网络轮询一次 LaMetric 设备以获取最新状态。

## 示例

### 到达时通知

当有人到达学校时，向 LaMetric 设备发送通知，并带有自定义声音、图标和优先级：

```yaml
alias: "Send notification on arrival at school"
triggers:
  - trigger: state
    entity_id: device_tracker.tom_mobile
    from: "not_home"
    to: "school"
actions:
  - action: notify.my_lametric
    data:
      message: "Tom has arrived at school!"
      data:
        sound: "notification"
        icon: "51"
        cycles: 0
        priority: "critical"
        icon_type: "info"
```

### 带声音的门铃通知

当门铃被按下时，在 LaMetric 设备上播放声音并显示消息：

```yaml
alias: "Doorbell notification"
triggers:
  - trigger: state
    entity_id: binary_sensor.doorbell
    to: "on"
actions:
  - action: notify.my_lametric
    data:
      message: "Ding dong!"
      data:
        sound: "knock-knock"
        icon: "a13710"
        priority: critical
        icon_type: alert
```

## 通知声音

以下通知声音可在通知和操作调用中与 `sound` 参数一起使用。要播放您自己的声音，请使用 `sound_url` 参数：从 Home Assistant 的媒体中选择一个 MP3 文件，或输入其 URL。设备会获取并播放该文件，因此它必须能够在网络上访问 Home Assistant 或该 URL。

- `alarm1`
- `alarm2`
- `alarm3`
- `alarm4`
- `alarm5`
- `alarm6`
- `alarm7`
- `alarm8`
- `alarm9`
- `alarm10`
- `alarm11`
- `alarm12`
- `alarm13`
- `bicycle`
- `car`
- `cash`
- `cat`
- `dog`
- `dog2`
- `energy`
- `knock-knock`
- `letter_email`
- `lose1`
- `lose2`
- `negative1`
- `negative2`
- `negative3`
- `negative4`
- `negative5`
- `notification`
- `notification2`
- `notification3`
- `notification4`
- `open_door`
- `positive1`
- `positive2`
- `positive3`
- `positive4`
- `positive5`
- `positive6`
- `statistic`
- `thunder`
- `water1`
- `water2`
- `win`
- `win2`
- `wind`
- `wind_short`

## 已知限制

- 该集成通过本地网络与 LaMetric 设备通信。如果设备无法访问，其实体将变为不可用。
- 当 LaMetric 设备通过计算机的 USB 端口供电时，显示屏亮度会受到限制。要获得完整亮度，请使用合适的 USB 充电器。
- 内置声音列表由设备固件固定。要播放其他声音，请使用带有 MP3 文件的 `sound_url`。

## 故障排除

### 亮度无法达到 100%

当 LaMetric 通过计算机的 USB 端口供电时，亮度会受到限制。要获得完整亮度，请使用合适的 USB 充电器。

### 手动设置期间无法连接

如果您在手动添加设备时看到“无法连接”错误，请验证：

1. 设备已通电并连接到您的网络。
2. 您输入的主机名或 IP 地址正确。
3. API 密钥与 LaMetric 开发者门户中显示的密钥一致。

### 展台模式下通知不显示

当 LaMetric 设备处于展台模式时，它只接受 `critical` 优先级的通知，并拒绝所有其他通知，并显示消息“当前模式仅允许优先级为 'critical' 的通知”。

通知实体始终以 `info` 优先级发送通知。要向处于展台模式的设备发送通知，请使用 `lametric.message` 操作或[旧版通知操作](#legacy-notify-action)，并将优先级设置为 `critical`。

## 使用您自己的 LaMetric 应用程序凭据

如果您不想使用 Home Assistant 账户关联服务，可以手动设置 LaMetric 应用程序。

不过，在当前阶段，在集成设置期间选择**手动输入**选项更为简单。这可以避免使用账户关联服务，并且不需要以下任何步骤。

如果您仍想设置自己的 LaMetric 应用程序以导入您的 LaMetric 设备，请按照以下步骤操作：

1. 在 [developer.lametric.com](https://developer.lametric.com) 上使用您的 LaMetric 账户登录。
2. 选择 **Create** 并选择 [Notification](https://developer.lametric.com/applications/createsource) 应用。
3. 填写表单。您几乎可以在字段中填写任何内容，只需填写即可：
    - **App Name**：Home Assistant
    - **Description**：Home Assistant
    - **Redirect URI**：`https://my.home-assistant.io/redirect/oauth`
    - **Privacy Policy**：`http://localhost/`
    - 勾选 **basic** 和 **read_devices** 权限复选框。
    - 选择 **Save**。
4. 您将被引导至您的 [Notification Apps 列表](https://developer.lametric.com/applications/sources)。选择 **Home Assistant** 并复制您的 Client ID 和 Client Secret。

然后，您可以将凭据添加到[应用程序凭据](/home-assistant/integrations/application_credentials/)并设置该集成。

{% details "I have manually disabled My Home Assistant" %}

如果您的安装中没有 [My Home Assistant](/home-assistant/integrations/my)，您可以改用 `<HOME_ASSISTANT_URL>/auth/external/callback` 作为重定向 URI。

`<HOME_ASSISTANT_URL>` 必须与配置和身份验证过程中使用的相同。

内部示例：`http://192.168.0.2:8123/auth/external/callback`、`http://homeassistant.local:8123/auth/external/callback`。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外的步骤。

{% include integrations/remove_device_service.md %}
