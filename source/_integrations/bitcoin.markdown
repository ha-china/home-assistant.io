---
description: 在 Home Assistant 中集成 Bitcoin 数据的说明。
ha_release: pre 0.7
ha_domain: bitcoin
related:
  - docs: /docs/configuration/troubleshooting/#debug-logs-and-diagnostics
    title: 调试日志
---

**Bitcoin** {% term integration %} 集成向您显示有关 [Bitcoin](https://bitcoin.org) 网络的详细信息，例如当前汇率、网络算力，以及过去 24 小时网络的繁忙程度。数据来自公开的 [blockchain.com](https://www.blockchain.com/explorer) API，因此您无需账户或 API 密钥。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Currency:
  description: "Bitcoin 汇率显示所用的货币。列表仅提供 blockchain.com 报价的货币，默认为 `USD`。"
{% endconfiguration_basic %}

## 重新配置

要稍后更改货币，您可以重新配置该集成，而无需删除后重新添加：

1. 前往 {% my integration domain="bitcoin" title="**设置** > **设备与服务** > **Bitcoin**" %}。
2. 在该条目旁边，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **重新配置**。
3. 选择新货币。
4. 选择 **提交**。

**Exchange rate** 传感器随后将以新货币显示价格。其他传感器保持不变。

## 支持的功能

**Bitcoin** 集成提供以下实体。所有实体都通过相同的两次 API 调用创建并填充。如果您只需要其中几个，可以在实体设置中隐藏或禁用其他实体。

### 传感器

- **Exchange rate**
  - **描述**：1 BTC 以您所选货币计的价格，基于 15 分钟平均价格。
- **Market price**
  - **描述**：1 BTC 以美元计的价格。
- **Trade volume**
  - **描述**：过去 24 小时主要交易所的 BTC 交易量。
- **Trade volume in USD**
  - **描述**：相同的交易量，以美元表示。
- **Miners revenue**
  - **描述**：过去 24 小时矿工赚取的币，以 BTC 计。
- **Miners revenue in USD**
  - **描述**：相同的收入，以美元表示。
- **Mined**
  - **描述**：过去 24 小时新产生的 BTC。
- **Mined blocks**
  - **描述**：过去 24 小时挖出的区块数量。
- **Blocks size**
  - **描述**：过去 24 小时挖出区块的总大小。新安装的实例以兆字节显示，而已存在的实例继续以字节显示。
- **Difficulty**
  - **描述**：当前挖出一个区块的难度。
- **Time between blocks**
  - **描述**：区块之间的平均分钟数。
- **Transactions**
  - **描述**：过去 24 小时确认的交易数量。
- **Hash rate**
  - **描述**：整个网络的估计算力，单位为 PH/s。
- **Total fees**
  - **描述**：过去 24 小时支付给矿工的交易费用，以 BTC 计。
- **Total sent**
  - **描述**：过去 24 小时所有交易输出的价值，以 BTC 计。
- **Estimated sent**
  - **描述**：相同价值的估计值（不含找零输出），以 BTC 计。
- **Total supply**
  - **描述**：流通中的所有 BTC。
- **Total blocks**
  - **描述**：链中的区块数量。
- **Next retarget**
  - **描述**：下次调整挖矿难度的区块高度。
- **Estimated transaction volume**
  - **描述**：过去 24 小时转移的估计价值，以美元计。
- **Statistics timestamp**
  - **描述**：blockchain.com 生成这些数据的日期和时间。

实体 ID 来自这些名称，例如 `sensor.bitcoin_trade_volume_in_usd`。Home Assistant 中已存在的传感器保留其原有的实体 ID，因此较旧的实例可能会有两个交易量传感器或两个矿工收入传感器，通过 `_2` 后缀加以区分，例如 `sensor.trade_volume` 和 `sensor.trade_volume_2`。

## 数据更新

**Bitcoin** 集成每 5 分钟{% term polling polls %}一次 blockchain.com。一次轮询会刷新所有实体。此间隔不可配置。

大多数传感器会保留长期统计数据，因此您可以在历史图表中查看它们数月内的变化。**Exchange rate** 不会，因为其单位是您所选的货币。要查看价格的长期统计数据，请使用始终以美元计的 **Market price**。

## 已知限制

两个 **Miners revenue** 传感器均报告 `0`，而 **Total fees** 报告负值。这些数据直接来自 blockchain.com 统计 API，该 API 目前返回的这些数值不正确。

汇率是 15 分钟平均价格而非实时价格，因此会略微滞后于市场。

## 故障排除

如果这里的提示都无法解决您的问题，欢迎[提交 bug](https://github.com/home-assistant/core/issues/new?template=bug_report.yml&integration_name=Bitcoin&integration_link=https%3A%2F%2Fwww.home-assistant.io%2Fintegrations%2Fbitcoin)，并确保附上[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)。

### 无法设置集成

#### 症状："Failed to connect"

当您尝试添加该集成时，表单显示"Failed to connect"消息。

#### 描述

Home Assistant 在向您显示表单之前，会先询问 blockchain.com 报价哪些货币。如果该请求未成功，货币列表中就没有可提供的内容，因此设置会停止。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 确保您的 Home Assistant 实例可以访问互联网。
2. 在浏览器中打开该集成使用的[货币行情](https://blockchain.info/ticker)，以检查服务是否正常运行。
3. 重新添加该集成。

### 修复问题要求您移除 YAML 配置

#### 症状："The Bitcoin YAML configuration is being removed"

升级后，修复仪表盘显示一个 Bitcoin 问题。

#### 描述

该集成现在通过 UI 设置。重启时，Home Assistant 会从您现有的 YAML 配置中读取货币，并为您创建该集成。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 从您的 {% term "`configuration.yaml`" %} 文件中移除 `bitcoin` 传感器平台。
2. 重启 Home Assistant。
3. 如果第二个问题提示导入未成功，它也会说明原因：
   - Home Assistant 无法访问 blockchain.com。稍后重启 Home Assistant 再试。
   - 您 YAML 文件中的货币不是 blockchain.com 报价的货币。更正后重启，或移除 YAML 并从 UI 添加该集成。
   - 您的 `bitcoin` 传感器平台以不同货币被列出了多次。Bitcoin 只能设置一次，因此只导入了第一个货币。移除 YAML，然后将集成重新配置为您想要的货币。

导入的传感器会根据新名称获得新的实体 ID，例如 `sensor.exchange_rate_1_btc` 变为 `sensor.bitcoin_exchange_rate`。请更新使用它们的仪表盘和自动化。您还会获得额外的传感器：YAML 的 `display_options` 设置已取消，因为配置流程不应要求您挑选实体，所以现在会创建全部 21 个传感器。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
