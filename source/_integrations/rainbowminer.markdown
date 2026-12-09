---
title: RainbowMiner
description: 从 Home Assistant 监控 RainbowMiner 加密货币挖矿软件。
ha_categories:
  - computers_network.monitoring
ha_release: '2026.11'
ha_iot_class: Local Polling
ha_codeowners:
  - '@El1t3Mult1pl3x0r'
ha_domain: rainbowminer
ha_config_flow: true
ha_platforms:
  - sensor
ha_integration_type: device
ha_quality_scale: bronze
---

**RainbowMiner** {% term integration %} 集成允许您监控 [RainbowMiner](https://github.com/RainbowMiner/RainbowMiner)，这是一款开源加密货币挖矿应用程序，可在算法、矿池和币种之间自动切换，以最大化收益。

RainbowMiner 运行一个本地 HTTP API 服务器，本集成会连接到该服务器。通过此集成，您可以在 Home Assistant 中跟踪您的挖矿状态、收益和功耗。

## 前提条件

1. 确保已在您网络中的某台机器上安装并运行 [RainbowMiner](https://github.com/RainbowMiner/RainbowMiner)。
2. 在 RainbowMiner 配置中启用 RainbowMiner API 服务器。默认情况下，API 服务器监听端口 4000。
3. 如果 RainbowMiner 中启用了 API 身份验证，请准备好您的 API 用户名和密码。只有在启用身份验证时才需要这些信息。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "RainbowMiner 服务器的主机名或 IP 地址。例如，`192.168.1.50` 或 `rainbowminer.local`。"
Port:
    description: "RainbowMiner API 服务器监听的端口。默认为 `4000`。"
Username:
    description: "API 用户名。仅在 RainbowMiner 中启用了 API 身份验证时才需要。"
Password:
    description: "API 密码。仅在 RainbowMiner 中启用了 API 身份验证时才需要。"
{% endconfiguration_basic %}

## 支持的功能

RainbowMiner 集成提供以下实体。

### 传感器

#### 通用传感器

以下传感器始终可用：

- **活跃矿工（Active miners）**：当前正在运行的矿工数量。
- **功耗（Power）**：所有正在运行的矿工的总功耗，单位为瓦特。
- **运行时间（Uptime）**：RainbowMiner 的启动日期和时间。

#### 以 mBTC 计的收益

以下传感器以 mBTC 显示收益，并且始终可用：

- **总收益（mBTC）**：自 RainbowMiner 开始跟踪以来的总收益。
- **未支付余额（mBTC）**：所有矿池中当前的未支付余额。
- **预计每日利润（mBTC）**：基于当前挖矿性能估算的每日利润。
- **每周收益（mBTC）**：过去一周的总收益。
- **每日收益（mBTC）**：过去一天的总收益。
- **每小时收益（mBTC）**：过去一小时的总收益。

#### 以本地货币计的收益

以下传感器显示转换为本地货币的收益。只要 Home Assistant 配置了货币，就会创建这些传感器：

- **总收益**：总收益金额，以您的本地货币计。
- **未支付余额**：当前的未支付余额，以您的本地货币计。
- **预计每日利润**：估算的每日利润，以您的本地货币计。
- **每周收益**：过去一周的总收益，以您的本地货币计。
- **每日收益**：过去一天的总收益，以您的本地货币计。
- **每小时收益**：过去一小时的总收益，以您的本地货币计。

如果 RainbowMiner API 没有您所配置货币的汇率，这些传感器将暂时报告 `unknown`，直到汇率可用为止。

## 数据更新

RainbowMiner 集成每 30 秒向 RainbowMiner API 服务器 {% term polling "polling 轮询" %} 一次以获取更新。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
