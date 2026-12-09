---
description: 关于如何在 Home Assistant 中集成 Blue Current 充电桩的说明。
ha_release: 2024.1
ha_domain: blue_current
---

[Blue Current](https://www.bluecurrent.nl/) 是一家生产电动汽车充电器的荷兰公司。

Blue Current 集成允许您将 Blue Current 账户连接到 Home Assistant，并监控您的充电桩。

## 前提条件

1. 登录 [my.bluecurrent.nl](https://my.bluecurrent.nl/)。
2. 点击您的用户名并进入设置。
3. 启用高级选项。
4. 再次点击您的用户名并进入高级选项。
5. 生成一个 API 令牌。

{% include integrations/config_flow.md %}

## 传感器

Blue Current 集成提供以下传感器：

### 充电桩传感器

- 活动
- 平均电流
- 平均电压
- 能耗（kWh）
- 最大用电量（安培）
  - 充电桩可使用的最大安培数。
- 离线时间
- 开始时间
- 停止时间
- 总费用（EUR）
- 总功率（估算）
- 车辆状态

以下传感器也会被创建，但[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)：

- 电流相位 1-3
- 离线最大用电量
- 剩余电流
- 智能充电最大用电量
- 电压相位 1-3

### 电网传感器

- 电网平均电流
- 电网最大电流

以下传感器也会被创建，但默认处于禁用状态：

- 电网电流相位 1-3

## 按钮

Blue Current 集成提供以下按钮：

### 充电桩按钮

- 重置
- 重启
- 停止充电会话

## 开关

Blue Current 集成提供以下开关：

- 切换 **即插即充（Plug & Charge）**
  - 允许您无需刷卡即可开始充电会话。
- 仅切换已关联的充电卡
  - 启用后，访客将无法使用该充电桩，仅允许已关联的充电卡使用。
- 切换充电桩封锁
  - 启用或禁用充电桩。
 
{% include integrations/actions.md %}
