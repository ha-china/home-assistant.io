---
description: 介绍如何将 SmartyPlants 植物传感器与 Home Assistant 集成的说明。
ha_release: 2026.11
ha_domain: smartyplants
---

**SmartyPlants** {% term integration "integration 集成" %} 将您的 SmartyPlants 植物传感器连接到 Home Assistant。每个传感器会测量其所连接植物的土壤湿度、温度、湿度和光照。SmartyPlants 将这些读数与植物的物种信息相结合，生成健康评分和施肥倒计时。

每个传感器都会显示为一个 {% term device "device 设备" %}，其读数则作为 {% term entities "entities 实体" %}。设备以传感器所连接的植物命名。如果传感器未连接到植物，则使用传感器本身的名称。您可以将它们放在仪表盘上、绘制随时间变化的图表，并构建自动化，例如在土壤干燥时提醒浇水、在传感器电量不足时发出警告，或在光照不足的一天后打开植物生长灯。

## 支持的设备

该集成适用于任何向 SmartyPlants 云端上报数据的 SmartyPlants 土壤传感器。传感器从您的账户中获取，因此无需在 Home Assistant 中进行配对。您账户中的每个传感器都会显示在这里，包括尚未连接到植物的传感器。

## 前提条件

- SmartyPlants 应用程序，用于设置传感器和植物。
- 一个至少拥有一台传感器的 SmartyPlants 账户。
- 一个 API 密钥，可在应用程序的 **Settings**（设置）中创建。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "在 SmartyPlants 应用程序的 **Settings**（设置）中创建的 API 密钥。它用于向 Home Assistant 标识您的账户。"
Webhook secret:
  description: "可选。在您添加 Home Assistant 的 webhook URL 后，SmartyPlants 应用程序显示的签名密钥。Home Assistant 必须能够从互联网访问才能接收推送更新，因此如果只想使用轮询，请将此项留空。您可以稍后更改。详情请参阅[重新配置](#reconfiguration)。"
{% endconfiguration_basic %}

### 通过 webhook 实现实时更新

该集成每分钟轮询一次。若要让读数即时到达：

