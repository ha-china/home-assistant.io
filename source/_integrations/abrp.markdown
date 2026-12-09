---
title: "A Better Routeplanner（ABRP）"
description: 有关如何将 A Better Routeplanner 与 Home Assistant 集成的说明。
ha_categories:
  - vehicles_transport.cars_evs
ha_release: 2026.11
ha_iot_class: Cloud Push
ha_config_flow: true
ha_codeowners:
  - '@mtandersson'
ha_domain: abrp
ha_platforms:
  - device_tracker
  - sensor
ha_integration_type: hub
ha_quality_scale: bronze
related:
  - docs: /integrations/tesla_fleet/
    title: Tesla Fleet
  - docs: /integrations/volvo/
    title: Volvo
  - docs: /integrations/renault/
    title: Renault
  - docs: /integrations/nissan_leaf/
    title: Nissan Leaf
  - docs: /integrations/subaru/
    title: Subaru
---

**A Better Routeplanner (ABRP)** {% term integration %} 可将您的 ABRP 账户连接到 Home Assistant，让您能在一个地方监控您的电动汽车。

## 使用场景

使用此集成来跟踪电池电量和续航里程，然后在仪表盘和自动化中使用这些数据。

您还可以通过动作将数据从 Home Assistant 发送到 ABRP，例如来自车辆自身集成的荷电状态，以便 ABRP 从正确的起点规划路线。

## 支持的设备

