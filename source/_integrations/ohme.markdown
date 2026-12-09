---
description: 将 Ohme 集成配置到 Home Assistant 的说明。
ha_release: 2025.1
ha_domain: ohme
---

**Ohme** {% term integration %}（集成）允许您将 [Ohme](https://ohme-ev.com/) 电动汽车充电桩连接到 Home Assistant。


## 前提条件

- 一个 Ohme 账户。如果您是通过 Google 等第三方账户注册的 Ohme，则需要在配置此集成之前[重置密码](https://api.ohme.io/fleet/index.html#/authentication/forgotten-password)。


## 支持的设备

以下设备已知可被此集成支持：
- Ohme Home Pro
- Ohme Home
- Ohme Go
- Ohme ePod


{% include integrations/config_flow.md %}
{% configuration_basic %}
Email:
    description: "用于登录 Ohme 账户的电子邮箱。"
Password:
    description: "用于登录 Ohme 账户的密码。"
{% endconfiguration_basic %}


## 支持的功能

### 实体

Ohme 集成提供以下实体。

#### 按钮

- **批准充电**
  - **描述**：如果传感器 **Status**（状态）为 `Pending approval`（待批准），此操作将批准充电。
  - **可用设备**：全部

#### 数字

- **目标百分比**
  - **描述**：设置车辆的充电目标。
  - **可用设备**：全部
- **预热时长**
  - **描述**：定义在目标时间之前对车辆进行预热的时长。`0` 表示禁用预热。
  - **可用设备**：全部
- **电量输入**
  - **描述**：用于为非 API 连接的车辆设置当前电量。此功能仅在车辆已连接时有效。更多信息，请参阅相关的 [Ohme 文档](https://ohme-ev.com/support/how-to-set-your-battery-level-when-you-plug-in)。
  - **可用设备**：全部
  - **注意**：此输入[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

#### 选择

- **充电模式**
  - **描述**：设置充电桩的模式。可选选项：`Smart charge`（智能充电）、`Max charge`（最大充电）、`Paused`（已暂停）。仅在车辆已插入时可用。
  - **可用设备**：全部
- **车辆**
  - **描述**：选择要充电的车辆。将显示在 Ohme 应用中配置的车辆。
  - **可用设备**：全部

#### 传感器

- **Status（状态）**
  - **描述**：充电桩的当前状态。可能的状态：`Unplugged`（未插入）、`Pending approval`（待批准）、`Plugged in`（已插入）、`Charging`（充电中）、`Finished charging`（充电完成）。
  - **可用设备**：全部
- **Power（功率）**
  - **描述**：充电桩的功率消耗，单位为 kW。
  - **可用设备**：全部
- **Current（电流）**
  - **描述**：充电桩的电流，单位为安培。
  - **可用设备**：全部
- **Voltage（电压）**
  - **描述**：提供给充电桩的电压。仅在车辆已连接时可用。
  - **可用设备**：全部
- **充电时段列表**
  - **描述**：由 Ohme 生成的充电计划的充电时段列表。仅在充电进行中时可用。
  - **可用设备**：全部

#### 开关

- **价格上限**
  - **描述**：当电价超过设定的阈值时阻止充电。阈值可通过服务 `ohme.set_price_cap` 设置。***部分能源供应商和资费方案不支持此功能。***
  - **可用设备**：全部
- **太阳能增强**
  - **描述**：在有剩余太阳能电力时加以利用。
  - **可用设备**：Home Pro（需要 CT 钳）
- **锁定按钮**
  - **描述**：禁用设备上的控制功能。
  - **可用设备**：全部
- **需要批准**
  - **描述**：每次插入车辆时都需要批准。
  - **可用设备**：Home Pro
- **不活动时休眠**
  - **描述**：设备在几分钟不活动后关闭屏幕。
  - **可用设备**：Home Pro

#### 时间

- **目标时间**
  - **描述**：设置您需要车辆完成充电的时间。
  - **可用设备**：全部

{% include integrations/actions.md %}

## 使用场景

此集成支持多种使用场景，以优化太阳能和/或电池储能系统的效率。

### 太阳能充电
使用充电模式以最大化太阳能消耗：
- 在太阳能产出较低时将充电桩设置为“Paused”（已暂停）
- 在太阳能高峰时段切换为“Max charge”（最大充电）

### 电池储能
如果您拥有家用电池系统：
- 在电池电量高于一定容量时为电动汽车充电
- 在电池需要补充电量时暂停电动汽车充电

## 跟踪能耗

Ohme API 不提供能耗读数。要跟踪累计用电量（kWh）并将充电桩添加到能源仪表盘，您可以使用 [Integral](/home-assistant/integrations/integration/) 辅助元素，从 **Power**（功率）传感器推导得出。

设置方法：

1. 前往 **设置** > **设备与服务** > **辅助元素**。
2. 选择 **+ 创建辅助元素**，然后选择 **Integration - Riemann sum integral sensor**。
3. 配置该辅助元素：
   - **名称**：例如 `Ohme Energy`
   - **输入传感器**：您的 Ohme `Power` 传感器，例如 `sensor.ohme_home_pro_power`
   - **公制前缀**：`none` — Power 传感器已以 kW 为单位报告，因此无需额外换算
   - **时间单位**：`Hours` — 与 kW 输入结合后，结果单位为 kWh
   - **积分方法**：`Left Riemann sum`
4. 选择 **提交**。

这将创建一个新的传感器，例如 `sensor.ohme_energy`，以 kWh 为单位报告累计能耗。

## 示例

### 自动化：充电桩状态变化时通知

此示例在充电桩离开 `unplugged` 状态时发送通知。

```yaml
alias: "Ohme charger status changed"
triggers:
  - trigger: state
    entity_id: sensor.ohme_home_pro_status
    from: "unplugged"
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "Vehicle plugged in."
```

## 故障排除

### 实体显示为不可用
您可能需要将充电桩断电重启。请参阅[制造商的指导](https://ohme-ev.com/support/my-charger-is-offline/)了解操作步骤。

## 数据更新

此集成每 30 秒获取一次数据，设备设置则每 30 分钟获取一次。

## 已知限制

此集成不提供管理车辆或例行程序的功能，这些可以在制造商的应用中管理。它也不直接提供能耗传感器——请参阅[跟踪能耗](#tracking-energy-consumption)了解如何使用 Power 传感器推导得出。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