1. 在设置过程中，或稍后[重新配置](#reconfiguration)集成时，复制对话框中显示的 webhook URL。
2. 在 SmartyPlants 应用程序中，将该 URL 添加为您的 Home Assistant webhook。
3. 将应用程序提供的签名密钥粘贴回设置对话框。

推送的更新会根据该密钥进行验证，因此签名不正确的更新将被拒绝。无论哪种情况，轮询都会作为后备机制继续运行，因此即使错过推送，集成仍能正常工作。

{% note %}
Home Assistant 必须能够从互联网访问，webhook 才能送达。如果不能，请将密钥留空，集成将改为使用轮询。
{% endnote %}

## 重新配置

API 密钥和 webhook 密钥都可以在设置完成后更改，无需移除集成：

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **SmartyPlants**。
2. 选择 **Menu**（菜单）{% icon "mdi:dots-vertical" %}，然后选择 **Reconfigure**（重新配置）。
3. 输入新的 API 密钥，如果您要更改签名密钥，也请输入新的签名密钥。要停止使用 webhook 并仅使用轮询，请清除该密钥。

新的 API 密钥必须属于设置集成时所用的同一个 SmartyPlants 账户。如果您输入了其他账户的密钥，对话框将报错停止，并保留现有密钥。

重新配置时 webhook URL 不会改变，因此无需在 SmartyPlants 应用程序中更新任何内容。如果您在设置集成时没有提供 webhook 密钥，可以稍后以相同方式添加：复制对话框中显示的 webhook URL，在 SmartyPlants 应用程序中添加它，然后粘贴应用程序提供的签名密钥。如果 Home Assistant 没有可从互联网访问的地址，则无法显示该 URL，但您仍然可以更改或清除密钥，并且您已在应用程序中添加的 webhook 会继续工作。如果您清除了密钥，Home Assistant 将停止监听推送更新，因此也请在 SmartyPlants 应用程序中移除 Home Assistant 的 webhook URL。

## 支持的功能

每台连接了传感器的植物都会提供以下实体。

### 传感器

- **Temperature**（温度）
  - **Description**（描述）：植物处的空气温度，单位为您 SmartyPlants 账户中设置的单位。
- **Humidity**（湿度）
  - **Description**（描述）：植物处的相对湿度。
- **Soil moisture**（土壤湿度）
  - **Description**（描述）：在土壤中测得的湿度。
- **Illuminance**（照度）
  - **Description**（描述）：到达植物的光照，单位为勒克斯。
- **Light quality**（光照质量）
  - **Description**（描述）：0 到 100 的评分，表示光照对该物种的适宜程度。
- **Health score**（健康评分）
  - **Description**（描述）：0 到 100 的评分，表示植物的整体状况。
- **Fertilize in**（施肥倒计时）
  - **Description**（描述）：距离需要施肥的天数。
- **Battery**（电池）
  - **Description**（描述）：传感器电池电量。
  - **Remarks**（备注）：诊断实体。
- **Last reported**（最后上报时间）
  - **Description**（描述）：传感器最后一次发送读数的时间。
  - **Remarks**（备注）：诊断实体，默认禁用。

### 二元传感器

- **Connectivity**（连接状态）
  - **Description**（描述）：SmartyPlants 当前是否将传感器视为在线。
  - **Remarks**（备注）：诊断实体。
- **Needs attention**（需要关注）
  - **Description**（描述）：当 SmartyPlants 将该植物标记为需要关注时开启。

## SmartyPlants 自动化示例

当有东西替您对这些读数做出反应时，它们才最有用。以下是一些帮助您入门的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：提醒我给植物浇水

土壤湿度下降缓慢，因此短暂低于阈值通常只是噪声，而不是植物真的缺水。等待一小时再通知可以避免发出已经自行恢复的提醒。

- **Trigger**（触发器）：数值状态越过阈值
  - **Entity**（实体）：Monstera Soil moisture
  - **Below**（低于）：25
  - **For at least**（持续至少）：1 小时
- **Action**（动作）：发送通知消息
  - **Target**（目标）：My Device (`notify.my_device`)

{% details "浇水提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Monstera needs water"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.monstera_soil_moisture
      below: 25
      for:
        hours: 1
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The Monstera's soil is dry. Time to water it."
{% endexample %}

{% enddetails %}

### 自动化：传感器停止上报时通知我

当传感器停止上报时，**Connectivity**（连接状态）会关闭，这比观察某个读数变为不可用更直接。电池耗尽是最常见的原因。

- **Trigger**（触发器）：状态改变
  - **Entity**（实体）：Monstera Connectivity
  - **To**（变为）：Disconnected
  - **For at least**（持续至少）：30 分钟
- **Action**（动作）：创建持久通知

{% details "传感器停止上报的 YAML 示例" %}

{% example %}
automation: |
  alias: "SmartyPlants sensor stopped reporting"
  triggers:
    - trigger: state
      entity_id: binary_sensor.monstera_connectivity
      to: "off"
      for:
        minutes: 30
  actions:
    - action: persistent_notification.create
      data:
        title: "Plant sensor offline"
        message: "The Monstera sensor has stopped reporting. Check its battery."
{% endexample %}

{% enddetails %}

### 自动化：在光照不足的一天补充光照

**Light quality**（光照质量）会将植物实际接收到的光照与其物种所需的光照进行对比评分。
在日落前进行检查，可以避免为已经没有日光的植物打开灯具。

- **Trigger**（触发器）：数值状态越过阈值
  - **Entity**（实体）：Fern Light quality
  - **Below**（低于）：40
  - **For at least**（持续至少）：2 小时
- **Condition**（条件）：Sun（太阳）
  - **After**（在……之后）：Sunrise（日出）
  - **Before**（在……之前）：Sunset（日落）
- **Action**（动作）：打开灯
  - **Target**（目标）：Grow lamp（生长灯）

{% details "补充光照的 YAML 示例" %}

{% example %}
automation: |
  alias: "Top up light for the fern"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.fern_light_quality
      below: 40
      for:
        hours: 2
  conditions:
    - condition: sun
      after: sunrise
      before: sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.grow_lamp
{% endexample %}

{% enddetails %}

## 数据更新

该集成每分钟 {% term polling "polling 轮询" %} 一次 SmartyPlants。如果配置了 webhook，读数也会在到达时被推送，轮询则作为后备机制。

被 SmartyPlants 云端报告为离线的传感器，其读数实体会被标记为不可用，而不是继续显示不再反映植物状况的数值。**Connectivity**（连接状态）和 **Last reported**（最后上报时间）保持可用，因此您仍然可以看到传感器本身的状态。传感器每小时上报一次，因此如果 **Last reported**（最后上报时间）已是数小时前，即使传感器仍显示为已连接，也表明读数已停止到达。

## 已知限制

- SmartyPlants 应用程序中的植物照片不会显示在 Home Assistant 中。
- 该集成为只读。重命名植物或分配传感器需在 SmartyPlants 应用程序中完成。
- 传感器在集成启动时读取一次。在 SmartyPlants 应用程序中添加的传感器会在您重新加载集成后出现。
- 未连接传感器的植物不会显示。

## 故障排除

### 集成无法连接

请在 SmartyPlants 应用程序的 **Settings**（设置）中检查 API 密钥是否仍然有效。如果它已被撤销或重新生成，请使用新密钥[重新配置](#reconfiguration)集成。

### API 密钥被拒绝，即使它是正确的

API 密钥可以限制为特定的 IP 地址。如果该限制未涵盖您的 Home Assistant 连接所用的地址，则每个请求都会被拒绝。

该地址必须是您的 Home Assistant 访问互联网时使用的公网地址，而不是其在本地网络中的地址。SmartyPlants 应用程序会显示每个密钥最后一次被接受的请求的地址，这就是需要允许的值。

### 读数显示为不可用

SmartyPlants 正在将传感器报告为离线。请检查设备上的 **Battery**（电池）实体。电池耗尽或传感器超出范围是最常见的原因。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

如果您设置了 webhook，也请在 SmartyPlants 应用程序中移除 Home Assistant 的 webhook URL。如果您不再需要该 API 密钥，也请在那里将其删除。
