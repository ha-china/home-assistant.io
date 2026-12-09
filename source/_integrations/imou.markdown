---
description: 将 Imou 智能设备集成到 Home Assistant。
ha_release: 2026.7
ha_domain: imou
---

**Imou** {% term integration %} 集成使用您的 App ID 和 App secret 连接到 [Imou 开放平台](https://open.imoulife.com)。与您的平台账户关联的设备会被自动发现。

通道设备会提供 **Live view SD** 和 **Live view HD** 摄像头实体。根据云 API 对每个设备的报告，该集成还会创建警报控制面板、按钮、开关、警报器、选择、二进制传感器和传感器实体。完整列表请参见[支持的功能](#supported-functionality)。

## 使用场景

- 观看在线摄像头的实时视频流或静态图像。
- 查看摄像头、网关或插座是在线、休眠还是升级中。
- 布防或撤防受支持的网关。
- 打开或关闭受支持的插座，并读取其用电量。
- 当受支持的门窗传感器打开时收到通知。

## 支持的设备

该集成支持已添加到您的 Imou 开放平台账户并被云 API 报告的 Imou 摄像头、网关、插座和传感器。它不会添加 Home Assistant 仅在本地网络上看到的设备。

出现哪些实体取决于设备。例如，只有当设备支持云台控制时才会创建上下左右按钮，只有当设备报告电池电量时才会出现电池传感器。

您可以在 Imou 开放平台或 Imou 应用中添加或移除设备。Home Assistant 会在下次刷新时获取更改。请参见[数据更新](#data-updates)。

## 前提条件

在使用 Imou 集成之前，请先创建一个 Imou 开放平台应用：

1. 访问 [Imou 开放平台](https://open.imoulife.com)。
2. 注册或登录您的 Imou 账户，然后打开**控制台**。
3. 前往**应用信息**以获取 **App ID** 和 **App secret**。
4. 在 Imou 开放平台或 Imou 手机应用中添加您的 Imou 设备，使其显示在您的账户中。

{% include integrations/config_flow.md %}

Home Assistant 可以通过 MAC 地址在本地网络上发现 Imou 和 Lechange 设备。打开已发现的 Imou 集成会显示与手动添加相同的设置表单：输入您的 Imou 开放平台 App ID、App secret 和服务器区域。已发现的设备不会自动添加到您的账户中。

{% configuration_basic %}
App ID:
  description: 您的 Imou 开放平台应用中的 App ID。
App secret:
  description: 您的 Imou 开放平台应用中的 App secret。
Server region:
  description: 您账户的 API 区域。请选择距离您账户注册地最近的区域。
{% endconfiguration_basic %}

添加集成时，请选择与您的开放平台账户匹配的**服务器区域**：

- **新加坡（亚太）**（`sg`）
- **欧洲**（`eu`）
- **北美**（`na`）
- **中国**（`cn`）

这些区域对应集成所使用的 API 端点。

现有条目会保留其已使用的服务器。如果它之前保存为**欧洲**或**北美**，Home Assistant 会将保存的**服务器区域**更改为该服务器的名称。如果名称与您的账户不匹配，请按照下文说明更新**服务器区域**。

### 更新凭据和服务器区域

设置完成后，您可以在不移除集成的情况下更改 **App secret** 和**服务器区域**：

1. 前往 {% my integrations title="**设置** > **设备与服务**" %}。
2. 选择 **Imou** 集成，然后选择**配置**。
3. 输入更新后的 **App secret** 并选择正确的**服务器区域**。

Home Assistant 在保存更改之前会向 Imou 开放平台验证凭据。

如果在正常运行期间平台拒绝了您的 App ID 或 App secret，Home Assistant 会提示您**重新认证**。当只有 App secret 发生变化且您正在修复认证错误时，请使用该流程。

## API 使用

Imou 开放平台的 API 使用限制适用于您的 App ID：

1. 每个 App ID 每月包含 30,000 次免费 API 请求。超出后的请求将被拒绝，直到您添加配额（按[公布的单价](https://open.imoulife.com/price)计费）或当月重置。
2. API 端点按区域划分。请在设置期间选择匹配的**服务器区域**。详情请参见[开发规范](https://open.imoulife.com/book/http/develop.html)。
3. 更多 API 文档，请参见[开发文档](https://open.imoulife.com/book/en)中的 HTTP 接口部分。

## 支持的功能

### 摄像头

每个带有摄像头画面的设备通道会提供两个摄像头实体：

- **Live view SD**：标清云端实时视频流（默认启用）。
- **Live view HD**：高清云端实时视频流（默认禁用；如需高清，请在实体设置中启用）。

当设备在线时，您可以查看静态图像或启动实时视频流。

### 按钮

当云 API 报告设备支持某项操作时，集成会提供按钮实体：


- **PTZ up**、**PTZ down**、**PTZ left**、**PTZ right**：将摄像头镜头朝相应方向移动。每次按下会使镜头移动一小段时间。设备必须支持 PTZ。
- **Mute**：使受支持的网关设备静音警报音频。
- **Restart**：远程重启设备（受支持时显示重启设备类别）。

### 开关

当云 API 报告设备支持某项切换功能时，集成会提供开关实体。

主要控制：

- **Abnormal sound alarm**：切换异常声音检测警报。
- **Audio recording**：在受支持的摄像头上切换录音功能。
- **Human detection**：在受支持的摄像头上切换人形检测。
- **Indicator light**：在受支持的型号上切换设备状态指示灯 LED。
- **Motion detection**：在受支持的摄像头上切换移动侦测。
- **Plug switch**：控制受支持的 IoT 插座设备的主电源继电器。
- **Privacy mode**：在受支持的型号上启用隐私模式，关闭或禁用摄像头镜头。
- **White light**：在受支持的型号上手动切换摄像头白光 LED 补光灯。

设备设置（**Configuration** 类别）：

- **Alarm-linked siren**：在受支持的型号上将设备警报器与警报事件关联。
- **Alarm-linked white light**：在受支持的型号上将白光与警报事件关联。
- **Flip image**：在受支持的型号上将摄像头图像垂直翻转。
- **Pet detection**：在受支持的摄像头上切换宠物检测。
- **Prompt sound**：在受支持的型号上切换提示音。
- **Smart tracking**：在受支持的摄像头上切换智能追踪。
- **Wide dynamic range**：在受支持的摄像头上切换宽动态范围。

### 警报器

在受支持的摄像头和网关上，当云 API 报告警报器可以启动或停止时，集成会提供一个**警报器**实体。

- **打开**会鸣响警报器。
- **关闭**会停止警报器。

云 API 不会报告警报器是否正在鸣响。在您打开或关闭警报器之前，状态为**未知**。如果设备支持这两种命令，状态随后会显示您发送的最后一条命令。这可能与设备实际状态不符，例如警报器自行停止时。由于 Home Assistant 无法读取真实状态，仪表盘会显示单独的打开和关闭按钮，而不是切换开关。

**Alarm-linked siren** 是一个独立的开关。它仅将警报器与警报事件关联。

### 警报控制面板

在受支持的网关和集线器上，集成会提供一个以设备命名的警报控制面板实体。在用户界面中，当云 API 报告设备支持这些操作时，可以使用**在家布防**、**外出布防**和**撤防**。实体状态会相应显示在家布防、外出布防或已撤防。

### 选择

当云 API 报告设备支持某项选项时，集成会提供以下选择实体：

设备设置（**Configuration** 类别）：

- **Night vision mode**：在受支持的摄像头上选择夜视模式。
- **Volume**：在受支持的设备上选择静音、低、中或高音量。

在带有已保存预置位的受支持 PTZ 摄像头上：

- **Go to collection point**：选择一个预置位以将摄像头移动到该位置。移动完成后，选择会返回其提示选项，以便您选择另一个预置位。

### 二进制传感器

当云 API 报告设备支持接触状态时，集成会提供以下二进制传感器实体：

- **Door**：受支持设备上门或窗接触传感器的打开或关闭状态。

### 传感器

当云 API 报告设备支持某项测量时，集成会提供传感器实体。每个设备只会创建受支持的传感器类型。

- **Battery**：受支持的电池供电设备上的电池电量百分比。
- **Temperature**：受支持的型号上的当前环境温度（摄氏度）。
- **Humidity**：受支持的型号上的当前相对湿度（百分比）。
- **Power**、**Voltage**、**Current**：受支持的 IoT 插座和用电监测设备上的实时电气测量值。
- **Energy consumption**：受支持的插座设备上消耗的总电能（千瓦时）。
- **Usage duration**：受支持的插座设备上的总运行时间（分钟）。
- **Cycles today**：受支持的插座设备当天的开关循环次数。
- **Storage used**：存储使用率（百分比）。当存储介质不可用或报告异常情况时，实体状态为 `unknown`。
- **Status**：设备连接状态（`online`、`offline`、`sleep` 或 `upgrading`）。当设备离线时，该传感器仍然可用，因此您仍可以看到其最后报告的状态。

电池、存储使用和状态传感器显示在设备页面的**诊断**下。其他传感器显示在**传感器**下。

## 数据更新

该集成每 2 分钟{% term polling "polling 轮询" %}一次 Imou 云端。每次轮询都会刷新设备列表以及账户中已有设备的状态。

- 您在 Imou 应用或开放平台中添加的设备会在下次轮询时被添加，包括其实体。
- 您从账户中移除的设备会从 Home Assistant 中移除，包括其实体。
- 命令（例如开关、按钮、选择、警报器或警报控制面板操作）会立即发送。电池、电量、在线状态等测量值会在下次轮询时更新。

## 示例

{% include docs/paste_yaml_tip.md %}

将 `notify.my_device` 替换为您自己的通知实体，例如您的手机。

### 自动化：摄像头离线时通知

- **触发器**：状态
  - **实体**：客厅 Status
  - **到**：Disconnected
- **动作**：发送通知消息
  - **目标**：My device（`notify.my_device`）
  - **消息**：客厅摄像头已离线。

{% details "摄像头离线的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the living room camera is offline"
  triggers:
    - trigger: state
      entity_id: sensor.living_room_status
      to: "offline"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The living room camera is offline."
{% endexample %}

{% enddetails %}

### 自动化：门打开时通知

- **触发器**：状态
  - **实体**：前门
  - **到**：Open
- **动作**：发送通知消息
  - **目标**：My device（`notify.my_device`）
  - **消息**：前门已打开。

{% details "门打开的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the front door opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The front door opened."
{% endexample %}

{% enddetails %}

## 安全与隐私注意事项

该集成与 Imou 云服务通信。设备控制命令通过 Imou 服务器发送。在继续之前，请查阅 Imou 的[隐私政策](https://open.imoulife.com/book/http/privacy.html)和服务条款。

## 故障排除

### App ID 或 App secret 无效

请验证 **App ID**、**App secret** 和**服务器区域**是否与您的 Imou 开放平台应用和账户区域匹配。

如果您更改了 **App secret**，Home Assistant 可能会要求您重新认证 Imou 集成。输入新的 **App secret** 即可；您无需移除集成。您也可以随时通过**配置**更新 **App secret** 和**服务器区域**（请参见[更新凭据和服务器区域](#updating-credentials-and-server-region)）。

### API 配额消耗过快

该集成每 2 分钟轮询一次平台。对于一台设备，每次轮询至少发送两个请求：设备列表和设备状态。30 天内约为 43,000 个请求，超过了 30,000 个免费请求。设备越多，以及传感器等额外读数，消耗越多。当配额用尽时，在您添加配额或当月重置之前，设备列表、实时画面和控制都无法连接云端。

在开放平台控制台中打开**我的资源**以查看或添加配额，然后重新加载 Imou 集成。

### 设备未出现

请确认设备与 App ID 位于同一个开放平台账户中，并且**服务器区域**与该账户匹配。仅通过网络上的 MAC 地址发现的设备不会被自动添加。在 Imou 应用中添加设备后，请等待下次轮询（最多 2 分钟）或重新加载集成。

### 实时画面无法启动

实时画面需要设备在线，并且 Home Assistant 能够访问 Imou 云端。**Live view HD** 默认是禁用的。如果您需要高清视频流，请启用该实体。如果标清也失败，请在 Imou 应用中检查设备以及您的月度配额。

### 按钮不可用

当设备离线或不再位于您的账户中时，按钮不可用。请确保设备有电源和网络连接，并在 Imou 应用中显示为在线。

### 开关不可用

当设备离线或不再位于您的账户中时，开关不可用。请确保设备有电源和网络连接，并在 Imou 应用中显示为在线。

### 选择不可用

当设备离线或不再位于您的账户中时，选择不可用。请确保设备有电源和网络连接，并在 Imou 应用中显示为在线。

### 二进制传感器不可用

当设备离线或不再位于您的账户中时，二进制传感器不可用。请确保设备有电源和网络连接，并在 Imou 应用中显示为在线。

### 传感器不可用

当设备离线或不再位于您的账户中时，大多数传感器不可用。请确保设备有电源和网络连接，并在 Imou 应用中显示为在线。

**Status** 传感器是个例外：当设备离线时它仍然可用，并报告 `offline`，而不是变为不可用。

### 警报器不可用

当设备离线或不再位于您的账户中时，警报器不可用。请确保设备在 Imou 应用中显示为在线。

### 警报控制面板不可用

当设备离线或不再位于您的账户中时，警报控制面板不可用。请确保网关或集线器在 Imou 应用中显示为在线。

## 已知限制

- 该集成仅与 Imou 云端通信。当 Home Assistant 无法访问云端时，实时画面和控制将停止，即使设备在您的本地网络上。
- 每个 App ID 每月包含 30,000 次免费 API 请求。仅一台设备的 2 分钟轮询就会超过该数量。配额用尽后，在您添加配额或当月重置之前，云端调用将失败。请参见 [API 使用](#api-usage)。
- 在线状态、电池、电量和门窗接触状态等信息可能延迟最多 2 分钟。系统无法检测到在两次轮询之间打开又关闭的门。
- 只有当云 API 报告设备支持某项功能时，才会创建相应实体。
- **Live view HD** 默认是禁用的。
- 云 API 不会报告警报器是否正在鸣响。在您打开或关闭它之前，状态为**未知**。如果设备支持这两种命令，状态随后会显示您发送的最后一条命令，如果警报器自行停止，这可能与设备实际状态不符。请参见[警报器](#siren)。

## 移除集成

该集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
