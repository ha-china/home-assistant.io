---
title: Škoda
description: 在 Home Assistant 中设置 Škoda 的说明。
ha_release: '2026.11'
ha_iot_class: Cloud Polling
ha_codeowners:
  - '@TomVSB'
  - '@DavidMagyarics'
  - '@dvx76'
ha_domain: skoda
ha_integration_type: device
ha_config_flow: true
ha_categories:
  - vehicles_transport.cars_evs
ha_platforms:
  - binary_sensor
  - climate
  - device_tracker
  - number
  - sensor
  - switch
ha_quality_scale: bronze
related:
  - url: https://public.api.connect.skoda-auto.cz/docs
    title: Škoda 公共 API 文档
---

**Škoda** {% term integration %} 集成可让您在 Home Assistant 中监控您的 [Škoda](https://www.skoda-auto.com) 车辆并控制其部分功能。它通过官方 Škoda B2C 公共 API 从 Škoda Connect 获取车辆信息。

## 使用场景

### 监控车辆状态

随时了解里程、燃油或电池电量以及预计续航里程。在仪表盘和自动化中使用这些信息，或跟踪车辆随时间的使用情况。

### 监控和控制充电

跟踪电池的充电状态、电动续航里程、充电功率、充电状态以及预计充满所需时间。在充电开始、结束或意外中断时收到通知。

可以从 Home Assistant 启动或停止充电，例如只在电价便宜时充电。您还可以更改充电上限，例如仅在长途出行前充至 100%。该集成无法安排充电计划。

### 控制空调和监控辅助加热

查看目标车内温度，以及在温控运行时预计达到目标温度的时间。对于支持的车辆，您还可以监控辅助加热模式及其预计完成时间。

启动或停止空调并更改目标温度，例如在出发前为车辆加热或制冷。对于支持的车辆，您还可以启动或停止主动通风。该集成无法启动或停止辅助加热。部分燃油车辆不提供目标温度功能。

## 支持的车辆

- 可通过 **Škoda Connect** 和 [Škoda 公共 API](https://public.api.connect.skoda-auto.cz/docs) 使用的车辆。

{% important %}
可用实体取决于车辆的车型、动力系统、配置以及有效的 Škoda Connect 服务。例如，燃油传感器仅适用于燃油发动机和混合动力车辆，而充电传感器仅适用于支持充电的车辆。

在设置集成之前，请先在 [MyŠkoda 应用](https://go.skoda.eu/myskoda)中激活 Škoda Connect。当 Škoda Connect 服务到期后，与该服务关联的实体将不再可用。您可以在 [Škoda Connect Shop](https://shop.skoda-connect.com/) 中续订服务。
{% endimportant %}

## 前提条件

1. 确保 Škoda Connect 处于激活状态，并且您的账户中至少注册了一辆车。
2. 在 [MyŠkoda 应用](https://go.skoda.eu/api-keys)中，前往 **Profile**（个人资料）> **Smart Home**（智能家居），为要添加的车辆生成一个 API 密钥。密钥显示时请立即复制，因为之后无法再次查看。
3. 找到车辆的 17 位**车辆识别码（VIN）**。它可以在 MyŠkoda 应用、车辆登记文件以及车辆本身上找到。

{% note %}
API 密钥按车辆发放。如果您想添加多辆车，请为每辆车分别生成一个 API 密钥。
{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Vehicle VIN (17 characters):
  description: "您车辆的 17 位车辆识别码（VIN）。"
API key:
  description: "在 MyŠkoda 应用中 **Profile**（个人资料）> **Smart Home**（智能家居）下生成的 API 密钥。"
{% endconfiguration_basic %}

## 支持的功能

**Škoda** 集成提供以下实体。可用实体取决于车辆的配置和动力系统。

### 二进制传感器

- **Lock（车锁）**：车辆是否未上锁。
- **Doors（车门）**：是否有车门打开。
- **Windows（车窗）**：是否有车窗打开。
- **Sunroof（天窗）**：天窗是否打开，适用于带天窗的车辆。
- **Trunk（后备箱）**：后备箱是否打开。
- **Hood（引擎盖）**：引擎盖是否打开。
- **Lights（车灯）**：车灯是否开启。
- **Charging cable（充电线）**：充电线是否已插入，适用于支持充电的车辆。
- **Air conditioning（空调）**：空调是否正在运行。
- **Auxiliary heating（辅助加热）**：辅助加热是否正在运行，适用于配备该功能的车辆。

### 空调（Climate）

- **Air conditioning（空调）**：启动或停止空调，并设置目标车内温度，范围为 16 至 30 °C，步长 0.5 °C，适用于支持远程温控的车辆。显示车辆是在加热、制冷还是通风。

当车辆未接入充电线时，允许空调使用车辆电池运行。如果在空调关闭时更改目标温度，新温度将在下次启动时使用。如果不知道目标温度，车辆将使用其自身设置。

### 设备追踪器（Device tracker）

- **Parking position（停车位置）**：车辆停放的位置。设备追踪器以车辆命名，并使用车辆的渲染图作为其图片。车辆行驶时，位置未知。

### 数字（Number）

数字实体仅为车辆支持远程更改的设置创建。

- **Charge limit（充电上限）**：停止充电时的电池电量，范围为 50 至 100%，步长 10%，适用于支持充电的车辆。

车辆会在短暂延迟后应用新值。更改后，数字实体将显示请求的值，直到下一次数据更新报告实际值。

### 传感器（Sensor）

- **Mileage（里程）**：总行驶距离，来自里程表。
- **Fuel level（燃油液位）**：当前燃油液位（%），适用于燃油或混合动力车辆。
- **Battery state of charge（电池充电状态）**：当前电池电量（%），适用于带电池的车辆（BEV 或 PHEV）。
- **Total range（总续航）**：所有动力系统综合的预计续航里程。
- **Electric range（电动续航）**：仅电动模式的预计续航里程，适用于带电池的车辆（BEV 或 PHEV）。
- **Air conditioning remaining time（空调剩余时间）**：温控运行时，预计达到目标车内温度的时间。
- **Charging power（充电功率）**：当前充电功率，在车辆正在充电时。
- **Charging state（充电状态）**：`charging`、`connect_cable`、`ready_for_charging`、`conserving`、`discharging` 或 `charging_interrupted`。
- **Time to full charge（充满所需时间）**：充电时，预计电池达到充电上限的时间。
- **Charge type（充电类型）**：`ac`、`dc`、`off` 或 `not_charging`。
- **Auxiliary heating mode（辅助加热模式）**：辅助加热启动时的模式（加热或通风），适用于配备该功能的车辆。它不显示辅助加热是否正在运行。
- **Auxiliary heating remaining duration（辅助加热剩余时长）**：辅助加热运行时，预计完成的时间。
- **Target cabin temperature（目标车内温度）**：在车辆/MyŠkoda 应用中为温控/辅助空调配置的车内温度（如支持）。

### 诊断传感器

- **Registration plate（车牌）**：车辆的车牌号（如果在 MyŠkoda 中设置）。

### 开关（Switch）

开关仅为车辆支持远程执行的命令创建。

- **Charging（充电）**：启动或停止充电。车辆充电时为开启状态。只有在充电线连接时才能开始充电。
- **Active ventilation（主动通风）**：启动或停止主动通风，适用于支持的车辆。当车辆报告通风或预热时为开启状态。

车辆会在短暂延迟后应用命令。切换后，开关将显示请求的状态，直到下一次数据更新报告实际状态。

{% include integrations/actions.md %}

## 示例

### 在仪表盘上显示车辆渲染图

设备追踪器使用车辆的渲染图作为其图片，例如在地图上。要在仪表盘上显示完整的渲染图：

1. 在仪表盘中添加[图片实体卡片](/home-assistant/dashboards/picture-entity/)。
2. 在 **Entity**（实体）中，选择您车辆的设备追踪器。
3. 打开 **Show entity picture**（显示实体图片）。

### 充电中断时收到通知

如果充电在车辆充满之前意外停止，则发送通知。

```yaml
alias: Notify me if charging is interrupted
triggers:
  - trigger: state
    entity_id: sensor.your_vehicle_charging_state
    to: "charging_interrupted"
actions:
  - action: notify.mobile_app_phone_john_doe
    data:
      title: 🚘 Škoda
      message: "Charging was interrupted."
```

## 数据更新

**Škoda** 集成每 5 分钟{% term polling "polling 轮询" %}一次当前车辆状态。

Škoda 公共 API 对每个车辆识别码（VIN）实施速率限制。如果达到限制，集成会在再次尝试获取数据之前进行等待。

## 已知限制

- 该集成可以启动和停止充电、主动通风和空调，并可以更改充电上限和目标车内温度。它无法控制辅助加热、安排充电计划，也无法锁定或解锁车辆。
- 可用传感器取决于车辆的车型、动力系统、配置以及 Škoda Connect 许可证的有效性。

## 故障排除

### 实体变为不可用，或设置时出现速率限制错误

Škoda 公共 API 对每个车辆识别码（VIN）实施速率限制。如果达到限制，请等待速率限制窗口重置。现有的集成条目会自动重试。如果在添加集成时发生错误，请在限制重置后重新提交配置表单。

### 重新认证

如果 API 密钥过期或被撤销，集成将无法再从车辆获取数据，Home Assistant 会要求您重新认证：

1. 在 MyŠkoda 应用的 **Profile**（个人资料）> **Smart Home**（智能家居）下，或通过 [Škoda API 密钥门户](https://go.skoda.eu/api-keys)生成新的 API 密钥。
2. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并打开要求您重新认证的 Škoda 条目。
3. 输入新的 API 密钥。

Home Assistant 会针对车辆检查新密钥并重新加载集成。您无需移除并重新添加车辆。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

移除集成后，如果您不再需要相关的 API 密钥，可以选择在 MyŠkoda 应用中或通过[网页门户](https://go.skoda.eu/api-keys)撤销它。
