---
description: 有关如何在 Home Assistant 中集成 Withings 健康产品的说明。
ha_release: 0.99
ha_domain: withings
---

**Withings** {% term integration %} 集成会使用 [Withings](https://www.withings.com) 生产的各种健康产品的数据。

## 前提条件

- Withings 账户
  - 2026 年 10 月 11 日之后创建的账户需要 [Withings+](https://www.withings.com/en-us/pages/withings-plus) 订阅。
- 已安装 Withings 应用
- 已在应用中设置 Withings 设备
- [Withings 开发者账户](#creating-a-withings-developer-account)，用于获取连接所需的 *ClientID* 和 *Secret*，以便能够从 Withings 云 API 获取数据

### 创建 Withings 开发者账户

你必须拥有一个开发者账户才能分发数据。

{% note %}
  你只需要一个开发者账户。每次配置 Withings 时都使用相同的账户和凭据。
{% endnote %}

1. [创建一个免费的开发者账户](https://account.withings.com/partner/add_oauth2)。
2. 确保选择 **Withings public cloud**（而不是 Withings US medical cloud 或类似选项）。
3. 选择 **Create an application**。
4. 在 **Application creation** 下，选择 **Public API integration**。
   - 阅读并接受条款，然后选择 **Next**。
5. 在 **Information** 下：
   - **Target environment**：*Development*
   - **Application name**：[任意名称]
   - **Application description**：[任意描述]
   - **Registered URLs**：`https://my.home-assistant.io/redirect/oauth`
     - 在 My Home Assistant 启用时保留此 URL，即使你是通过本地 IP 地址访问 Home Assistant。
     - 不要测试此 URL。在此阶段它无法工作。一旦你在 Home Assistant 中安装该集成，它就会被设置好。
   - **Change logo**：可选
6. **保存**你的更改。
   - 保存后，*ClientID* 和 *Secret* 字段将被填充。
   - 复制并妥善保存它们。下一步你将需要这些信息。

{% details "I have manually disabled My Home Assistant" %}

如果你的安装中没有 [My Home Assistant](/home-assistant/integrations/my)，
你可以使用 `<HOME_ASSISTANT_URL>/auth/external/callback` 作为重定向 URI。

在开始设置或重新认证之前，请在浏览器中使用 `<HOME_ASSISTANT_URL>` 打开 Home Assistant。该地址必须与在 Withings 注册的地址一致，包括 `https://`、主机名以及任何端口号。

例如，如果你注册了 `https://home.example.com/auth/external/callback`，则应从 `https://home.example.com` 开始设置。

Home Assistant 使用你的浏览器地址来生成此回调。通过本地 IP 地址打开 Home Assistant 会生成基于 IP 的回调。在 {% my network title="**Settings** > **System** > **Network**" %} 下更改 **Internet** 或 **Local network** URL 不会改变此登录回调。用于数据更新的 [webhook URL](#how-the-webhook-url-is-determined) 是独立的。

每次保存 Withings 开发者账户时，Withings 都会（通过 HTTP HEAD）验证这些要求。当这些检查失败时，Withings 界面并不总是清楚地说明原因。

- Home Assistant（用于创建/更新 Withings 开发者账户）：
  - 可公开访问。
  - 运行在完全限定域名上。
  - 通过由全球认可的证书颁发机构签名的 HTTPS 运行。Let's Encrypt 即可满足要求。

{% enddetails %}

{% include integrations/config_flow.md %}

## 数据更新

{% term integration %} 集成会自动检测你是否可以使用 webhook。这使得{% term integration %}集成仅在有新数据时才更新。
睡眠二进制传感器只有在{% term integration %}集成能够与 Withings 建立 webhook 时才能工作。

### Webhook 要求

要使 webhook 正常工作，你的 Home Assistant 实例必须能够被 Withings 云服务访问。必须满足以下要求：

- **可公开访问**：你的 Home Assistant 实例必须可以从互联网访问。
- **443 端口上的 HTTPS**：Withings 特别要求 HTTPS 使用 443 端口。在非标准端口（例如 8443）上使用 HTTPS 将无法工作。
- **有效的 SSL 证书**：证书必须由全球认可的证书颁发机构签发，例如 Let's Encrypt。自签名证书将无法工作。

{% important %}
如果无法建立 webhook，某些传感器将不可用。特别是，睡眠二进制传感器没有轮询回退机制，需要正常工作的 webhook 才能运行。
{% endimportant %}

#### webhook URL 是如何确定的

你无需在集成中的任何地方输入 webhook URL。Home Assistant 会根据在 {% my network title="**Settings** > **System** > **Network**" %} 下配置的 URL 自动构建它，后面跟随一个内部 webhook 路径。

Home Assistant 优先使用 **Internet** URL，并回退到 **Local Network** URL。要成功注册 Withings webhook，Home Assistant 选择的 URL 必须是 443 端口上具有有效证书的公共 HTTPS URL。

如果你使用来自 [Nabu Casa](https://www.nabucasa.com/) 的 Home Assistant Link，则会注册一个 cloudhook。Cloudhook 会自动满足上述所有要求，无需任何网络配置。

#### 更改 webhook URL

如果你在日志中看到类似 `Webhook not registered - HTTPS is required` 或 `Webhook not registered - port 443 is required` 的警告，说明 Home Assistant 选择的 URL 不是有效的公共 HTTPS URL。这通常发生在 **Internet** URL 为空且 **Local Network** URL 指向本地 HTTP 地址时。

要解决此问题：

1. 前往 {% my network title="**Settings** > **System** > **Network**" %}。
2. 在 **Internet** 下，输入 Withings 应用于访问你实例的公共 HTTPS URL，例如 `https://home.example.com`。
3. 选择 **Save**。

你可以将 **Local Network** URL 保持为你的内部 HTTP 地址。Home Assistant 使用 **Internet** URL 处理 webhook，而偏好本地通信的集成则继续使用 **Local Network** URL。

## 可用数据

{% term integration %} 集成提供了多个实体（entity），其中一些只有在有数据可用时才会动态启用。

例如，像体重这样的测量传感器只有在过去 14 天内注册了数据时才能工作。因此，如果你开始使用新设备（例如测量体温），或者你在应用中手动更新了一个数值，传感器就会自动出现。

只有当{% term integration %}集成能够在最近一天内找到你的睡眠数据时，才会创建睡眠传感器。

锻炼{% term calendar %}以及锻炼和活动传感器显示最新可用数据点是否不超过 14 天。

### 基础代谢率

**基础代谢率**（Basal metabolic rate）传感器以千卡/天（kcal/day）为单位显示你在静息状态下估计的每日能量需求。它[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，并且仅在 Withings 返回此测量值时才会创建。

Withings 列出基础代谢率需要其 Advanced Biomarkers API 计划。有关支持的设备和 API 可用性，请参阅 [Withings 可用的健康数据](https://developer.withings.com/developer-guide/v3/data-api/all-available-health-data/)。

### 代谢年龄

**代谢年龄**（Metabolic age）传感器以年为单位显示 Withings 为你估计的代谢年龄。它[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，并且仅在 Withings 返回此测量值时才会创建。要了解哪些设备可以测量它，请参阅 [Withings 可用的健康数据](https://developer.withings.com/developer-guide/v3/data-api/all-available-health-data/)。

### 默认禁用的睡眠传感器

以下睡眠传感器显示你昨晚睡眠的数据。它们[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。与所有睡眠传感器一样，只有在最近一天内有睡眠数据时才会创建它们。

- **总睡眠时间**（Total sleep time）：你睡了多久，以小时为单位。
- **在床时间**（Time in bed）：你在床上的时间，以小时为单位。
- **入睡后清醒时间**（Awake after sleep onset）：你首次入睡后保持清醒的时间，以小时为单位。
- **睡眠效率**（Sleep efficiency）：你在床上时间中实际睡眠的比例，以百分比表示。
- **REM 睡眠阶段**（REM sleep phases）：你经历的 REM 睡眠阶段数量。
- **离床次数**（Out of bed count）：你离开床的次数。
- **睡眠开始时的心率变异性**（Heart rate variability at sleep start）和**睡眠结束时的心率变异性**（Heart rate variability at sleep end）：夜间开始和结束时你的平均心率变异性，以毫秒为单位。
- **呼吸暂停低通气指数**（Apnea-hypopnea index）：你睡眠时呼吸停止或变得非常浅的每小时次数，以次/小时为单位。Withings 仅在某些地区和某些设备上提供此数值。如果 Withings 没有当晚的数值，传感器将显示 **Unknown**。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
