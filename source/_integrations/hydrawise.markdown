---
description: 关于如何在 Home Assistant 中集成 Hunter Hydrawise Wi-Fi 灌溉控制系统的说明。
ha_release: 0.71
ha_domain: hydrawise
---

**Hunter Hydrawise** {% term integration %} 集成（integration）允许您将 [Hunter Hydrawise](https://hydrawise.com) Wi-Fi 灌溉控制器系统集成到 Home Assistant 中。

您可以查看各区域的浇水时间及用水量，启动和停止区域，以及暂停自动浇水计划。例如，下雨时跳过浇水、在区域开始浇水时收到通知，或在能源仪表盘上跟踪花园的用水量。

## 支持的设备

以下 Hydrawise 控制器已知受支持：

- Pro-HC
- HPC
- HCC
- 带有 WAND 模块的 X2
- HC（已停产，但仍受支持）

连接到控制器的雨水传感器和流量计同样受支持。

## 前提条件

1. 要设置 Hydrawise 集成，您必须先在
[https://app.hydrawise.com](https://app.hydrawise.com) 上注册一个在线账户。
2. 在 Hydrawise 应用的 **Account Details**（账户详情）部分生成一个 API 密钥。
3. 然后，使用您的在线登录凭据和 API 密钥来配置该集成。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
  description: "您用于登录 Hydrawise 账户的电子邮箱地址。"
Password:
  description: "您的 Hydrawise 账户密码。"
API key:
  description: "您的 Hydrawise 账户的 API 密钥。您可以在 Hydrawise 应用的 **Account Details**（账户详情）部分生成一个。"
{% endconfiguration_basic %}

## 支持的功能

该集成为每个控制器添加一个设备，并为控制器的每个灌溉区域添加一个设备。

### 控制器

- **Connectivity**（连接状态）：控制器是否已连接到 Hydrawise 云服务。
- **Rain sensor**（雨水传感器）：雨水传感器是否检测到降雨。仅在控制器连接了雨水传感器时才会添加。
- **Daily active watering time**（每日活跃浇水时间）：控制器的各区域今天的浇水时长。
- **Daily total water use**（每日总用水量）、**Daily active water use**（每日活跃用水量）和 **Daily inactive water use**（每日非活跃用水量）：今天流经流量计的总水量、区域浇水时的水量，以及没有区域浇水时的水量。仅在控制器连接了流量计时才会添加。

### 区域

- **Valve**（阀门）：打开和关闭区域。打开的区域会按照在 Hydrawise [移动或网页应用](https://www.hydrawise.com)中设置的区域默认浇水时长运行。
- **Watering**（浇水）：区域是否正在浇水。
- **Next cycle**（下一个周期）：区域下一个计划浇水周期的开始时间。
- **Remaining watering time**（剩余浇水时间）：当前浇水周期还剩多少分钟。
- **Daily active watering time**（每日活跃浇水时间）：该区域今天的浇水时长。
- **Daily active water use**（每日活跃用水量）：该区域今天的用水量。仅在控制器连接了流量计时才会添加。
- **Automatic watering**（自动浇水）：开启或关闭该区域的浇水计划。
- **Manual watering**（手动浇水）：开始或停止给该区域浇水。

当 **Automatic watering**（自动浇水）开启时，区域会遵循在 Hydrawise [移动或网页应用](https://www.hydrawise.com)中设置的智能浇水（Smart Watering）计划。当它关闭时，该区域的计划将暂停 1 年。

当 **Manual watering**（手动浇水）开启时，区域会运行 15 分钟。

{% note %}
在正常情况下，**Automatic watering**（自动浇水）开关与 Hydrawise 应用中的智能浇水计划保持一致。当雨水传感器检测到降雨或区域正在运行时，开关会关闭。当这两种情况都不存在时，开关会重新显示正确的状态。
{% endnote %}

每日用水量传感器可以添加到[能源仪表盘](/home-assistant/docs/energy/water/)中，以长期跟踪花园的用水量。每日非活跃用水量不包含在长期统计中，因为其数值在一天中可能会下降。

{% include integrations/actions.md %}

## 示例

{% include docs/paste_yaml_tip.md %}

### 自动化：下雨时跳过浇水

如果您在 Home Assistant 中有雨量计或气象站，可以在开始下雨时用它暂停某个区域的浇水计划一天。

- **触发器**：您的雨水传感器状态变为 **On**
- **动作**：Hydrawise: Suspend automatic watering of the zone, until tomorrow

{% details "下雨时跳过浇水的 YAML 示例" %}

{% example %}
automation: |
  alias: "Skip watering the front lawn when it rains"
  triggers:
    - trigger: state
      entity_id: binary_sensor.rain_gauge
      to: "on"
  actions:
    - action: hydrawise.suspend
      target:
        entity_id: binary_sensor.front_lawn_watering
      data:
        until: "{{ (now() + timedelta(days=1)).strftime('%Y-%m-%d %H:%M:%S') }}"
{% endexample %}

{% enddetails %}

### 自动化：区域开始浇水时收到通知

- **触发器**：区域的 **Watering**（浇水）二进制传感器状态变为 **Running**
- **动作**：发送通知

{% details "开始浇水时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the front lawn starts watering"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_lawn_watering
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The front lawn started watering."
{% endexample %}

{% enddetails %}

## 数据更新

**Hunter Hydrawise** 集成每 5 分钟{% term polling "polling 轮询" %}一次 Hydrawise 云服务以获取控制器和区域的状态，每小时轮询一次用水量。

Hydrawise 严格限制其 API 的使用频率。为了不超出这些限制，该集成会将请求分散到可用配额中，并在配额用尽时显示来自较早请求的数据。

控制器大约每 15 秒向 Hydrawise 云服务签到一次，有时频率更低。像打开阀门这样的命令会在控制器下次签到时生效。Home Assistant 会立即显示您设置的状态，并在稍后的更新中显示控制器报告的状态。

## 已知限制

- 该集成通过 Hydrawise 云服务工作。它需要互联网连接，且无法对控制器进行本地控制。
- 状态更新可能需要几分钟时间，如[数据更新](#data-updates)部分所述。
- 用水量传感器需要连接到控制器的流量计。
- 无法从 Home Assistant 更改浇水计划和程序。请使用 Hydrawise 应用进行更改。
- **Manual watering**（手动浇水）总是让区域运行 15 分钟，打开 **Valve**（阀门）则按其默认浇水时长运行。若要以不同的时长浇水，请使用 [start watering](/home-assistant/actions/hydrawise.start_watering/) 动作。

## 故障排除

{% details "无法设置集成" %}

### 症状："Invalid authentication"（身份验证无效）

尝试设置集成时，表单显示 "Invalid authentication" 消息。

#### 描述

Hydrawise 未接受用户名、密码或 API 密钥。

#### 解决方法

1. 确保您可以使用相同的用户名和密码登录 Hydrawise 应用。
2. 在 Hydrawise 应用的 **Account Details**（账户详情）部分生成一个新的 API 密钥，并使用新的密钥。

如果集成已经设置，但在您更改密码或 API 密钥后停止工作，Home Assistant 会要求您重新进行身份验证。您也可以自行更新凭据：前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **Hunter Hydrawise**，选择该条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Reconfigure**（重新配置）。

{% enddetails %}

{% details "实体不可用" %}

### 症状：控制器的实体不可用

#### 描述

控制器未连接到 Hydrawise 云服务，或者 Home Assistant 无法访问 Hydrawise 云服务。控制器的 **Connectivity**（连接状态）二进制传感器会显示连接情况。

#### 解决方法

1. 检查控制器是否有电，并已连接到您的 Wi-Fi 网络。
2. 检查 Hydrawise 应用是否显示控制器为在线状态。

{% enddetails %}

{% details "状态更新缓慢" %}

### 症状：某个区域已开始或停止，但 Home Assistant 几分钟后才显示

#### 描述

Home Assistant 只会在下次更新数据时才获知更改，如[数据更新](#data-updates)部分所述。

#### 解决方法

这是正常现象。更频繁地更新实体并无帮助：Hydrawise 限制了 API 的使用频率，一旦集成达到该限制，它就会显示来自较早请求的数据。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
