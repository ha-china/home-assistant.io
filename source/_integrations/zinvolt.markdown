---
description: 将 Zinvolt 电池与 Home Assistant 集成的说明。
ha_release: 2026.3
ha_domain: zinvolt
---

**Zinvolt** {% term integration %} 允许您在 Home Assistant 中监控您的 [Zinvolt](https://zinvolt.com/) 电池。

## 前提条件

- 一个已迁移的 Zinvolt 账户

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
    description: "您的 Zinvolt 账户的电子邮箱"
Password:
    description: "您的 Zinvolt 账户的密码"
{% endconfiguration_basic %}

## 支持的功能

### 实体

**Zinvolt** 集成提供以下实体。

#### 二进制传感器

- **已连接电网**：电池是否已连接到电网。

#### 数字（number）

- **最低充电电量**：电池的最低充电电量（百分比）。
- **最高充电电量**：电池的最高充电电量（百分比）。
- **待机时间**：电池在自动关机前保持不活动的时间（分钟）。
- **最大输出**：电池的最大输出功率（瓦）。
- **最大充电功率**：电池的最大充电功率（瓦）。

#### 选择（select）

- **模式**：电池的当前模式。

#### 传感器

- **充电状态**：电池当前的充电状态（百分比）。

## 数据更新

该集成每 30 秒{% term polling "polling 轮询" %}一次 Zinvolt 服务器以更新传感器数据。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
