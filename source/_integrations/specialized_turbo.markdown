---
description: 在 Home Assistant 中通过低功耗蓝牙（Bluetooth Low Energy）读取 Specialized Turbo 电动自行车的遥测数据。
ha_release: '2026.9'
ha_domain: specialized_turbo
related:
  - docs: /integrations/bluetooth/
    title: Bluetooth
---

**Specialized Turbo** {% term integration %} 集成通过低功耗蓝牙将 Home Assistant 连接到 [Specialized](https://www.specialized.com/) Turbo 电动自行车。该集成从自行车读取电池、电机、骑行和系统遥测数据。

您可以使用这些数据来跟踪电池健康状况、记录骑行信息，或创建电池充电通知。

## 支持的设备

该集成支持配备以下蓝牙系统的 Specialized Turbo 自行车：

- TCU1
- TCX1
- TCX2
- TCX3
- TCX4

这些系统可用于 Turbo Vado、Levo、Creo、Como 和 Tero 系列的车型。该集成支持旧版 `TURBOHMI` 广播、现代广播，以及仅广播 `WSBC...` 名称的自行车。

## 不支持的设备

该集成不支持以下设备：

- 没有蓝牙的 Specialized 自行车
- 非 Turbo 的 Specialized 自行车
- 其他制造商的电动自行车

## 前提条件

1. 打开自行车电源。
2. 确保 Home Assistant 可以访问 [蓝牙适配器](/home-assistant/integrations/bluetooth/)。
3. 如果您使用 ESPHome 蓝牙代理，请在代理上启用活动连接。
4. 将 Specialized 应用和其他蓝牙客户端与自行车断开连接。

加密的自行车还需要以下其中一项：

- 包含该自行车的 Specialized 账户
- 该自行车的 64 字符封装密钥（wrapped key）

Home Assistant 仅在密钥获取期间使用您的账户密码。Home Assistant 会存储封装的自行车密钥，但不会存储密码或账户令牌。

{% include integrations/config_flow.md %}

自行车通常会被自动发现。如果未列出，请从 {% my integrations title="**Settings** > **Devices & services**" %} 添加该集成。

{% configuration_basic %}
Encryption key source:
  description: "对于加密的自行车，选择您的 Specialized 账户或手动输入封装密钥。"
Specialized account email:
  description: "包含该自行车的 Specialized 账户的电子邮件地址。"
Specialized account password:
  description: "该集成在密钥获取期间将此密码发送给 Specialized。Home Assistant 不会存储它。"
Wrapped key:
  description: "该自行车的 64 字符封装密钥。如果您不想使用 Specialized 账户，请使用此选项。"
{% endconfiguration_basic %}

蓝牙后端管理自行车配对。该集成不会请求或存储配对 PIN。

某些自行车需要在操作系统中进行确认。如果蓝牙后端无法显示此请求，请先在操作系统中配对自行车。

## 重新配置加密密钥

您可以替换为加密自行车存储的密钥。在更换显示屏或出现无效密钥错误后，请使用此功能。

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **Specialized Turbo** 集成。
3. 打开自行车的三点菜单。
4. 选择 **重新配置**。
5. 选择 Specialized 账户或手动输入封装密钥。

当存储的密钥缺失、无效或过期时，Home Assistant 会启动重新身份验证。

## 支持的功能

### 实体

**Specialized Turbo** 集成提供 26 个传感器实体。

#### 传感器

- **Battery**
  - **描述**：当前电池电量百分比

- **Battery capacity**
  - **描述**：电池总容量（瓦时）

- **Battery remaining**
  - **描述**：剩余电池能量（瓦时）

- **Battery health**
  - **描述**：电池健康状况百分比
  - **类别**：诊断

- **Battery temperature**
  - **描述**：电池温度
  - **类别**：诊断

- **Charge cycles**
  - **描述**：电池充电循环总次数
  - **类别**：诊断

- **Battery voltage**
  - **描述**：当前电池电压
  - **类别**：诊断

- **Battery current**
  - **描述**：当前电池输入或输出电流
  - **类别**：诊断

- **Speed**
  - **描述**：当前自行车速度

- **Rider power**
  - **描述**：骑行者输出的功率（瓦）

- **Motor power**
  - **描述**：电机输出的功率（瓦）

- **Cadence**
  - **描述**：踩踏节奏（每分钟转数）

- **Odometer**
  - **描述**：自行车总行驶距离

- **Motor temperature**
  - **描述**：电机温度
  - **类别**：诊断

- **Assist level**
  - **描述**：当前助力模式：关闭、Eco、Trail 或 Turbo

- **ECO assist**
  - **描述**：为 Eco 模式配置的助力
  - **类别**：诊断
  - **备注**：[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)

- **Trail assist**
  - **描述**：为 Trail 模式配置的助力
  - **类别**：诊断
  - **备注**：默认禁用

- **Turbo assist**
  - **描述**：为 Turbo 模式配置的助力
  - **类别**：诊断
  - **备注**：默认禁用

- **Range (long)**
  - **描述**：长距离计算的预估续航里程
  - **备注**：默认禁用

- **Range (short)**
  - **描述**：短距离计算的预估续航里程
  - **备注**：默认禁用

- **Altitude**
  - **描述**：当前海拔
  - **备注**：默认禁用

- **Altitude gain**
  - **描述**：总爬升高度
  - **备注**：默认禁用

- **Gradient**
  - **描述**：当前坡度百分比
  - **备注**：默认禁用

- **System temperature**
  - **描述**：自行车系统报告的温度
  - **类别**：诊断
  - **备注**：默认禁用

- **Consumption**
  - **描述**：能耗（瓦时/公里）
  - **备注**：默认禁用

- **Calories**
  - **描述**：骑行总能量（千卡）
  - **备注**：默认禁用

## 自动化示例

### 电池充满电时通知

```yaml
- alias: "Bike battery full"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.specialized_turbo_battery
      above: 99
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Your bike is fully charged."
```

### 电池健康状况下降时警告

{% raw %}

```yaml
- alias: "Bike battery health warning"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.specialized_turbo_battery_health
      below: 80
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Bike battery health is at
          {{ states(
            'sensor.specialized_turbo_battery_health'
          ) }}%.
          Consider scheduling a service.
```

{% endraw %}

## 数据更新

当自行车处于唤醒状态且在范围内时，该集成会保持活动的蓝牙连接。自行车通过蓝牙通知发送遥测数据的变化。

该集成还会定期请求遥测数据。此请求可获取自行车不会通过通知发送的值。

如果连接中断，实体会变为不可用。该集成在收到自行车的另一条广播后会重新连接。

## 已知限制

- **蓝牙范围**：自行车必须靠近蓝牙适配器。典型范围为 5 到 10 米。
- **一次只能一个连接**：在 Home Assistant 连接之前，请断开 Specialized 应用。
- **只读访问**：该集成无法更改助力、调校或自行车配置。
- **睡眠模式**：自行车进入睡眠时会停止蓝牙通信。
- **加密设置**：账户密钥获取在设置或重新身份验证期间需要互联网访问。
- **蓝牙代理**：某些 ESPHome 代理无法完成操作系统配对请求。

## 从自定义集成迁移

内置集成与来自 Marketplace（以前称为 HACS）的自定义集成使用相同的域名和实体唯一 ID。

1. 将自定义集成更新到 0.6.0 或更高版本。
2. 重启 Home Assistant。
3. 从配置文件夹中的 `custom_components` 文件夹删除 `specialized_turbo` 文件夹。不要从 Marketplace 卸载该集成，因为 Marketplace 只会将其与其配置条目一起卸载。
4. 不要删除 Specialized Turbo 配置条目。
5. 使用包含核心集成的版本重启 Home Assistant。

Home Assistant 会保留配置条目、加密的自行车密钥和实体注册表条目。

Marketplace 可能仍会将该自定义集成为已安装状态。不要从 Marketplace 为其安装更新，因为那会重新安装自定义集成并替换内置集成。

## 隐私

在加密自行车设置期间，该集成可能会联系 Specialized。此请求会为所选自行车获取封装密钥。

Home Assistant 不会存储 Specialized 账户密码或账户令牌。

## 故障排除

### 未发现自行车

#### 症状：设置期间未列出自行车

自行车可能处于睡眠状态、超出范围，或对蓝牙适配器不可用。

##### 解决方法

1. 打开自行车电源。
2. 将自行车移近蓝牙适配器。
3. 确保蓝牙集成可用。
4. 如果您使用 ESPHome 代理，请确保已启用活动连接。

较旧的自行车可能仅广播 `WSBC...` 名称。该集成支持此名称，并在连接后选择协议。

### 自行车无法连接

#### 症状：设置报告无法完成自行车连接

另一个蓝牙客户端可能占用了连接。蓝牙后端也可能需要操作系统配对。

##### 解决方法

1. 将 Specialized 应用与自行车断开连接。
2. 从操作系统中移除旧的自行车配对。
3. 在操作系统中配对自行车。
4. 再次启动 Home Assistant 设置。

如果您使用 ESPHome 代理，请尽可能通过本地蓝牙适配器完成首次配对。

### 传感器实体不可用

#### 症状：所有自行车传感器实体显示 **不可用**

自行车可能处于睡眠状态、超出范围，或与 Home Assistant 断开连接。

##### 解决方法

1. 唤醒自行车。
2. 将自行车移近蓝牙适配器。
3. 断开其他蓝牙客户端。
4. 从 **Settings** > **Devices & services** 重新加载该集成。

### 加密密钥不可用

#### 症状：设置无法获取或使用自行车密钥

账户凭据可能不正确。Specialized 服务也可能不可用。

##### 解决方法

1. 确保 Home Assistant 可以访问互联网。
2. 确保自行车存在于 Specialized 账户中。
3. 重新输入账户凭据。
4. 如果账户获取失败，请手动输入封装密钥。

### 列出了多个 `WSBC...` 设备

某些自行车会暴露多个蓝牙端点。选择当前存在、信号较新且接受配对的端点。

信号强度为 `-127` 的端点可能已过期或不可用。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
