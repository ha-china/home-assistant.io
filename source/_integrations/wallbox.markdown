---
description: 将 Wallbox 电动汽车充电桩的传感器集成到 Home Assistant 的说明
ha_release: 2021.6
ha_domain: wallbox
---

**Wallbox** {% term integration %} 会从 [MyWallbox Portal](https://my.wallbox.com) 拉取您的 Wallbox 充电站的数据。
使用此集成可以通过 **Wallbox** 充电桩监控汽车的充电情况，并修改 **充电功率**、**电价**、**太阳能充电** 和 **暂停/恢复** 等设置。此集成收集的用电量数据可用于 [能源仪表盘](/home-assistant/home-energy-management)。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Station Serial Number:
  description: "充电桩的序列号。您可以在 Wallbox App 或 Wallbox Portal 中找到它。"
Username:
  description: "此集成仅支持常规/电子邮件登录，不支持 Apple 或 Google 账户。"
{% endconfiguration_basic %}

## 传感器

该 {% term integration %} 会添加以下传感器：

- 已充电量（kWh）
- 已充绿色能源（kWh）
- 已充电网电量（kWh）
- 已增加续航（km）
- 充电功率（kW）
- 充电速度
- 充电时间
- 费用（[default currency]）
- 当前模式
- 电站价格（[default currency]/kWh）
- 电价（[default currency]/kWh）
- 最大可用功率（A）
- 电池电量（%）
- 状态描述
- 最大充电电流（A）
- 最大 ICP 电流（A）

## 数字（Number）

该 {% term integration %} 会添加以下数字实体：

- 最大充电电流（A）
- 最大 ICP 电流；这是可用于负载均衡的最大电流（A）
- 电价（[default currency]/kWh）

仅当所提供的用户名具有修改最大充电电流的足够权限时，才会加载该数字 {% term entity %}。

## 锁（Lock）

该 {% term integration %} 会添加一个锁 {% term entity %}，允许您锁定充电桩。此功能仅对具有管理员权限的用户有效。

## 选择（Select）

该 {% term integration %} 会添加一个选择 {% term entity %} 来控制太阳能充电选项，允许您在 **Eco 模式**、**完全太阳能** 或 **禁用太阳能充电** 之间进行选择。

## 开关（Switch）

该 {% term integration %} 会添加一个开关 {% term entity %}，允许您暂停/恢复充电过程。

## 按钮（Button）

该 {% term integration %} 会添加一个 **恢复计划** 按钮 {% term entity %}。按下它可以恢复充电桩的预设计划和 EcoSmart 模式（在手动停止之后），其功能与 Wallbox 移动应用中的 **恢复计划** 操作相同。

此操作需要具有管理员权限的用户。如果配置的用户缺少该权限，按下按钮将失败并报错，同时会产生一个修复问题。详情请参阅 [权限不足](#insufficient-rights)。

## 数据更新

对于拥有 1 个充电桩的用户，数据每 90 秒刷新一次；对于拥有多个 Wallbox 的用户，此刷新间隔会乘以充电桩的数量。请注意，此更新间隔是与 Wallbox 协商确定的，以避免使其基础设施过载。不建议更改此刷新频率。

## 故障排除


### 设置错误

- 此集成只能使用常规登录方式。
- 不支持 Google 或 Apple 登录。
- 您可以在 Wallbox App 或 Wallbox Portal 的充电桩（Chargers）部分找到充电桩的序列号。

### 连接失败

用户经常反映其充电桩的 Wi-Fi 接收存在问题；如有可能，请使用有线连接。同时请确认充电桩正在与 Wallbox Portal 通信。


### 权限不足

此集成需要管理员凭据才能正常运行。请在 Wallbox 门户中为该用户分配适当的权限。


### 其他问题

请务必首先检查 Wallbox Portal 是否正在接收数据，因为此集成使用相同的 API。许多问题都与充电桩的连接性有关。

## 移除集成

{% include integrations/remove_device_service.md %}