此集成适用于 [A Better Routeplanner](https://abetterrouteplanner.com/) 云服务支持且已添加到您的 ABRP 车库中的电动汽车。

ABRP 支持 Tesla、Rivian、Hyundai、Kia、BMW、Audi、Mercedes-Benz、Ford、Volkswagen、Polestar 和 Volvo 等品牌的许多车型。

此集成不会直接连接到您的车辆。它使用 ABRP 已经拥有的您车辆的遥测数据。

## 不支持的设备

- 非电动汽车。
- 未添加到您的 ABRP 车库中的车辆。

## 前提条件

- 一个 [A Better Routeplanner](https://abetterrouteplanner.com/) 账户。
- 您的 ABRP 车库中至少有一辆车。
- [Home Assistant Link](/home-assistant/integrations/cloud/) 集成已加载。它包含在 `default_config:` 中，而该配置默认启用。如果您从 {% term "configuration.yaml" %} 中移除了 `default_config:`，请改为添加 `cloud:`。

{% include integrations/config_flow.md %}

在设置期间，您需要登录 ABRP，并且您的 ABRP 车库中的每辆车都会添加到 Home Assistant。登录使用 Home Assistant Link 提供的账户关联功能。此服务免费，且不需要 Home Assistant Link 订阅，因此您不需要 API 凭据或开发者应用。

要监控来自多个 ABRP 账户的车辆，请为每个账户添加一次集成。

## 支持的功能

您的 ABRP 车库中的每辆车都会作为一个 Home Assistant 设备添加。

遥测实体会在数据可用时添加。如果 ABRP 尚未收到某个特定指标，该实体会在首次更新后出现。

### 设备卡片型号名称

当 ABRP 有目录匹配时，设备卡片会显示友好的车辆名称。如果没有匹配项，Home Assistant 会回退到 ABRP 的原始类型代码标识符。

### 传感器

- **SoC**：电池电量百分比。有关详细信息，请参阅[荷电状态与能量状态](#state-of-charge-and-state-of-energy)。
- **SoE**：估计的电池能量，默认以千瓦时（kWh）显示。有关详细信息，请参阅[荷电状态与能量状态](#state-of-charge-and-state-of-energy)。
- **续航里程**：估计的剩余续航里程。
- **功率**：当前充电或放电功率。
- **HVAC 功率**：用于加热和空调的功率。
- **充电状态**：车辆是否正在充电以及如何充电。可能的状态包括：
- **充电状态**：车辆是否正在充电以及如何充电。有关详细信息，请参阅[交流充电和直流充电](#ac-and-dc-charging)。可能的状态包括：
    - **充电（交流）**：车辆正在使用交流充电器充电。
    - **充电（直流）**：车辆正在使用直流快充充电。
    - **充电**：车辆正在充电，但充电类型未知。
    - **已连接电源**：车辆已连接到充电器，但未充电。
    - **未充电**：车辆未充电，且未报告为已插电。
- **电压**：电池组电压。
- **电流**：电池组电流。
- **电池温度**：电池组温度。
- **最低电池温度**：电池电芯的最低温度。此传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **最高电池温度**：电池电芯的最高温度。此传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **车内温度**：车辆内部温度。
- **外部温度**：车外空气温度。
- **驾驶状态**：车辆所处的挡位。可能的状态包括：

    - **驻车**
    - **倒车**
    - **空挡**
    - **前进**
- **里程表**：累计行驶距离。
- **校准参考消耗量**：ABRP 为车辆校准后的[参考消耗量](https://abrp.featurebase.app/articles/3305478-reference-consumption)，以每单位距离的能量表示。这是根据实时数据调整的稳态基线，而不是实时消耗量。
- **健康状态**：估计的电池健康百分比。
- **电池容量**：估计的可用电池容量。

#### 荷电状态与能量状态

**SoC** 和 **SoE** 传感器都描述电池有多满，但测量方式不同。

- **SoC**（荷电状态）是电池电量占可用电池总容量的百分比。值 `80` 表示可用电池已充满 80%。
- **SoE**（能量状态）是电池中剩余的能量，以千瓦时（kWh）为单位。值 `45` 表示大约有 45 kWh 可用。

对于简单的电池电量自动化，例如电量低时发送通知，请使用 **SoC**。当您想要能量数值而不是百分比时，请使用 **SoE**。

ABRP 从您车辆的数据源报告这些值，因此车辆可能报告其中一个而不报告另一个。传感器会在 ABRP 收到其第一个值后出现。

#### 交流充电和直流充电

**充电状态**传感器报告您的车辆是否正在充电。当 ABRP 知道充电类型时，该传感器也会报告该类型。

- **充电（交流）**：车辆正在使用交流电（AC）充电，例如通过壁挂式充电盒或公共交流充电点。车辆的车载充电器将交流电转换为电池所需的直流电。
- **充电（直流）**：车辆正在使用直流电（DC）充电，来自直流快充。充电器直接向电池提供直流电。
- **充电**：车辆正在充电，但 ABRP 不知道充电类型。

其他状态 **已连接电源** 和 **未充电** 并不描述充电类型。ABRP 从您车辆的数据源报告状态，因此可用状态取决于您的车辆共享的内容。

您可以在自动化中使用充电状态，例如在车辆开始直流快充时收到通知。

### 设备追踪器

- **位置**：车辆最后已知的 GPS 位置。它在车辆首次报告位置时添加，并列在设备页面的 **诊断** 下。

### 控制

此集成不控制您的车辆。它不提供启动充电、停止充电、气候控制或上锁和解锁等车辆控制动作。

{% include integrations/actions.md %}

## A Better Routeplanner 自动化示例

借助 Home Assistant 中的车辆电池数据，您可以在自动化中对电量水平作出反应。以下是一些帮助您入门的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：电池电量低于 20% 时通知

当车辆电池电量低于 20% 时在手机上收到通知，以便记得充电。

- **触发器**：数值状态跨越阈值
  - **实体**：您车辆的 SoC 传感器
  - **低于**：`20` 
- **动作**：发送通知消息
  - **目标**：我的手机

{% details "YAML example for a low battery notification" %}

{% example %}
automation: |
  alias: "Notify low battery"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_ev_soc
      below: 20
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_phone
      data:
        message: "Battery low: {{ states('sensor.my_ev_soc') }}% remaining."
{% endexample %}

{% enddetails %}

### 自动化：高于 80% 时关闭充电插座

当车辆电池电量超过 80% 后，通过关闭为充电器供电的智能插座或开关来停止充电。该自动化在 **SoC** 值升高超过 80 时运行，因此恰好 80% 的读数不会关闭插座。

- **触发器**：数值状态跨越阈值
  - **实体**：您车辆的 SoC 传感器
  - **高于**：`80`
- **动作**：关闭开关
  - **目标**：充电插座的开关

{% details "YAML example for turning off a charging outlet above 80%" %}

{% example %}
automation: |
  alias: "Stop charging above 80%"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_ev_soc
      above: 80
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.garage_ev_outlet
{% endexample %}

{% enddetails %}

### 自动化：将来自另一个集成的荷电状态发送到 ABRP

如果车辆自身的集成报告电池电量，请在每次变化时将其转发给 ABRP，以便路线规划始终从当前值开始。

- **触发器**：状态
  - **实体**：来自车辆集成的电池电量传感器
  - **至**：任意状态（忽略属性变化）
- **条件**：模板
  - **值模板**：{% raw %}`{{ is_number(trigger.to_state.state) }}`{% endraw %}
- **动作**：发送遥测
  - **车辆**：您在 ABRP 中的车辆
  - **荷电状态**：{% raw %}`{{ trigger.to_state.state | float }}`{% endraw %}。数字字段不接受模板，因此请在动作上选择 **在 YAML 中编辑** 来输入它。

{% details "YAML example for sending the state of charge to ABRP" %}

{% example %}
automation: |
  alias: "Send battery level to ABRP"
  triggers:
    - trigger: state
      entity_id: sensor.my_ev_battery_level
      to:
  conditions:
    - condition: template
      value_template: "{{ is_number(trigger.to_state.state) }}"
  actions:
    - action: abrp.send_telemetry
      data:
        vehicle: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        soc: "{{ trigger.to_state.state | float }}"
{% endexample %}

{% enddetails %}

## 数据更新

当 ABRP 收到车辆更新时，遥测会从 ABRP 近实时推送。如果实时流连接断开，集成会自动重新连接。

每个传感器显示 ABRP 拥有的您车辆的最新值。某些遥测（例如功率和电压）仅在您的车辆主动报告时变化，通常是在行驶或充电时。

当 ABRP 收到您车辆的新位置时，设备追踪器会更新。

该集成还会每小时检查您的 ABRP 车库。新车辆（包括与您共享的车辆）会自动添加，其传感器会在车辆首次报告数据时出现。如果您在 ABRP 中重命名车辆，其设备名称也会更新，除非您在 Home Assistant 中重命名了该设备。离开您车库的车辆会自动移除。有关详细信息，请参阅[移除车辆](#removing-a-vehicle)。

## 已知限制

### 车辆控制

此集成不控制您的车辆。它可以向 ABRP 发送遥测数据，但不能向车辆发送命令。要向您的车辆发送命令，请使用您车辆的制造商集成，例如 [Tesla Fleet](/home-assistant/integrations/tesla_fleet/)、[Volvo](/home-assistant/integrations/volvo/)、[Renault](/home-assistant/integrations/renault/)、[Nissan Leaf](/home-assistant/integrations/nissan_leaf/) 或 [Subaru](/home-assistant/integrations/subaru/)。可用命令（例如充电、气候控制或上锁）取决于制造商集成和您的车辆。

### 遥测可用性

数据的新鲜度和准确性取决于 ABRP 和您车辆制造商的数据源。车辆获得哪些传感器取决于 ABRP 为其收到的数据，因此某些车辆永远不会获得某些传感器。某些实体仅在收到第一个值后出现。

### 车辆位置

位置按 ABRP 报告的方式显示。对于没有与 ABRP 直接连接的车辆，位置可能来自 ABRP 手机应用，因此设备追踪器会改为显示您手机的位置。

### 车辆品牌和型号

如果 ABRP 无法提供车辆的品牌和型号，其设备会改为显示 ABRP 的原始车辆类型代码。当品牌和型号可用时，每小时的车库检查会更新设备。

### 路线规划

路线规划详情（例如目的地和充电停靠点）不会公开。

## 故障排除

### 我的某辆车缺少一个传感器

如果缺少某个传感器，通常是因为 ABRP 尚未收到该指标。

要解决此问题：

1. 驾驶车辆或开始充电。
2. 等待 ABRP 收到新的遥测数据。
3. 再次检查 Home Assistant。新实体会自动添加。

### 身份验证错误

如果 ABRP 不再接受您的登录，实体会变为不可用，Home Assistant 会要求您重新登录。

要解决此问题：

1. 确认您可以在 [A Better Routeplanner](https://abetterrouteplanner.com/) 网站上登录您的账户。
2. 转到 {% my integrations title="**Settings** > **Devices & services**" %}。
3. 在 **需要处理** 下，在 **A Better Routeplanner** 卡片上选择 **重新配置**，然后确认。
4. 使用同一个 ABRP 账户登录。如果您使用其他账户登录，重新身份验证会停止。要重试，请选择条目旁边的三点 {% icon "mdi:dots-vertical" %} 菜单，选择 **重新加载**，然后再次选择 **重新配置**。

登录后，集成会重新加载，您的实体会再次更新。

### 设置因有关 default_config 的消息而停止

如果设置停止并要求您在启用 `default_config` 的情况下运行 Home Assistant，则表示 [Home Assistant Link](/home-assistant/integrations/cloud/) 集成未加载。将 `default_config:` 或 `cloud:` 添加到您的 {% term "configuration.yaml" %}，重启 Home Assistant，然后再次添加该集成。

### 传感器状态似乎过时

当车辆停放且未报告数据时，这是预期行为。每个传感器会继续显示 ABRP 拥有的最新值。

Home Assistant 显示的数据与 A Better Routeplanner 应用和网站相同，因此您可以进行比较。如果该值在 ABRP 中看起来同样旧，则表示您的车辆尚未发送新的遥测数据，Home Assistant 中没有需要修复的内容。

### 实体显示为不可用

当集成无法再与 ABRP 进行身份验证时，实体会变为不可用。要解决此问题，请按照[身份验证错误](#authentication-errors)中的步骤操作。如果 Home Assistant 启动时无法访问 ABRP，实体将保持不可用，直到集成连接成功。它会自动重试。在普通连接中断期间，实体会在集成重新连接时保留其最新值。

如果问题仍然存在，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重现该问题，并在问题报告中包含日志。

## 社区说明

如果您需要帮助，请使用 [Home Assistant 社区论坛](https://community.home-assistant.io/)，并在可能时分享调试日志和详细信息。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

### 移除车辆

当车辆离开您的 ABRP 车库时，Home Assistant 会自动移除其设备和实体。当您从车库中移除该车辆，或车主停止与您共享它时，就会发生这种情况。

Home Assistant 会在集成加载时以及之后每小时检查您的车库，因此移除最多可能需要大约一小时。如果在检查期间无法访问 ABRP，则不会移除任何内容。

如果您从 ABRP 车库中移除了所有车辆，Home Assistant 不会自动移除它们。在这种情况下，请移除该 ABRP 账户的集成条目。

如果您设置了多个 ABRP 账户，并且某辆车与其中多个账户共享，则该车辆只会从它离开车库的那个账户中移除。

如果该车辆回到您的车库，它会在下一次车库检查时再次添加。
