---
description: 将 Monzo 银行账户连接到 Home Assistant，以监控账户和罐（pot）余额。
ha_release: 2024.6
ha_domain: monzo
---

[Monzo](https://monzo.com/) 是一家数字银行。**Monzo** {% term integration %} 集成可将您的 Monzo 账户连接到 Home Assistant。您可以监控账户和罐余额、追踪今天的支出、对新交易做出响应，以及在账户与其罐之间转移资金。

## 前提条件与批准

1. 使用您的 Monzo 账户登录 [Monzo 开发者门户](https://developers.monzo.com/)。
2. 前往 **Clients** > **New OAuth Client**，为 Home Assistant 创建一个 OAuth 客户端。
3. 输入以下值。重定向 URL 请严格按照所示填写；不要替换为您 Home Assistant 实例的 URL：
   - **Name**：`Home Assistant`
   - **Logo URL**：将此字段留空
   - **Redirect URLs**：`https://my.home-assistant.io/redirect/oauth`
   - **Description**：例如，`Used by the Monzo Home Assistant integration`
   - **Confidentiality**：**Confidential**

4. 提交后，您可以继续添加集成。
   - 前往 {% my integrations title="**设置** > **设备与服务**" %}，添加 **Monzo** 集成。
   - 输入您在 Monzo 开发者门户中创建的 OAuth 客户端的客户端 ID 和客户端密钥。
   - 在您授权 Home Assistant 访问后，请在 Monzo 应用中批准该请求。Home Assistant 会等待这第二次批准并自动完成设置。如果您看到 **Approval timed out** 或 **Connection error**，请按照屏幕上的说明重试。

{% include integrations/config_flow.md %}

### 添加第二个账户

1. 重复上述步骤，创建另一个 OAuth 客户端。
2. 在 Home Assistant 中，先添加新的凭据，然后再添加新的集成条目。
   - 在 **设备与服务** 页面上，选择右上角的三点 {% icon "mdi:dots-vertical" %} 菜单，选择 **应用程序凭据**，然后选择 **添加应用程序凭据**。
3. 返回 **设备与服务** > **Monzo**，选择 **添加条目**，并对第二个账户进行身份验证。

## 支持的功能

该集成会为每个 Monzo 账户和罐创建一个设备。

### 传感器

账户和罐设备提供以下传感器：

- **Balance**：账户或罐的当前余额。

账户设备还提供以下传感器：

- **Total balance**：该账户及其所有罐的当前余额总和。
- **Spent today**：自凌晨 4:00 左右（Monzo 的日界）以来从该账户支出的金额，显示为正值。收到的款项不会减少此金额。

### 交易事件

该集成会为每个 Monzo 账户创建一个 **Transaction** {% term event %} {% term entity %} 实体（entity）。当 Monzo 报告新交易时，该实体会触发 `transaction_created` 事件，并且该集成会刷新账户和罐余额。

Monzo 提供的完整交易数据可在事件实体的 `data` 属性中获取，供自动化使用。默认情况下，Home Assistant 还会将此数据存储在记录器历史中。

交易事件需要 [Home Assistant Link](/home-assistant/link/) 或在 {% my network title="**设置** > **系统** > **网络**" %} 下配置的可从网络访问的外部 URL。

{% include integrations/actions.md %}

## Monzo 自动化示例

这些蓝图提供了在 Monzo 账户与其某个罐之间转移资金的可复用自动化。

{% important %}
这些蓝图会自动转移资金。请确保您已选择正确的账户、罐和实体，并先用小额资金测试自动化。
{% endimportant %}

### 自动化：将账户保持在目标余额

此蓝图将选定的账户保持在目标余额。当账户余额发生变化时，它会将多余的金额存入选定的罐，或从中提取不足的金额。提取金额以该罐的可用余额为限。该自动化还会每 15 分钟检查一次余额，作为后备机制。

例如，您可以在活期账户中保留 1,000（以您账户的货币计），并将剩余金额转入或转出储蓄罐。

{% blueprint_example blueprint="monzo/keep_account_at_target.yaml" %}

### 自动化：按商户从罐中报销购买

此蓝图监视所选账户的 **Transaction** 事件实体。当它收到来自指定商户的借记交易时，它会从选定的罐中提取交易金额。例如，在支付 Netflix 后，它可以将相同的金额从订阅罐转回账户。

在导入蓝图之前，请在 {% my helpers title="**设置** > **设备与服务** > **辅助元素**" %} 下创建一个 **Input text** {% term helper %} 辅助元素（helper）。将其最大长度设置为 255 个字符。蓝图使用它来记住最近的交易 ID，并防止重复的 webhook 导致资金被转移两次。

{% blueprint_example blueprint="monzo/reimburse_merchant_from_pot.yaml" %}

## 数据更新

该集成每分钟通过 {% term polling polls %} 轮询从 Monzo 获取账户和罐数据。当 Monzo 通过 webhook 发送新交易时，该集成会触发该账户的 **Transaction** 事件实体，并请求立即刷新账户和罐余额。

新账户和罐会在成功刷新后添加。Monzo 不再返回的账户和罐的设备会被移除。

如果 Home Assistant 无法注册 webhook，账户和罐传感器仍会每分钟更新，但 **Transaction** 事件实体不会收到新事件。

## 已知限制

- 交易事件需要 [Home Assistant Link](/home-assistant/link/) 或在 {% my network title="**设置** > **系统** > **网络**" %} 下配置的可从网络访问的外部 URL。
- 罐转账仅在同一 Monzo 连接中的罐与其关联账户之间有效。
- 贷款（Loan）、Flex 和 Rewards 账户不支持罐转账。
- 您无法从启用了 **Added security** 的罐中提取资金。请使用 Monzo 应用从该罐中提取资金。

## 故障排除

### Monzo 在身份验证期间显示网络错误

#### 症状：输入电子邮件地址后出现“Network error”

在设置或重新身份验证期间，Monzo 身份验证页面在您输入电子邮件地址后显示 **Network error**。

#### 描述

当您在 Monzo 开发者门户中为 OAuth 客户端配置的重定向 URL 不正确时，可能会出现此错误。
如果 Home Assistant 正在使用之前某个 OAuth 客户端的已保存凭据，Monzo 也可能显示此错误。

#### 解决方法

在 [Monzo 开发者门户](https://developers.monzo.com/)中，打开 Home Assistant 使用的 OAuth 客户端，并将 **Redirect URLs** 设置为 `https://my.home-assistant.io/redirect/oauth`。请严格按照所示使用此 URL。不要将其替换为本地 URL 或 Home Assistant Link URL。然后，在 Home Assistant 中重试身份验证。

如果重定向 URL 正确，请[检查已保存的 Monzo 应用程序凭据](/home-assistant/integrations/application_credentials/#to-view-stored-application-credentials)，并将客户端 ID 与 Monzo 开发者门户中的 ID 进行比较。
如果 ID 不同，请移除现有的 Monzo 条目，[删除已保存的应用程序凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)，按照[这些手动设置说明](/home-assistant/integrations/application_credentials/#manual-setup)添加正确的凭据，然后再次添加 Monzo 集成。

### 批准超时

#### 症状：“Approval timed out”

在您设置或重新验证集成时，Home Assistant 显示 **Approval timed out**。

#### 描述

在浏览器中授权 Home Assistant 后，Monzo 需要在 Monzo 应用中进行第二次批准。Home Assistant 最多等待五分钟以获得此批准。

#### 解决方法

在 Monzo 应用中批准该请求，然后在 Home Assistant 中选择 **重试**。

### 未收到交易事件

#### 症状：余额更新，但未收到交易事件

账户和罐余额继续更新，但 **Transaction** 事件实体未收到 `transaction_created` 事件。

#### 描述

Monzo 必须能够从网络访问 Home Assistant 的 webhook。余额传感器使用轮询，因此在 webhook 不可用时仍可继续工作。

#### 解决方法

使用 [Home Assistant Link](/home-assistant/link/) 或在 {% my network title="**设置** > **系统** > **网络**" %} 下配置一个可公开访问的外部 URL。Home Assistant 会在临时故障后自动重试 webhook 注册。

### 罐转账失败

#### 症状：某个动作报告转账失败或被拒绝

**存入罐** 或 **从罐中提取** 动作未能成功完成。

#### 解决方法

- 确保账户和罐属于同一个 Monzo 连接，并且该罐属于所选账户。
- 不要选择贷款（Loan）、Flex 或 Rewards 账户。
- 对于提取操作，请确保罐中有足够的资金，并且未启用 **Added security**。
- 如果 Home Assistant 无法确认转账是否完成，请在重试之前在 Monzo 应用中检查余额。

如果问题仍然存在，请从 Monzo 集成条目下载诊断信息，并在报告问题时一并附上。

## 移除集成

此集成遵循标准的集成移除流程。Home Assistant 还会尝试移除其在 Monzo 中注册的 webhook。无需执行额外步骤。

{% include integrations/remove_device_service.md %}
