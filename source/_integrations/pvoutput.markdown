---
description: 在 Home Assistant 中使用 PVOutput 的说明。
ha_release: 0.33
ha_domain: pvoutput
related:
  - docs: /docs/configuration/troubleshooting/#debug-logs-and-diagnostics
    title: 调试日志和诊断
---

**PVOutput** {% term integration %} 集成会将您 [PVOutput](https://pvoutput.org/) 账户中的数据引入 Home Assistant。PVOutput 是一项用于共享、比较和监控实时太阳能光伏（PV）系统数据的免费服务。如果您已经将逆变器或记录仪的数据上传到 PVOutput，此集成可让您在 Home Assistant 中显示这些数据，而无需再针对逆变器直接运行第二个集成。

此集成的使用场景包括：

- 在 Home Assistant 仪表盘上监控太阳能系统当前的发电量和用电量。
- 跟踪每日发电量和用电量随时间的变化。
- 在[能源仪表盘](/home-assistant/docs/energy/)中使用您的太阳能数据进行长期统计。
- 根据系统当前的发电量触发自动化。

## 前提条件

在设置此集成之前，您需要一个至少注册了一个系统的 [PVOutput](https://pvoutput.org/) 账户。您还需要从 PVOutput 账户中获取以下信息：

- **API 密钥**：可在[账户设置页面](https://pvoutput.org/account.jsp)获取。如果尚未启用，请先启用 API 访问。
- **系统 ID**：您要跟踪的系统的数字 ID。它列在同一个账户设置页面上，位于您注册的系统旁边。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "您的 PVOutput API 密钥。您可以在 [PVOutput 账户设置页面](https://pvoutput.org/account.jsp)上找到它。"
System ID:
  description: "您要跟踪的系统的数字系统 ID。列在同一账户设置页面上您注册的系统下方。"
{% endconfiguration_basic %}

要跟踪多个系统，请为每个系统分别设置一次集成。

## 支持的功能

### 传感器

此集成为每个已配置的 PVOutput 系统创建一个设备，并带有以下传感器：

- **发电量（Energy generation）**
  - **描述**：系统今日产生的总能量，单位为 Wh。
  - **设备类别**：Energy
- **用电量（Energy consumption）**
  - **描述**：今日消耗的总能量，单位为 Wh。仅在您的系统向 PVOutput 上传用电数据后才会添加。
  - **设备类别**：Energy
- **发电功率（Power generation）**
  - **描述**：系统当前的功率输出，单位为 W。
  - **设备类别**：Power
- **用电功率（Power consumption）**
  - **描述**：当前的功率消耗，单位为 W。仅在您的系统向 PVOutput 上传用电数据后才会添加。
  - **设备类别**：Power
- **效率（Efficiency）**
  - **描述**：系统的归一化输出，单位为 kWh/kW。这使您可以比较不同规模系统的输出。
- **温度（Temperature）**
  - **描述**：系统报告的逆变器或面板温度，单位为 °C。仅在您的系统上传温度数据后才会添加。默认禁用。
  - **设备类别**：Temperature
- **电压（Voltage）**
  - **描述**：系统报告的直流或交流电压，单位为 V。仅在您的系统上传电压数据后才会添加。默认禁用。
  - **设备类别**：Voltage
- **最后报告时间（Last reported）**
  - **描述**：您的系统上次向 PVOutput 报告状态的时间。使用它可以发现停止发送数据的上传器。
  - **设备类别**：Timestamp

您会获得哪些传感器取决于您的 PVOutput 上传器发送的内容。发电量、发电功率、效率和最后报告时间传感器始终会添加。用电量、温度和电压传感器只有在您的系统报告了相应数值后才会添加。如果您的上传器稍后开始发送这些数值之一，匹配的传感器会自动添加，无需重启 Home Assistant。

由早期版本集成添加的传感器会被保留，即使您的系统没有报告相应数值。已启用的传感器将显示为未知。

## 数据更新

此集成每 2 分钟通过互联网轮询一次 PVOutput 以获取更新的系统状态。PVOutput 本身对其 API 施加了速率限制，因此轮询间隔是固定的，无法缩短。

## PVOutput 自动化示例

使用 PVOutput 传感器来接收有关太阳能系统的通知，或在使用太阳能电力时运行电器。在 {% my automations title="**Settings** > **Automations & scenes**" %} 中创建一个自动化，并使用下面的触发器、条件和动作。

{% include docs/paste_yaml_tip.md %}

### 自动化：发电量低于阈值时通知

如果您的太阳能系统在白天发电量低于 100 W，则发送通知，这可能表明有云层遮挡、阴影或系统出现问题。

- **触发器**：数值状态，PVOutput **发电功率**传感器低于 `100` 持续 15 分钟
- **条件**：
  - 太阳，日出后，偏移量为 1 小时
  - 太阳，日落前，偏移量为负 1 小时
- **动作**：通知：发送通知消息
  - **消息**：发电量意外偏低。

{% details "低发电量通知的 YAML 示例" %}

将实体 ID 替换为您的 PVOutput 系统和通知设备的实体 ID。

{% example %}
automation: |
  alias: "Low solar generation alert"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_system_power_generation
      below: 100
      for:
        minutes: 15
  conditions:
    - condition: sun
      after: sunrise
      after_offset: "01:00:00"
    - condition: sun
      before: sunset
      before_offset: "-01:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Solar"
        message: "Power generation is unexpectedly low."
{% endexample %}

{% enddetails %}

### 自动化：上传器停止发送数据时通知

当您的上传器停止发送数据时，PVOutput 会继续返回当天的最后状态，因此其他传感器会继续显示其最后的数值。如果在太阳升起时您的系统已有一小时未报告任何数据，则发送通知。

该模板仅在白天为真，因此每晚都会重置，并可在第二天再次触发。

- **触发器**：模板，使用下方 YAML 示例中的模板
- **动作**：通知：发送通知消息
  - **消息**：PVOutput 已超过一小时未收到您系统的数据。

{% details "上传器停滞通知的 YAML 示例" %}

将实体 ID 替换为您的 PVOutput 系统和通知设备的实体 ID。

{% example %}
automation: |
  alias: "PVOutput uploader stopped"
  triggers:
    - trigger: template
      value_template: >
        {{ is_state('sun.sun', 'above_horizon')
           and has_value('sensor.my_system_last_reported')
           and now() - states('sensor.my_system_last_reported') | as_datetime
             > timedelta(hours=1) }}
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Solar"
        message: "PVOutput has not received data from your system for over an hour."
{% endexample %}

{% enddetails %}

### 自动化：太阳能发电量高时运行电器

当太阳能发电量超过阈值时，打开高耗电电器，例如洗碗机或泳池水泵。

- **触发器**：数值状态，PVOutput **发电功率**传感器高于 `2000` 持续 5 分钟
- **动作**：开关：打开
  - **目标**：您的电器开关

{% details "使用太阳能运行电器的 YAML 示例" %}

将实体 ID 替换为您的 PVOutput 系统和电器的实体 ID。

{% example %}
automation: |
  alias: "Run dishwasher on solar"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_system_power_generation
      above: 2000
      for:
        minutes: 5
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.dishwasher
{% endexample %}

{% enddetails %}

## 已知限制

- 此集成是只读的。它无法将数据推送回 PVOutput。
- 添加哪些传感器取决于您的 PVOutput 上传器发送的内容。如果您的上传器只报告发电量，则不会添加用电量、温度和电压传感器。
- 传感器永远不会被自动移除。如果您的上传器停止发送某个数值，匹配的传感器会保留并显示为未知。
- 2 分钟的轮询间隔是固定的，以保持在 PVOutput 的 API 速率限制之内，无法更改。
- PVOutput 不会告知系统使用的时区。此集成假定您的 PVOutput 系统与 Home Assistant 处于同一时区。如果不是，最后报告时间传感器将存在时区差异的偏差。

## 故障排除

### 身份验证无效

如果您看到“身份验证无效”错误，可能是您的 API 密钥错误，或者您的 PVOutput 账户禁用了 API 访问。前往 [PVOutput 账户设置页面](https://pvoutput.org/account.jsp)，确保已启用 API 访问，并复制当前的 API 密钥。然后在 Home Assistant 中集成卡片上选择**重新配置**，输入新的密钥。

### 所有传感器都不可用

如果设置后不久所有传感器都不可用，请验证：

1. 您的 PVOutput 系统正在积极上传数据。您可以在 [PVOutput 实时页面](https://pvoutput.org/)上检查。
2. 您输入的系统 ID 与属于您账户的系统匹配。
3. 您的 Home Assistant 实例可以访问互联网。

### 传感器显示过时的数值

如果传感器一直显示相同的数值，请检查**最后报告时间**传感器。如果它显示的是旧时间，说明您的上传器已停止向 PVOutput 发送数据。请检查您的逆变器、记录仪或上传软件，而不是集成本身。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
