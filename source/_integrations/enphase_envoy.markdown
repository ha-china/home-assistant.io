---
description: 关于如何使用 Home Assistant 设置 Enphase Envoy 的说明。
ha_release: 0.76
ha_domain: enphase_envoy
---

**Enphase Envoy** {% term integration %} 用于与 [Enphase IQ Gateway](https://enphase.com/installers/communication) 集成，后者是 [Enphase](https://enphase.com/homeowners) 太阳能逆变器和电池的通信设备。在本文档以及集成实体名称中，Enphase IQ Gateway 通常称为 `Envoy`，这一名称源自此集成创建之时，并因其简洁的格式而得以保留。

## 支持的设备

实际型号和已安装的组件将决定可用的[功能](#capabilities)以及可以向[能源仪表盘](#energy-dashboard)提供哪些数据。Envoy 固件存在[已知问题](#known-issues-and-limitations)，这些问题可能会随着版本变化而出现或消失。

此集成适用于：

- 仅具有发电指标的较旧和较新 <abbr title="IQ Gateway">Envoy</abbr> 型号（例如 Envoy-R (LCD)、Envoy-S（非计量型））
- 同时提供发电和用电指标的较新 <abbr title="IQ Gateway">Envoy</abbr> 型号（例如配备 <abbr title="current transformers">CT</abbr> 的 Envoy-S Metered）。
- 各种内置 <abbr title="IQ Gateway">Envoy</abbr> 的 Enphase IQ Combiner 产品，其显示方式与独立网关相同。
- 没有太阳能逆变器、仅有电池或其他非太阳能功能的 Envoy 安装。请参阅[无太阳能](#no-solar-mode)主题。

## 不支持的设备

此集成不适用于：

- 运行 3.9 之前固件且缺少 REST API 的较旧 Envoy 型号。

## 前提条件

- <abbr title="IQ Gateway">Envoy</abbr> 必须已完成配置和调试。
- <abbr title="IQ Gateway">Envoy</abbr> 必须位于您的本地网络中，且 Home Assistant 能够通过 IPV4 与其连接。（另请参阅故障排除中的[周期性网络连接问题](#periodic-network-connection-issues)）
- <abbr title="IQ Gateway">Envoy</abbr> 固件版本为 3.9 或更高。
- 使用 <abbr title="IQ Gateway">Envoy</abbr> 固件 7 及更高版本时：
  - 一个 Enphase 云端用户名和密码。
  - Home Assistant 2023.9 或更高版本。

{% note %}
如果您的 Enphase 账户启用了多因素认证，请务必阅读[必需的手动输入](#required-manual-input)和[凭据和/或令牌配置](#credentials-andor-token-configuration)，以了解如何手动输入令牌。
{% endnote %}

{% include integrations/config_flow.md %}

### 必需的手动输入

配置单个 Envoy 需要您输入以下信息：

{% configuration_basic %}

Host:
  description: "要配置的 Envoy 的名称或 IP 地址。<br> 如果 Envoy 已被自动发现，则会预先填写"
Username:
  description: "对于固件版本 7.0 及更高版本，请输入您的 Enphase 云端用户名。在首次配置或令牌过期时，会使用 Enphase 云端用户名和密码从 Enphase 网站获取为期一年的令牌。<br>如果您的 Enphase 账户使用多因素认证，则必须手动输入访问令牌，而不是输入用户名和密码。<br>对于 7.0 之前的固件，请输入用户名 *installer*，无需密码。"
Password:
  description: "对于固件版本 7.0 及更高版本，请输入您的 Enphase 云端密码。<br>对于 7.0 之前的固件且用户名为 *installer* 时，请留空。"
Enter the Envoy access token manually:
  description: "如果您想启用或禁用手动输入令牌，请选中或清除此选项，然后选择**提交**。表单将在用户名/密码输入模式和令牌输入模式之间切换。如果您的 Enphase 云端账户启用了多因素认证，请使用手动令牌输入模式。请参阅[凭据和/或令牌配置](#credentials-andor-token-configuration)。"
Envoy access token:
  description: "输入从 [Enphase 令牌门户](https://entrez.enphaseenergy.com) 获取的访问令牌。字段下方的说明文字包含门户链接以及当前令牌的有效期。此字段仅在启用 **Enter the Envoy access token manually** 时可用。"
Envoy has no solar inverters:
  description: "如果您的 Envoy 未安装太阳能逆变器，请选择此选项。选中后，集成将不会收集缺失的太阳能发电数据。这可避免 Envoy 出现显著的响应延迟，从而可能导致集成启动失败或数据收集延迟。请参阅下方的[无太阳能模式](#no-solar-mode)。"
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

下面列出了可启用/禁用的选项。这些选项均未默认设置，也不需要设置即可使集成正常运行。仅在所述情况下才需要设置这些选项。

{% configuration_basic %}
Collect test fixture data in diagnostics report:
  description: "否/是 <br> 当请求新功能或固件升级时，可能会出现现有测试夹具不再覆盖所有测试用例而需要新夹具的情况。系统可能会要求您为此类测试夹具提供数据。如果是这样，并且您愿意提供数据，设置此选项可将测试数据的收集包含在[诊断报告](#fixtures)中。"
Always use a new connection when requesting data from the Envoy:
  description: "否/是 <br> 某些较旧的 Envoy 固件在使用默认的 keep-alive 连接时可能会出现连接问题并报告失败。设置此选项后，将禁用 keep-alive，并在每次数据请求时建立新连接。这会使这些固件版本的通信更加可靠。此问题曾针对 Envoy-R 报告，但也可能适用于其他较旧固件版本。"
{% endconfiguration_basic %}

## 凭据和/或令牌配置

配置 Envoy 时，会出现一个表单，提示您输入[必需的手动输入](#required-manual-input)。在所有情况下都需要指定 Envoy 的 IP 地址。在大多数情况下，IP 地址会由检测机制预先填写。如果不是这样，请手动输入，因为它是必填字段。

{% details "Configuration form in automatic token retrieval mode" %}
<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_automatic_token.png" alt="Example screenshot of Envoy configuration form in automatic token retrieval mode.">
  <figcaption>自动令牌获取模式下的 Envoy 配置表单。</figcaption>
</figure>
{% enddetails %}

对于 7.0 之前的固件，可以使用用户名 *installer* 且无需密码来配置 Envoy。在表单中输入这些信息，然后选择**提交**。

对于固件版本 7.0 及更高版本，您需要输入您的 Enphase 云端用户名和密码。Home Assistant 会将这些凭据存储在配置中，并使用它们从 Enphase 令牌门户获取访问令牌。令牌获取会在配置过程中首次进行，并在一年期令牌过期前 30 天再次进行。配置期间必须能够访问 Enphase 令牌门户。如果不能访问，配置将失败，您需要稍后重试。如果在令牌过期前 30 天的令牌刷新尝试期间无法访问 Enphase 令牌门户，Home Assistant 将在接下来的几天内重试刷新，直到成功为止。

如果您的 Enphase 云端账户启用了多因素认证，自动令牌获取将无法工作。您将必须手动获取令牌并在表单中输入。如果是这种情况，您必须将配置方法切换为手动令牌输入。为此，请选中 `Enter the Envoy access token manually` 选项并选择**提交**。这会将表单更改为仅提示主机和令牌。输入从 [Enphase 令牌门户](https://entrez.enphaseenergy.com) 获取的访问令牌。表单字段下方的说明包含门户链接以便于访问，并显示令牌过期前的剩余天数。

{% details "Configuration form in manual token entry mode" %}
<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_manual_token_entry.png" alt="Example screenshot of Envoy configuration form in manual token entry mode.">
  <figcaption>手动令牌输入模式下的 Envoy 配置表单。</figcaption>
</figure>
{% enddetails %}

如果您不希望 Home Assistant 为此集成存储您的 Enphase 云端用户名和密码，您也可以使用手动令牌输入模式。在此模式下，Home Assistant 仅为此集成存储令牌。

要从手动令牌输入切换回自动令牌获取，请使用相反的过程。取消选中 `Enter the Envoy access token manually` 选项并选择**提交**，以切换到用户名/密码输入模式。

### 令牌过期修复

在手动令牌输入模式下，您需要及时更新令牌。为了及时提醒您，集成会在**设置**中显示修复提示。当令牌将在未来 30 天内过期时，该修复提示会显示。使用 Envoy 集成的[重新配置](#reconfigure)菜单选项来更新令牌。如果您选择忽略该修复提示，它将在第二天再次显示。当令牌更新并再次有效后，该修复提示将消失。

## 重新配置

此集成支持通过 {% my integrations title="**Settings** > **Devices & services** > **Integrations** " %} 中 Enphase Envoy 集成的 `reconfigure` 菜单选项来更新 Envoy 配置。重新配置可用于更改 Envoy 的 IP 地址、用户名、密码、手动令牌输入模式、令牌和/或 Envoy 无太阳能逆变器的设置。`reconfigure` 菜单会显示如[凭据和/或令牌配置](#credentials-andor-token-configuration)和[必需的手动输入](#required-manual-input)中所述的表单，并带有当前已配置的信息。

在以下情况下使用此菜单：

- 您更改了 Enphase 云端凭据。
- 您需要更改 Envoy 的 IP 地址，即使设备 IP 地址的更改通常会被自动检测并更新。
- 您在 Enphase 账户上启用了多因素认证，并需要将配置切换为手动令牌输入。
- 在手动令牌输入模式下，您需要在过期前更新手动令牌。
- 如果 Envoy 固件升级需要从本地 Envoy 用户名/密码切换为使用 Enphase 用户名/密码的基于令牌的认证。

## 重新认证 Envoy

如果自动令牌刷新未能更新令牌，或手动输入的令牌未在过期前更新，则 Envoy 需要重新认证。Home Assistant 会显示此状态，当您解决此问题时，过程与[凭据和/或令牌配置](#credentials-andor-token-configuration)中所述相同。有一个区别：重新认证表单中不显示 IP 地址。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}

## 功能

此集成会根据您的 Enphase 系统配置提供各种实体。Envoy 可以与 Enphase IQ 微逆变器、Enphase ACB 和 IQ 电池、Enphase Ensemble Enpower 开关和减载继电器、Enphase 兼容发电机以及 IQ Meter Collar 通信。

{% note %}

- 您可能知道所指产品的名称在过去或未来有其他叫法。
- 在本文档中，术语 SN 用作设备序列号的占位符。实体将包含设备的实际序列号。
{% endnote %}

### 太阳能发电数据

所有带太阳能逆变器的 Envoy 型号（无论是否安装了发电 <abbr title="current transformers">CT</abbr>），以及所有固件版本，都会报告太阳能当前和历史发电数据。

#### 汇总发电数据

Envoy 设备会报告所有已连接微逆变器的汇总数据。

##### 发电传感器实体

- **Envoy <abbr title="Envoy serial number">SN</abbr> 当前发电功率**：当前逆变器总发电功率，单位为 W。
- **Envoy <abbr title="Envoy serial number">SN</abbr> 过去七天的发电量**：前 7 天（不含今天）的发电量，单位为 Wh，显示时缩放为 kWh。（请参阅已知限制[能量不正确](#energy-incorrect)）。此实体不会记录在统计中。
- **Envoy <abbr title="Envoy serial number">SN</abbr> 今日发电量**：自午夜以来的发电量，单位为 Wh，默认显示缩放为 kWh。（请参阅已知限制[延迟重置](#late-reset)、[能量不正确](#energy-incorrect)）。
- **Envoy <abbr title="Envoy serial number">SN</abbr> 终身发电量**：终身发电量，单位为 Wh，默认显示缩放为 MWh。（请参阅已知限制[终身重置](#lifetime-reset)）。

<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_solar_production.png" alt="Envoy device">
  <figcaption>带有太阳能发电实体的 Envoy 设备。</figcaption>
</figure>

与[多相 CT 相位数据](#ct-aggregate-and-phase-data)一起使用时，还会提供已禁用的相位实体。

{% note %}
对于非计量型 Envoy，发电数据从 [API](#enphase-api-reference) 中描述的端点读取。对于计量型 Envoy，数据从不在此 API 中列出的端点读取。所使用的端点数据质量在较旧固件版本中表现良好，但据报道在近期固件版本中有所不同。作为替代方案，可考虑使用[发电 CT](#current-transformers)实体。
{% endnote %}

#### 单个微逆变器发电数据

Envoy 会报告单个微逆变器设备的发电数据。SN 是微逆变器的序列号。

##### 传感器实体

- **Inverter <abbr title="micro-inverter serial number">SN</abbr>**：逆变器当前发电功率，单位为 W。
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> 最后报告**：Envoy 最后一次从逆变器收到数据更新的时间。逆变器向 Envoy 报告的典型更新频率为每 5 到 15 分钟一次。此实体对所有逆变器均[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> 终身最大功率**：逆变器测得的最大发电功率（W）。此实体对所有逆变器默认禁用。

根据 Envoy 固件版本，Envoy 可能还会提供逆变器设备数据。如果是这样，则会提供额外的实体。这些实体对所有逆变器默认禁用。请根据需要启用它们。

- **Inverter <abbr title="micro-inverter serial number">SN</abbr> 直流电压**：逆变器测得的直流电压（V）。
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> 直流电流**：逆变器测得的直流电流（A）。
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> 交流电压**：逆变器测得的交流电压（V）。
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> 交流电流**：逆变器测得的交流电流（A）。
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> 频率**：逆变器测得的频率（Hz）。
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> 温度**：逆变器测得的温度（°C）。
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> 发电量**：逆变器在上一个报告周期内产生的能量（mWh）。
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> 今日发电量**：逆变器今天产生的能量（Wh）。
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> 终身发电量**：逆变器终身产生的总能量（Wh）。
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> 报告持续时间**：上次报告数据所覆盖的时间，单位为秒。

{% note %}
由于 Envoy 固件的限制，逆变器设备数据仅在配置了 49 个或更少逆变器时可用。当配置的逆变器超过 49 个时，每个逆变器仅提供 3 个发电实体。
{% endnote %}

<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_inverter_device.png" alt="micro-inverter device">
  <figcaption>带有太阳能发电实体的微逆变器设备。</figcaption>
</figure>

### 家庭用电数据
家庭用电数据需要配备并配置了至少 1 个用电（net-consumption 或 total-consumption）<abbr title="current transformers">[CT](#current-transformers)</abbr> 的 Envoy Metered。Envoy 会在其某个端点报告中计算家庭用电值。所使用的端点不在官方 [API](#enphase-api-reference) 文档中，且数据质量随固件演进有所变化/可能继续变化。如果安装的是 total-consumption CT，可以考虑使用 [total-consumption CT](#current-transformers) 实体作为替代方案。

#### 用电传感器实体

- **Envoy <abbr title="Envoy serial number">SN</abbr> Current power consumption**：当前用电功率，单位 W。
- **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime energy consumption**：累计用电量，单位 Wh，默认显示单位为 MWh。
- **Envoy <abbr title="Envoy serial number">SN</abbr> Energy consumption last seven days**：过去 7 天（不含今天）的用电量，单位 Wh，显示单位为 kWh。（参见已知限制 [Energy Incorrect](#energy-incorrect)）该实体不记录统计数据。
- **Envoy <abbr title="Envoy serial number">SN</abbr> Energy consumption today**：自午夜以来的用电量，单位 Wh，默认显示单位为 kWh。（参见已知限制 [Energy Incorrect](#energy-incorrect)）

<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_consumption.png" alt="consumption entities">
  <figcaption>配备 CT 的 Envoy Metered，报告发电和用电实体。</figcaption>
</figure>

与[多相 CT 相位数据](#ct-aggregate-and-phase-data)一起使用时，已禁用的相位实体可用但不会显示。可按需启用。

### 电流互感器（Current Transformers）

Envoy Metered 最多可配备 6 个 <abbr title="current transformers">CT</abbr>。它们可以被分配用于单相或多相配置中的发电、用电和/或储能测量。

下图显示了 CT 的安装位置及其称呼方式。与 IQ Combiner 一起使用时，可能会安装并显示更多 CT。有关汇流箱配置的更多详细信息，请参阅 [IQ Combiner 参考](#iq-combiner-reference)。

- 发电 CT 测量太阳能发电与配电盘之间的能量交换。
- 如果用电 CT 安装为 **Load only**（即 **total-consumption**），它测量从配电盘到负载/家庭的能量交换。
- 如果用电 CT 安装为 **Load with Solar**（即 **net-consumption**），它测量配电盘与电网之间的能量交换。
- 储能 CT 测量电池储能与配电盘之间的能量交换。

<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_ct_model.png" alt="ct model">
  <figcaption>Envoy 电流互感器。</figcaption>
</figure>

{% note %}
这绝不代表配置方向，因为实际配置取决于当地规则、安装商设计和 Enphase 安装指南。基于特定需求或规则，可能存在差异。这仅描述了本文档中用于说明集成操作的简化视图和命名约定。更多信息请参阅 [Enphase 文档](https://enphase.com/installers/resources/documentation/communication)。
{% endnote %}

当 Envoy Metered 配备发电 CT 时，CT 数据将用于提供[汇总太阳能发电数据](#aggregated-production-data)。同样，安装的用电 CT 将是[家庭用电数据](#house-consumption-data)的来源。

安装的要么是 net-consumption CT，要么是 total-consumption CT。Envoy 会计算另一个的数据。

#### CT 汇总与相位数据

在多相配置中使用 <abbr title="current transformers">[CT](#current-transformers)</abbr> 时，汇总数据和各相位数据均可用。如果只配置了 1 个相位，相位数据与汇总数据相同，不会创建相位实体。如果配置了多个相位，则会为每个相位创建已禁用的相位实体，可按需启用。

相位实体的名称使用汇总实体的名称，并在后缀中加上相位名称。相位名称为 **L1**、**L2**、**L3**。例如，启用后，相位 3 上的 [**lifetime energy production**](#solar-production-data) 可用为 **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime energy production L3**。

#### 电流互感器实体

CT 测量能量交换的多个属性，这些属性作为 Envoy 设备实体提供。有些默认启用，有些则没有，可按需启用后者。

CT 实体名称使用格式：**Envoy <abbr title="Envoy serial number">SN</abbr> <abbr title="CT Entity name part from table">CT Entity</abbr>**。SN 是 Envoy 的序列号，与所有其他实体一样。CT Entity 部分包含描述中的实际 CT 名称，在下表中显示为 \<type\>。

| CT Entity | Enabled | Description |
| ----------------------------------------- | - | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **\<type\> CT energy delivered**          | Y | 输送到配电盘的累计能量，单位 Wh。                                                                                    |
| **\<type\> CT energy received**           | Y | 从配电盘接收的累计能量，单位 Wh。                                                                                   |
| **\<type\> CT power**                     | Y | 功率，单位 W。正值表示流向配电盘。                                                                                                   |
| **Frequency \<type\> CT**                 | N | 频率，单位 Hz。                                                                                                                          |
| **Voltage \<type\> CT**                   | N | 电压，单位 V。（参见限制 [Summed voltage](#summed-voltage)）。                                                                        |
| **\<type\> CT current**                   | N | 电流，单位 A。                                                                                                                             |
| **Powerfactor \<type\> CT**               | N | 功率因数，有功功率与视在功率之比。                                                                                           |
| **Metering status \<type\> CT**           | N | 计量过程的状态：`normal`、`not-metering`、`check-wiring`。                                                                 |
| **Meter status flags active \<type\> CT** | N | 激活的 CT 状态标志数量。非零时请参阅故障排除 [CT Active flag count is non-zero](#ct-active-flag-count-is-non-zero)。 |

例如，Envoy 1234 的发电 CT 电压实体名称为 **Envoy 1234 Voltage production CT**。

过去存在一些名称例外，为保持向后兼容而保留。这些列在下表中，显示支持的 CT。例如，net-consumption CT 输送的能量命名为 **Envoy 1234 lifetime net energy consumption**，而不是标准的 **Envoy 1234 net consumption CT energy delivered**。

| CT Type | Description | entity name exceptions |
| --- | --- | --- |
| Production | 太阳能到配电盘 |  |
| Net-consumption | [电网到配电盘](#grid-sensor-entities) | energy delivered: **lifetime net energy consumption** <br> energy received: **lifetime net energy production** <br> power: **current net power consumption** |
| Total-consumption | 家庭负载到配电盘 |  |
| Storage | [电池到配电盘](#battery-storage-data) | energy delivered: **Lifetime battery energy discharged:** <br> energy received:**Lifetime battery energy charged** <br> power: **Current battery discharge** |
| Backfeed | 汇流箱到配电盘 | |
| Load | 备用负载到配电盘 | |
| EVSE | 汇流箱到电动车 | |
| PV3P | 第三方光伏到配电盘 | |

### 电网传感器实体

当 Envoy Metered 配备 [net-consumption CT](#current-transformers) 时，可提供电网输入和输出实体。使用这些实体时，请参阅限制 [Grid Import/Export values incorrect](#grid-importexport-values-incorrect)。这些是 net-consumption CT 实体，但使用非标准的 CT 命名方案。

- **Envoy <abbr title="Envoy serial number">SN</abbr> Current net power consumption**：当前与电网之间的功率交换，从电网（正值）/到电网（负值），单位 W，默认显示单位为 kW。
- **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime net energy consumption**：从电网消耗/输入的累计能量，单位 Wh，默认显示单位为 MWh。
- **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime net energy production**：向电网生产/输出的累计能量，单位 Wh，默认显示单位为 MWh。

使用 IQ Metered Collar 时，net-consumption CT 集成在项圈中。

与[多相 CT 相位数据](#ct-aggregate-and-phase-data)一起使用时，已禁用的相位实体也可用。

#### 电网平衡输入/输出传感器实体

当 Envoy Metered 配备的是 [total-consumption CT](#current-transformers) 而非 [net-consumption CT](#current-transformers) 时，无法获得电网输入和输出测量值。Envoy 会在其某个端点报告中计算电网输入和输出的平衡值。这些平衡的功率和能量实体可用，默认禁用。

所使用的端点不在官方 API 文档中，且数据质量随固件演进有所变化/可能继续变化。

- **Envoy <abbr title="Envoy serial number">SN</abbr> balanced net power consumption**：当前与电网之间的功率交换，从电网（正值）/到电网（负值），单位 W，默认显示单位为 kW。
- **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime balanced net energy consumption**：电网输入和输出能量的累计平衡值（差值），单位 Wh，默认显示单位为 kWh。

与[多相 CT 相位数据](#ct-aggregate-and-phase-data)一起使用时，已禁用的相位实体也可用。

### 电池储能数据

多代和多配置的 Enphase 电池系统都可以提供集成实体数据。

- **AC-Batteries**：第一代电池系统，已停产。
- **IQ Batteries**：当前的 Enphase 电池型号。

电池可以以独立配置实现，或作为带有 Enpower/IQ System Controller 的 Enphase Ensemble 系统的一部分。

#### IQ 电池数据

##### 汇总 IQ 电池传感器实体

汇总 IQ 电池数据包括所有已安装的 IQ Batteries。

- **Envoy <abbr title="Envoy serial number">SN</abbr> Battery**：当前汇总的充电状态，单位 %
- **Envoy <abbr title="Envoy serial number">SN</abbr> Available battery energy**：当前汇总的 IQ 电池能量含量，单位 Wh
- **Envoy <abbr title="Envoy serial number">SN</abbr> Battery capacity**：汇总的 IQ 电池最大能量含量，单位 Wh
- **Envoy <abbr title="Envoy serial number">SN</abbr> Reserve battery level**：配置的汇总 IQ 电池备用充电状态，单位 %
- **Envoy <abbr title="Envoy serial number">SN</abbr> Reserve battery energy**：配置的汇总 IQ 电池备用能量含量，单位 Wh

如果安装了[储能 <abbr title="current transformers">CT</abbr>](#current-transformer-entities)，以下实体可用。这些是储能 CT 实体，但使用非标准的 CT 命名方案。

- **Envoy <abbr title="Envoy serial number">SN</abbr> Current battery discharge**：当前电池的输入/输出功率，单位 W。
- **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime battery energy discharged**：从电池放电的累计能量，单位 Wh，默认显示格式为 MWh。
- **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime battery energy charged**：充入电池的累计能量，单位 Wh，默认显示格式为 MWh。

<figure id="aggregated-iq-battery-data">
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_aggr_iq_battery.png" alt="aggregated iq battery">
  <figcaption>未安装 <a href="#current-transformers">储能 CT</a> 和 <a href="#enpower-data">Enpower</a> 的 Envoy 汇总 IQ 电池传感器实体。</figcaption>
</figure>

{% note %}
如果安装了 Enpower 设备，则 **Charge from grid**、**Reserve battery level** 和 **Storage mode** 将作为 [Enpower 设备实体](#enpower-binary-sensor-entities)提供，而不是 Envoy 设备实体。
{% endnote %}

#### 单个 IQ 电池数据

对于每个 IQ Battery，都会创建一个 Encharge 设备，链接到 Envoy 父设备。每个 Encharge 设备都提供单个电池传感器。

##### 单个 IQ 电池传感器实体

- **Encharge <abbr title="Encharge serial number">SN</abbr> Battery**：电池当前充电状态，单位 %
- **Encharge <abbr title="Encharge serial number">SN</abbr> Power**：当前功率，单位 W
- **Encharge <abbr title="Encharge serial number">SN</abbr> Apparent Power**：当前视在功率，单位 VA
- **Encharge <abbr title="Encharge serial number">SN</abbr> Temperature**：当前温度，单位为摄氏度或华氏度，取决于您的本地化设置。
- **Encharge <abbr title="Encharge serial number">SN</abbr> Last reported**：Envoy 从电池收到最后一次更新的时间。
- **Encharge <abbr title="Encharge serial number">SN</abbr> Communication level 2.4 GHz**：无线 2.4 GHz 信道的通信水平，范围为 0 到 5。此诊断实体默认禁用。
- **Encharge <abbr title="Encharge serial number">SN</abbr> Communication level sub-GHz**：sub-GHz 信道的通信水平，范围为 0 到 5。此诊断实体默认禁用。

##### 单个 IQ 电池二进制传感器实体

- **Encharge <abbr title="Encharge serial number">SN</abbr> Communicating**：Encharge 电池的通信状态，Connected / Disconnected。这是一个诊断实体。
- **Encharge <abbr title="Encharge serial number">SN</abbr> DC Switch**：Encharge 电池的直流开关关闭状态，On / Off。这是一个诊断实体。

<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_encharge.png" alt="iq battery">
  <figcaption>Envoy Encharge IQ 电池传感器实体。</figcaption>
</figure>

#### AC 电池数据

汇总 AC 电池数据（所有 AC 电池合并）和单个 AC 电池数据均可用。ACB 汇总设备保存合并值和睡眠/唤醒控制。每个 AC 电池也有自己的设备，嵌套在 ACB 汇总设备下。

##### 汇总 AC 电池传感器实体

ACB 汇总设备保存所有 AC 电池的合并值。

- **ACB <abbr title="Envoy serial number">SN</abbr> Battery**：当前汇总的 AC 电池充电状态，单位 %
- **ACB <abbr title="Envoy serial number">SN</abbr> Battery state**：汇总的 AC 电池状态：charging、idle、discharging、full
- **ACB <abbr title="Envoy serial number">SN</abbr> Power**：当前汇总的 AC 电池功率，单位 W
- **ACB <abbr title="Envoy serial number">SN</abbr> Sleep state**：所有 AC 电池的汇总睡眠状态：awake、going to sleep、asleep、waking，或当电池报告不同状态时为 mixed
- **Envoy <abbr title="Envoy serial number">SN</abbr> Available ACB battery energy**：当前 AC 电池能量含量，单位 Wh。此汇总实体位于 Envoy 设备上。

{% note %}
**ACB <abbr title="Envoy serial number">SN</abbr> Power** 值不会实时更新，可能滞后于 AC 电池实际的输入/输出功率流。如果您将此功率转换为能量，例如使用 Riemann sum integral 辅助元素，请注意结果可能无法准确反映电池实际输入或输出的能量。要更准确地查看存储的能量，请使用 **Envoy <abbr title="Envoy serial number">SN</abbr> Available ACB battery energy** 实体，它报告当前的 AC 电池能量含量。
{% endnote %}

<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_acb_battery.png" alt="acb battery">
  <figcaption>Envoy 汇总 AC 电池传感器实体。</figcaption>
</figure>

##### 单个 AC 电池传感器实体

对于每个 AC 电池，都会创建一个设备，嵌套在 ACB 汇总设备下。SN 是 AC 电池的序列号。

- **AC Battery <abbr title="AC-battery serial number">SN</abbr> State of charge**：电池充电状态，单位 %
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Power**：电池报告的功率，单位 W
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Charge status**：电池充电状态：charging、discharging、idle、unknown
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Sleep state**：电池睡眠状态：awake、going to sleep、asleep、waking
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Temperature**：最大电芯温度，单位为摄氏度或华氏度，取决于您的本地化设置。这是一个诊断实体。
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Last reported**：Envoy 最后一次从电池收到更新的时间。这是一个诊断实体。
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Sleep SOC target**：电池配置为进入睡眠的充电状态区间。这是一个诊断实体。

##### 单个 AC 电池二进制传感器实体

- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Communicating**：AC 电池的通信状态，Connected / Disconnected。这是一个诊断实体。
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Operating**：AC 电池的运行状态，On / Off。这是一个诊断实体。
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Producing**：AC 电池的发电状态，On / Off。

##### AC 电池睡眠和唤醒控制

ACB 汇总设备提供将所有 AC 电池置于睡眠或唤醒它们的控制。

- **ACB <abbr title="Envoy serial number">SN</abbr> Battery sleep SOC target**：将 AC 电池置于睡眠时应用的充电状态区间，以 5% 为步长。此选择保存在内存中，不会在重启后保留。
- **ACB <abbr title="Envoy serial number">SN</abbr> Sleep**：使用选定的睡眠 SOC 目标将所有 AC 电池置于睡眠。在 UI 中或在[动作](#action-buttonpress)中按下按钮，会将请求发送到 Envoy。
- **ACB <abbr title="Envoy serial number">SN</abbr> Wake**：唤醒所有 AC 电池。

{% note %}
Envoy 可能需要几分钟才能在 AC 电池状态中反映睡眠或唤醒请求。
{% endnote %}


<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_acb_battery_individual.png" alt="acb battery">
  <figcaption>Envoy 单个 AC 电池传感器实体。</figcaption>
</figure>

##### 使用睡眠和唤醒控制 AC 电池

Envoy 本地 API 不提供 AC 电池的储能模式或直接的充电/放电控制，Enphase 应用也不提供 AC 电池控制（Enlighten 网页界面仅提供非常有限的控制）。睡眠和唤醒控制可以用作影响充放电行为的变通方法：

- **充电或放电到目标水平，然后保持**：在 AC 电池处于唤醒状态时，将 **Battery sleep SOC target** 设置为所需的区间并按下 **Sleep**。电池会朝该充电状态充电或放电，然后进入睡眠，保持在该水平。如果目标低于当前充电状态，电池会以最大功率放电以达到目标，即使这会导致能量输出，这与自用电模式不同，后者只放电到匹配家庭负载的程度。
- **恢复正常（自用电）运行**：按下 **Wake**。电池恢复正常运行，只放电以覆盖家庭用电，最大化自用电。如果安装了太阳能系统且有能量输出，它们也会用多余的能量充电。
- **防止不必要的放电**：让 AC 电池保持睡眠状态，直到您希望它们放电，可以阻止它们在您不希望的时候放电。
##### 聚合的 IQ 和 AC 电池传感器实体

如果同时使用 IQ 电池和 AC 电池，则所有已安装的 IQ 电池和 AC 电池的聚合电池数据均可用。

- **Envoy <abbr title="Envoy serial number">SN</abbr> Aggregated Battery SOC**：所有电池的总体聚合充电状态（%）
- **Envoy <abbr title="Envoy serial number">SN</abbr> Aggregated Available battery energy**：总体聚合电池能量（Wh）
- **Envoy <abbr title="Envoy serial number">SN</abbr> Aggregated Battery capacity**：总体聚合最大电池能量（Wh）

下图显示了这 3 个聚合实体，以及 [AC 电池能量](#ac-battery-sensor-entities) 和 [IQ 电池聚合](#aggregated-iq-battery-sensor-entities) 值中的 3 个。

<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_aggr_acb_iq_battery.png" alt="aggregated acb iq battery">
  <figcaption>Envoy 聚合的 ACB 和 IQ 电池传感器实体。</figcaption>
</figure>

### Enpower 数据

对于已安装的 Enphase Enpower 离网启用开关，其数据可在 Enpower 设备的多个实体中获取。

#### Enpower 二进制传感器实体

- **Enpower <abbr title="Enpower serial number">SN</abbr> Communicating**：Enpower 开关的通信状态：已连接或已断开。这是一个诊断实体。
- **Enpower <abbr title="Enpower serial number">SN</abbr> Grid status**：电网状态。

#### Enpower 数字（number）实体

- **Enpower <abbr title="Enpower serial number">SN</abbr> Reserve battery level**：停电期间需要维持的备用电池电量（%）。在 UI 中或通过[动作](#action-numberset_value)更改该值，将更新 Envoy 中的设置。另请参阅限制部分 [无电池控制](#no-battery-controls)。

#### Enpower 选择（select）实体

- **Enpower <abbr title="Enpower serial number">SN</abbr> Storage mode**：当前配置的储能模式：`Full backup`、`Self consumption`、`Savings mode`。在 UI 中或通过[动作](#action-selectselect)更改选择，将更新 Envoy 中的设置。另请参阅限制部分 [无电池控制](#no-battery-controls)。

#### Enpower 传感器实体

- **Enpower <abbr title="Enpower serial number">SN</abbr> Temperature**：当前温度，单位为摄氏度或华氏度，取决于您的本地化设置。
- **Enpower <abbr title="Enpower serial number">SN</abbr> Last reported**：Envoy 从 enpower 设备收到最后一次更新的时间。

- **Enpower <abbr title="Enpower serial number">SN</abbr> Communication level 2.4 GHz**：无线 2.4 GHz 信道的通信强度，范围为 0 到 5。此诊断实体默认禁用。
- **Enpower <abbr title="Enpower serial number">SN</abbr> Communication level sub-GHz**：sub-GHz 信道的通信强度，范围为 0 到 5。此诊断实体默认禁用。

#### Enpower 开关实体

- **Enpower <abbr title="Enpower serial number">SN</abbr> Charge from grid**：允许或禁止在充电计划激活时从电网为 Encharge/IQ 电池充电。在 UI 中或通过[动作](#action-switchturn_onswitchturn_offswitchtoggle)更改该开关，将更新 Envoy 中的设置。如果没有激活的充电计划，更改该设置不会立即生效。另请参阅限制部分 [无电池控制](#no-battery-controls)。
- **Enpower <abbr title="Enpower serial number">SN</abbr> Grid enabled**：启用或禁用电网连接。请注意，Enpower 在接收这些命令与实际切换系统并网/离网之间内置了轻微延迟。

<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_enpower.png" alt="envoy enpower">
  <figcaption>Envoy Enpower 实体。</figcaption>
</figure>

{% note %}
如果未安装 Enpower，则 **Charge from grid**、**Reserve battery level** 和 **Storage mode** 将作为 [Envoy 设备实体](#aggregated-iq-battery-data)提供，而不是 Enpower 设备实体。
{% endnote %}

### Enpower 负载削减继电器

安装了 Enpower/IQ System Controller 后，可用于状态显示和控制 Enpower 四个负载削减继电器的实体即可用。在没有负载削减和离网功能的电池安装中（许多欧盟国家使用这种配置），这些传感器和开关不可用。

Enphase Enpower 有 4 个负载削减继电器（无电压触点，通常称为干触点），可用于控制家中的非必要负载。它们有两种主要运行模式：

- **Standard（标准）**：当模式实体设置为 standard 时，您可以为每种运行模式（并网、离网和发电机供电）简单地将继电器状态设置为供电或不供电。

- **Battery level（电池电量）**：当继电器模式设置为 battery level 时，继电器将根据 Encharge IQ 电池的剩余电量开启和关闭。有两个数字实体可用于控制继电器的切断和恢复电平。当电池电量低于切断电平时，继电器将关闭，切断所连接负载的电源。当电池电量高于恢复电平时，继电器将重新开启并恢复所连接负载的供电。

实体和设备的名称源自 Enpower 设备中配置的 load_name。

#### 干触点数字（number）实体

- **<abbr title="dry_contacts.load_name">LOAD_NAME</abbr> cutoff battery level**：在 `Battery level` 模式下，继电器关闭的电池电量下限。
- **<abbr title="dry_contacts.load_name">LOAD_NAME</abbr> restore battery level**：在 `Battery level` 模式下，继电器重新开启的电池电量上限。

#### 干触点选择（select）实体

- **<abbr title="dry_contacts.load_name">LOAD_NAME</abbr> mode**：干触点运行模式：`standard` 或 `battery`
- **<abbr title="dry_contacts.load_name">LOAD_NAME</abbr> Grid action**：干触点并网动作：`Powered`、`Not powered`、`Follow schedule`、`None`
- **<abbr title="dry_contacts.load_name">LOAD_NAME</abbr> Micro-grid action**：干触点微电网动作：`Powered`、`Not powered`、`Follow schedule`、`None`
- **<abbr title="dry_contacts.load_name">LOAD_NAME</abbr> Generator action**：干触点发电机供电动作：`Powered`、`Not powered`、`Follow schedule`、`None`

<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_dry_contact.png" alt="envoy dry-contact">
  <figcaption>Envoy Enpower 干触点实体。</figcaption>
</figure>

### 备用发电机

如果备用发电机连接到 Enphase IQ System Controller（Enpower），该集成会将其添加为一个单独的设备，命名为 **Generator** 加上 Envoy 序列号。当 Envoy 报告发电机的制造商和型号时，该设备会显示这些信息。有关支持的发电机的详细信息，请参阅 [Enphase 发电机集成技术简报](#generator-integration-with-enphase-system)。

可用的实体取决于发电机的品牌和型号，以及您的 Envoy 报告的发电机状态、配置和模式数据。

{% note %}
发电机支持是该集成的新功能。某些传感器可能会报告下面未列出的值。
{% endnote %}

#### 发电机传感器实体

- **Generator <abbr title="Envoy serial number">SN</abbr> Admin state**：发电机的管理状态，例如 `open`、`auto`、`standby` 或 `on`。
- **Generator <abbr title="Envoy serial number">SN</abbr> Operating state**：发电机的运行状态，例如 `open`、`auto`、`standby` 或 `on`。
- **Generator <abbr title="Envoy serial number">SN</abbr> Start battery level**：发电机启动时的电池电量。这是一个诊断实体。
- **Generator <abbr title="Envoy serial number">SN</abbr> Stop battery level**：发电机停止时的电池电量。这是一个诊断实体。
- **Generator <abbr title="Envoy serial number">SN</abbr> Nameplate rating**：发电机的额定功率（kW）。这是一个诊断实体。
- **Generator <abbr title="Envoy serial number">SN</abbr> Maximum continuous current**：发电机的最大持续电流（A）。这是一个诊断实体。
- **Generator <abbr title="Envoy serial number">SN</abbr> Start method**：发电机的启动方式，`manual` 或 `auto`。这是一个诊断实体。
- **Generator <abbr title="Envoy serial number">SN</abbr> Generator type**：发电机类型，通常为 `Standby`。这是一个诊断实体。
- **Generator <abbr title="Envoy serial number">SN</abbr> Warm-up time**：发电机预热时长（分钟）。这是一个诊断实体。
- **Generator <abbr title="Envoy serial number">SN</abbr> Cool-down time**：发电机冷却时长（分钟）。这是一个诊断实体。
- **Generator <abbr title="Envoy serial number">SN</abbr> Requested mode**：为发电机请求的模式，例如 `open`、`auto`、`standby` 或 `on`。

#### 发电机二进制传感器实体

- **Generator <abbr title="Envoy serial number">SN</abbr> Present**：当系统中存在发电机时显示 **Connected**。这是一个诊断实体。
- **Generator <abbr title="Envoy serial number">SN</abbr> Schedule enabled**：当发电机启用了测试计划时开启。

### IQ Meter Collar 数据

IQ Meter Collar 集成了净用电 CT。CT 数据在[净用电数据](#current-transformers)和[电网传感器](#grid-sensor-entities)中报告。此外，Collar 的状态也可在实体中获取。

#### Collar 状态实体

- **Collar <abbr title="Collar serial number">SN</abbr> Admin state**：Collar 管理状态，并网 / 离网。
- **Collar <abbr title="Collar serial number">SN</abbr> Grid state**：电网连接状态，并网 / 离网 / 正在与电网同步 / 手动覆盖激活。
- **Collar <abbr title="Collar serial number">SN</abbr> MID State**：Enphase 微电网互联设备（Microgrid Interconnection Device）的状态，打开 / 关闭。
- **Collar <abbr title="Collar serial number">SN</abbr> Temperature**：当前温度，单位为摄氏度或华氏度，取决于您的本地化设置。
- **Collar <abbr title="Collar serial number">SN</abbr> Last reported**：Envoy 从 collar 设备收到最后一次更新的时间。
- **Collar <abbr title="Collar serial number">SN</abbr> Communicating**：Collar 的通信状态，已连接 / 已断开。这是一个诊断实体。

{% note %}
实际使用中发现，“Grid state” 似乎并不能反映实际的电网状态变化。离网/并网状态似乎更多地体现在 Admin state 的并网 / 离网值中。使用这些实体时请注意。随着时间的推移，这些 Collar 实体可能会提供更准确的信息。
{% endnote %}

### C6 汇流箱控制器数据

Enphase C6 汇流箱控制器（C6CC）向 Envoy 提供一些状态信息，这些信息可在实体中获取。

#### C6CC 状态实体

- **C6CC <abbr title="C6CC serial number">SN</abbr> Last reported**：Envoy 从汇流箱设备收到最后一次更新的时间。
- **C6CC <abbr title="C6CC serial number">SN</abbr> Communicating**：C6 汇流箱的通信状态，已连接 / 已断开。这是一个诊断实体。

<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_collar_and_ccc_data.png" alt="envoy collar and c6cc">
  <figcaption>Envoy IQ Metered Collar 和 C6 汇流箱控制器实体。</figcaption>
</figure>

## 无光伏模式

最初，enphase_envoy 集成和 Envoy 设备配置是以光伏为核心的。它始于光伏逆变器和作为控制网关设备的 Envoy。随着电池安装的出现，情况发生了变化。在很多情况下，同一品牌的电池被添加到现有的 Enphase 光伏阵列中。在其他情况下，Enphase 电池被添加到现有其他品牌的光伏安装中。后一种情况附带的 Envoy 设备不控制光伏侧，而只控制电池。

没有逆变器的 Envoy 在请求光伏发电数据时会出现问题。这些请求会在 Envoy 中挂起，导致超时和重试。这会显著延迟集成的启动，甚至可能导致启动时断时续地失败。即使成功启动，数据收集也会出现延迟。而这一切发生时，根本没有可用的数据。

在这种情况下，可以将集成[配置为以 NO SOLAR 模式运行](#envoy-has-no-solar-inverters)。它将不会尝试收集光伏发电数据，从而缓解这些问题。所有其他数据（如电池或电流互感器的数据）在可用时仍会被收集。

旧的 Envoy 非计量发电数据仍会被收集并用于发电量数值。目前尚不清楚这些数值代表什么。

## 数据轮询间隔

所有数据都在一个协调的收集周期内收集，并来源于 Envoy 上有限的一组端点。例如，来源于同一端点的三个不同值不会通过三个单独的请求获取，而是在单个请求中提供。这种方法最大限度地减少了对 Envoy 的请求数量。使用的是 Envoy 的本地 REST API。Enphase 云仅在配置 Envoy 时以及一年有效的令牌即将过期时使用。在到期日期前 30 天，会从 Enphase 网站请求一个新令牌。

默认情况下，集成每 60 秒收集一次所有实体的数据。要自定义收集间隔，请参阅[定义自定义轮询间隔](/home-assistant/common-tasks/general/#defining-a-custom-polling-interval)。使用 `+ choose entity` 按钮从 envoy 设备中指定一个实体作为动作的目标。更新一个实体将更新 Envoy 及相关设备（如逆变器）的所有实体；无需指定多个或所有实体，也无需添加（所有）逆变器实体。使用多个 Envoy 时，为每个 envoy 添加一个实体作为目标，或根据需要创建以单个实体为目标的单独自定义轮询间隔。

未安装<abbr title="current transformers">CT</abbr> 的 Envoy 安装，每 5 分钟收集一次各个光伏逆变器的数据。这种收集不会在 5 分钟周期内同时针对每个逆变器进行。缩短收集间隔最多只能更快地显示各个逆变器的更新，但不会产生更细粒度的数据。

安装了<abbr title="current transformers">CT</abbr> 后，数据粒度会增加，缩短收集间隔可以提供更多细节。然而，Envoy 的资源并非无限，缩短收集间隔可能导致连接断开、Envoy 冻结或重启。需要针对每种具体情况逐步调整。

## 固件更新
固件版本在配置条目加载时从 Envoy 读取。固件版本随后用于确定功能特性和所需授权方式的过程。固件版本作为配置条目的 `sw_version` 属性提供，并显示在 Envoy 的设备视图中。

每 4 小时，Envoy 中的实际固件版本会与已知版本进行比较。如果实际版本不同，配置条目将被重新加载以执行所需的配置更改。如果已知固件更新的时间，可以对 Envoy 配置条目进行手动重新加载以达到相同效果。

固件版本不是作为实体（entity）提供，而是作为 Envoy 的属性提供。要在自动化、脚本或模板中使用固件版本，请使用以下示例及任意 Envoy 实体。

```yaml
{{device_attr(device_id('sensor.envoy_SN_current_power_production'),'sw_version')}}
```

### 固件更新提醒

要在固件更新时收到通知，请使用社区蓝图交换中的这个 [Enphase Envoy 固件更新通知](https://community.home-assistant.io/t/enphase-envoy-firmware-update-notification/983651) 自动化[蓝图](/home-assistant/docs/blueprint/)。

使用 **import blueprint to** 按钮导入蓝图。这会将蓝图安装为 `/config/blueprints/automation/catsmanac/Track_envoy_firmware.yaml`。使用蓝图交换中展示的[自动化示例](https://community.home-assistant.io/t/enphase-envoy-firmware-update-notification/983651#p-3741023-example-10)来实现一个在固件更改时创建通知的自动化。

## 能源仪表盘

此集成提供了多个适用于能源仪表盘的实体。

### 太阳能板

对于 **Solar production**（太阳能产量），请使用 **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime energy production** 实体。总体而言，这已被证明比 Envoy 报告的每日值更稳定。（参见已知限制 [Late reset](#late-reset)、[Energy Incorrect](#energy-incorrect)）。

### 电网

是否有可用于电网的数据取决于是否安装了 <abbr title="current transformers">CT</abbr>（电流互感器）。另请参阅限制部分，[Grid Import/Export values incorrect](#grid-importexport-values-incorrect) 和 [Balancing grid meter](#balancing-grid-meter)。

#### 带有净用电 CT 的电网

安装了[净用电 CT](#grid-sensor-entities) 后，电网用电量和回馈电网的数据均可用。（另请参阅[限制](#grid-importexport-values-incorrect)）

- 对于 **Grid consumption**（电网用电），请使用 **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime net energy consumption** 实体。
- 对于 **Return to grid**（回馈电网），请使用 **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime net energy production** 实体。

#### 带有平衡用电实体的电网

安装了[总用电 CT](#grid-balanced-importexport-sensor-entities) 后，平衡的电网输入-输出能量值可用。此值不适合直接用于能源仪表盘。需要一些模板处理才能将该值拆分为输入值和输出值。

要将平衡能量值 **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime balanced net energy consumption** 拆分为输入-输出值，社区蓝图交换中提供了一个名为 [`Filter positive or negative value changes in a sensor entity`](https://community.home-assistant.io/t/943919) 的传感器[蓝图模板](/home-assistant/integrations/template/#using-blueprints)。

使用 **import blueprint to** 按钮导入蓝图。这会将蓝图安装为 `/config/blueprints/template/catsmanac/Filter_positive_or_negative_value_changes_in_sensor_entity.yaml`。使用蓝图交换主题中的说明和模板来实现这种拆分。

或者，可以通过使用 [filter range](/home-assistant/integrations/filter/#range) 辅助元素将 **Envoy <abbr title="Envoy serial number">SN</abbr> balanced net power consumption** 拆分为输入功率和输出功率，从而创建 2 个拆分的能量传感器。然后，这些传感器作为两个 Riemann sum integral 辅助元素的来源，用于从功率值计算能量。

### 家庭电池储能

是否有可用于电网的数据取决于是否安装了储能 <abbr title="current transformers">CT</abbr>（电流互感器）。

#### 带有储能 CT 的家庭电池储能

安装了[储能 CT](#aggregated-iq-battery-sensor-entities) 后，电池输出和输入能量的数据均可用。

- 对于 **Energy going into the battery**（充入电池的能量），请使用 **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime battery energy charged** 实体。
- 对于 **Energy coming out of the battery**（电池输出的能量），请使用 **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime battery energy discharged** 实体。

#### 没有储能 CT 的家庭电池储能

未安装[储能 CT](#aggregated-iq-battery-sensor-entities) 时，只有各个电池当前的输入/输出功率，或当前聚合的电池能量可用。这些值不适合直接用于能源仪表盘。需要一些模板处理才能将该值拆分为输入值和输出值。

##### 使用电池功率的家庭电池储能数据

电池功率是单个电池当前输入或输出的功率流。使用所有电池功率值的总和，需要将结果拆分为 2 个实体，分别表示总输入功率和总输出功率。

这可以使用 [filter range](/home-assistant/integrations/filter/#range) 辅助元素来完成。接下来，需要使用两个 Riemann sum integral 辅助元素将每个实体积分成能量。所得数据可用于 Energy going into the battery（充入电池的能量）和 Energy coming out of the battery（电池输出的能量）。

如有需要，也可以对单个电池以类似方式执行此操作。

##### 基于可用电池能量的家庭电池储能数据

可用电池能量的变化是能量输入或输出电池的结果。将这些能量变化拆分为 2 个实体，一个跟踪正向变化，一个跟踪负向变化，所得数据可用于 Energy going into the battery（充入电池的能量）和 Energy coming out of the battery（电池输出的能量）。此方法不考虑转换损耗，因为能量含量的变化与实际进出电池的能量流并不完全一致。

要将可用电池能量的变化拆分为充放电值，社区蓝图交换中提供了一个名为 [`Filter positive or negative value changes in a sensor entity`](https://community.home-assistant.io/t/filter-positive-or-negative-value-changes-in-a-sensor-entity/943919/1) 的传感器[蓝图模板](/home-assistant/integrations/template/#using-blueprints)。

使用 **import blueprint to** 按钮导入蓝图。这会将蓝图安装为 `/config/blueprints/template/catsmanac/Filter_positive_or_negative_value_changes_in_sensor_entity.yaml`。使用蓝图交换主题中的说明和模板，以 **Envoy <abbr title="Envoy serial number">SN</abbr> available battery energy** 实体作为源实体来实现这种拆分。将正向变化添加到 battery_charge 实体，将负向变化添加到 battery_discharge 实体。

### 单个设备

虽然不能替代单个能量或功率测量设备，但安装了多相 CT 后，[各相的能量消耗](#ct-aggregate-and-phase-data)可用。如有需要，这些可用于单个设备。

## 动作

可用的动作有：`switch.turn_on`、`switch.turn_off`、`switch.toggle`、[`number.set_value`](#action-numberset_value)、[`select.select_option`](#action-selectselect_option) 和 [`button.press`](#action-buttonpress)。

### 动作 `switch.turn_on`/`switch.turn_off`/`switch.toggle`

这些动作用于打开、关闭或切换

- Enpower 设备开关 `grid_enabled`、`charge_from_grid`
- [Enpower 负载削减继电器](#enpower-load-shedding-relays)开关。

| 数据属性 | 可选 | 描述 |
| - | - | - |
| `entity_id` | 否 | 实体名称。例如 `switch.enpower_12345678901001_grid_enabled`。 |

示例：

```yaml
action: switch.toggle
target:
  entity_id:
    - switch.enpower_12345678901001_grid_enabled
data: {}

action: switch.turn_on
data: {}
target:
  entity_id:
    - switch.no2
    - switch.nc2
```

### 动作 `number.set_value`

此动作更改 Enpower `Reserve battery level`（备用电池电量）的设置。

| 数据属性 | 可选 | 描述 |
| - | - | - |
| `entity_id` | 否 | 实体名称。例如 `number.enpower_12345678901001_reserve_battery_level`。 |
| `value` | 否 | 要设置的 Enpower 备用电池电量的目标值，介于 0 和 100 之间。 |

示例：

```yaml
action: number.set_value
target:
  entity_id: number.enpower_12345678901001_reserve_battery_level
data:
  value: "25"
```

### 动作 `select.select`

此动作更改：

- 继电器的 relay_mode、grid_action、micro_grid_action 或 generator_action
- 电池储能模式

| 数据属性 | 可选 | 描述 |
| - | - | - |
| `entity_id` | 否 | 实体名称。例如 `select.nc2_generator_action`。 |
| `option` | 否 | 对于继电器模式：`powered`、`not_powered`、`schedule`、`none`。<br>对于储能模式：`backup`、`self_consumption`、`savings` |

示例：

```yaml
action: select.select_option
target:
  entity_id:
    - select.nc2_generator_action
data:
  option: not_powered

action: select.select_option
target:
  entity_id:
    - select.enpower_12345678901001_storage_mode
data:
  option: backup
```

{% note %}
从技术上讲，`select.first`、`select.last`、`select.previous`、`select.next` 也可用，但由于要选择的值没有逻辑顺序，不提倡使用它们。
{% endnote %}

### 动作 `button.press`

此动作按下 ACB 的[睡眠或唤醒控制](#ac-battery-sleep-and-wake-controls)，使所有 AC 电池进入睡眠（使用选定的睡眠 SOC 目标）或唤醒它们。

| 数据属性 | 可选 | 描述 |
| - | - | - |
| `entity_id` | 否 | 实体名称。例如 `button.acb_1234_sleep`。 |

示例：

```yaml
action: button.press
target:
  entity_id:
    - button.acb_1234_sleep
data: {}
```

## Envoy 更换

当需要更换物理 Envoy 时，需要进行一些准备工作以确保数据从旧设备延续。此说明假设新 Envoy 在现有安装中替换旧设备，并以相同方式连接。新 Envoy 将具有不同的序列号，并且可能具有不同的 IP 地址。

### 背景

在 Home Assistant 配置中，Envoy 实体通过其唯一标识进行识别。Envoy 序列号是此 unique_id 的一部分。对于微型逆变器、Enpower 和/或 Encharge 设备，unique_id 包含这些设备的序列号而不是 Envoy 序列号。

存储在状态、短期和长期统计中的实际数据通过实体标识符进行识别。此 entity_id 也注册在实体配置中。通过 entity_id，数据存储中的数据与实体相关联。与 unique_id 类似，此 entity_id 包含 Envoy、微型逆变器、Enpower 和/或 Encharge 设备的序列号。

添加新 Envoy 时，会创建新实体，每个实体的 unique_id 和 entity_id 中都包含新 Envoy 的序列号。对于 Envoy 数据，这会导致状态和短期及长期统计从该时间点开始。旧 Envoy 的数据无法在新 Envoy 中看到。对于微型逆变器和 Enpower/Encharge 设备数据，序列号保持不变，数据将从旧数据继续。

要将旧 Envoy 的数据“链接”到新 Envoy，新 Envoy 的实体应连接到现有数据。为此，我们需要确保在使用包含新 Envoy 序列号的新 entity_id 时能够找到现有数据。这可以通过更新旧 Envoy 实体的 entity_id，并将其旧序列号替换为新 Envoy 序列号来实现。有关如何更改 entity_id，请参阅[自定义实体](/home-assistant/docs/configuration/customizing-entities/)。这应该在 Home Assistant 中配置新 Envoy **之前**完成。

### 更换流程

不要立即将新 Envoy 添加到 Home Assistant，即使它显示为已发现。首先，完成以下步骤。

1. 查找旧 Envoy 的所有实体。
   1. 前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %}。
   2. 使用过滤器筛选 Enphase_envoy 集成。同时包括已禁用的实体。
2. 对于每个实体，检查实体 ID 字段（[自定义实体](/home-assistant/docs/configuration/customizing-entities/)），并将旧 Envoy 序列号替换为新 Envoy 序列号。
3. 更新所有使用原始 entity_id 的动作、卡片、脚本、自动化、仪表盘和其他工具，使其使用新的 entity_id。
4. 完成后，从 Home Assistant 中移除旧 Envoy。
5. 现在才将新 Envoy 添加到 Home Assistant。旧 Envoy 的数据现在应该可以在新 Envoy 中看到。

### 更换后的注意事项

即使数据从旧 Envoy 延续，实体在时间和/或数值上仍会出现不连续。Envoy 和/或连接设备的生命周期值很可能会从零重新开始，除非（如果可能的话）它们在旧的和新的物理 Envoy 之间进行了转移。这种不连续将在趋势中可见，并可能影响任何自动化、计算等。

与能源仪表盘一起使用时，可能会导致新数据开始处出现峰值。尽管能源仪表盘可能能够很好地处理任何归零重置。如果出现峰值，请在 {% my tools_statistics title="**Settings** > **Tools** > **Statistics**"%} 中更正新数据的第一个统计条目，并将该值设置为零。（参见[统计选项卡](/home-assistant/docs/tools/dev-tools/#statistics-tab)）

## 已知问题和限制

### 已报告的问题

有关 GitHub 上已报告的问题，请参阅 [Enphase Envoy 集成的问题列表](https://github.com/home-assistant/core/issues?q=label%3A%22integration%3A+enphase_envoy%22)。

有关 Home Assistant 社区中的主题，请使用这个[包含 Enphase 文本的主题过滤器](https://community.home-assistant.io/search?q=enphase%20order%3Alatest)。

### 固件变更

[Envoy 固件](https://enphase.com/installers/resources/documentation/communication?&f[0]=document%3A217)版本伴随着行为、功能和潜在问题的变化。固件由 Enphase 推送到 Envoy，而“并不总是提前详细沟通”。这可能导致 Envoy 行为的突然变化，并且总是伴随着 Envoy 更新期间的中断。

### 无电池控制
自 Envoy 固件 8.2.4225 起，Envoy 不再支持通过 Home Assistant 所使用的本地 REST API 执行以下操作：

- 设置电池模式
- 启用/禁用从电网充电
- 更改备用电池电量

在找到解决方案之前，您必须使用 Enphase App 来控制这些功能。

### 延迟重置

并非所有固件版本都会在午夜重置 `Energy production today` 或 `Energy consumption today`、`Energy production last seven days` 和 `Energy consumption last seven days`。有报告称存在 1 小时的延迟。在这种情况下，最好使用带有“Lifetime”实体的公用事业电表（utility meter）来进行每日统计。这似乎与夏令时切换有关，并在近期的固件版本中出现。一些较旧的固件版本会延迟最多 15 分钟才重置，即使在非夏令时期间也是如此。

### 能量数据不正确

当使用带 <abbr title="current transformers">CT</abbr> 的 Envoy Metered 时

- 并非所有固件版本都能正确报告 `Energy production today` 和/或 `Energy consumption today`。有报告称出现零数据、数值变小、异常尖峰或与累计值相同的情况。请使用带有 `Lifetime energy production` 或 `Lifetime energy consumption` 实体的公用事业电表来进行每日统计。
- 并非所有固件版本都能正确报告 `Energy production last seven days` 和/或 `Energy consumption last seven days`。有报告称出现零数据、异常值或与累计值相同的情况。
- 有报告称 `Energy production today` 和 `Energy consumption today` 不会重置为零，而是重置为一个似乎随时间逐渐增加的非零值，不过也有报告出现其他数值。此问题也被报告为在一夜之间突然出现。对于每日统计，建议使用带有 `Lifetime energy production` 或 `Lifetime energy consumption` 实体的公用事业电表。

{% details "History examples for Today's energy production value not resetting to zero" %}

<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_production_non_zero_reset.png" alt="envoy today non zero reset">
  <figcaption>Envoy Today's energy production 值每天重置为一个不断增大的非零值。</figcaption>
</figure>

<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_production_non_zero_reset_step_change.png" alt="envoy today step change">
  <figcaption>Envoy Today's energy production 值突然开始出现非零重置。</figcaption>
</figure>
{% enddetails %}

这些问题可能导致如下日志条目：

```txt
Entity sensor.envoy_123456789012_energy_consumption_today from integration enphase_envoy has state class total_increasing, but its state is not strictly increasing. Triggered by state 12.345 (12.543) with last_updated set to 2025-09-05T18:00:23.432536+00:00. Please create a bug report at ...
```

如果这些条目频繁出现并造成困扰，请禁用该实体。其数据充其量是可疑的。

当使用固件为 8.3.5422 或更新版本的 Envoy non-metered 时，`Energy production today` 和 `Energy production last seven days` 均为零。

### 累计值重置

据报告，未安装 CT 且运行较旧固件版本的 Envoy Metered 在达到 1.2 MWh 时会将 **Lifetime energy production** 重置为 0。对于能量仪表盘的使用而言，重置不是问题。在近期的 8.x.x 固件版本中，重置问题已解决，但会导致一次性跳变到完整的累计值。这会影响能量仪表盘，可以通过在 **Settings** > **Tools** 的[统计信息标签页](/home-assistant/docs/tools/dev-tools/#statistics-tab)中将该时刻的统计值设置为 0 来解决。

{% details "History example for Envoy Lifetime energy production value reset" %}

<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_production_reset.png" alt="envoy dry-contact">
  <figcaption>Envoy Lifetime energy production 值重置。</figcaption>
</figure>

{% enddetails %}

### Lifetime energy production 减少 1.2 MWh

据报告，自固件 8.2.4264 起，Envoy 会在不固定的时间将 **Lifetime energy production** 值减少 1.2 MWh。目前的假设是，当某个逆变器超过其 32 位内部累计焦耳计数器（即 1.19 MWh）并重置为零时，会发生这种跳变。这导致所有逆变器的聚合值减少 1.2 MWh。

{% details "History example for Envoy Lifetime energy production value decrease" %}

下面的示例显示了随着时间推移，多个逆变器达到 1.2 MWh 累计值时的减少情况。这通常会在运行若干年后出现，然后根据各个太阳能电池板产量的差异在几个月内陆续发生。
<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_production_decrease.png" alt="envoy lifetime energy production decrease">
  <figcaption>Envoy Lifetime energy production 值减少。</figcaption>
</figure>

{% enddetails %}

要纠正此问题，社区蓝图交换区中提供了一个名为 [`Correct Envoy lifetime production energy`](https://community.home-assistant.io/t/942918) 的传感器[蓝图模板](/home-assistant/integrations/template/#using-blueprints)。

使用 **import blueprint to** 按钮导入蓝图。这会将蓝图安装为 `/config/blueprints/template/marcelhoogantink/correct_envoy_lifetime_production_energy.yaml`。使用蓝图交换区中显示的模板来实现一个带有修正后累计值的实体。

### 缺少逆变器数据

如果您没有看到所有已安装的[逆变器](#sensor-entities)，并且您安装了超过 49 个逆变器，并且您正在运行 HA 2025.7、2025.7.1 或 2025.7.2，请将 HA 升级到 2025.7.3 或更新版本。由于 Envoy 固件的限制，只有 49 个逆变器的详细信息可用。在上述版本中，更多的逆变器被丢弃。2025.7.3 版本通过仅使用逆变器基础数据解决了此问题，该数据没有此限制。

### 缺少逆变器详细信息

如果您没有看到[逆变器](#sensor-entities)的详细数据，请确认您是否安装了超过 49 个逆变器。由于 Envoy 固件的限制，逆变器设备详细数据仅在配置了 49 个或更少逆变器时可用。当配置了超过 49 个逆变器时，每个逆变器仅有 3 个电力生产实体可用。

### 电压求和

多相设置中的 Envoy Metered 会将 CT 测量的各相电压求和作为聚合数据。这对分相（split-phase）可能有效，但对于三相系统，请使用各相的单独数值而非求和值。

### 电网进口/出口值不正确

带有净消耗 CT 的 Envoy Metered 会测量配电盘与电网之间的电流和能量交换。有报告称其与其他电网电表和/或 Enphase 网站的数据不匹配。目前尚不清楚这是与近期固件版本有关还是早已存在。使用这些值时，最好验证它们在您的具体情况下是否正确。

### 平衡电网电表

在带有电池的多相安装中，在具有相位平衡电网电表的国家，电池会将其在某相上缺少的电量从另一相输出到电网。另一相则从电网获取缺失的电量，仿佛将电网用作各相之间的“传输”通道。由于电网电表会平衡两相上的进口和出口电量，净结果为零。然而，Envoy 多相净消耗 CT 会分别报告两相上的电量，导致一相出口过高而另一相进口过高。可以考虑使用 `lifetime balanced net energy consumption`（即电网进口和出口之和）来消除此影响。这需要一些模板处理来将这些值拆分为进口和出口值。或者，使用 `current net power consumption` 或 `balanced net power consumption` 配合黎曼积分求和辅助元素。

### 晚上 11 点前后的数据中断

在晚上 11 点过后不久，对 Envoy 的数据请求可能会失败。据报告，这发生在各种固件版本和不同时间。据报告，Envoy 此时正在回收内部进程或执行清理任务。在此活动进行期间，数据请求可能会失败。此问题通常表现为日志条目和历史数据中的空隙。这些空隙可能会持续到有新值传入为止。对于某些实体，这可能要到下一次日出、太阳能发电恢复时才会发生。

{% details "History example for Envoy Lifetime energy production with gaps at 11 PM" %}

下面的示例显示了在部分（但非全部）天数中从晚上 11 点开始的数据空隙。
<figure>
  <img src="/home-assistant/images/integrations/enphase_envoy/enphase_envoy_11pm_outages.png" alt="envoy lifetime energy production 11 PM outages">
  <figcaption>Envoy Lifetime energy production 在晚上 11 点的数据空隙。</figcaption>
</figure>

{% enddetails %}

## 故障排除

### Enphase 身份验证问题

如果您在（重新）配置 Envoy 时遇到身份验证错误，请确认您的 Enphase 账户是否启用了多因素身份验证（MFA）。使用 MFA 时，自动获取令牌将失败，您需要按照[凭据和/或令牌配置](#credentials-andor-token-configuration)中所述使用手动令牌输入。使用手动令牌输入模式时无需禁用 MFA。以下任何错误都表明您的 Enphase 云账户已启用 MFA。

- 在 HA 版本 2026.1.2 之前：KeyError: 'is_consumer'
- 自 Home Assistant 版本 2026.1.2 起
  - KeyError: 'session_id'
  - EnvoyAuthenticationError: No session id in Enphase login reply, disable multi-factor authentication
    - 尽管错误信息提到要禁用多因素身份验证，但在当前 HA 版本中，解决方法是切换到手动令牌输入。

这些错误也可能在令牌刷新时（即初始获取令牌 11 个月后）出现在日志中。

### 周期性网络连接问题

如果您遇到周期性连接问题，请确保 Envoy 仅连接到一个接口（以太网或 Wi-Fi，二选一）。Envoy 不应同时连接到本地局域网（以太网）和本地 Wi-Fi。两个连接同时激活可能导致自动发现在接口之间交替，从而造成大约每 30 分钟一次的连接中断。

### CT Active flag count 非零

**CT active flag count** 值显示被置位的 CT 状态标志的数量。在正常状态下，**CT active flag count** 的值为零。如果该值非零，请查看 Envoy 的[诊断](#diagnostics)报告，并在 `raw_data` - `/ivp/meters` - `statusFlags` 中查找被置位的标志，即（`production-imbalance` | `negative-production` | `power-on-unused-phase` | `negative-total-consumption`）中的一个或多个。这些名称具有一定描述性，可能表明安装存在问题。

### 状态未严格递增的日志条目

日志中会显示类似下面的条目，涉及 energy consumption today 或 energy production today。有关此问题的描述，请参见[能量数据不正确](#energy-incorrect)主题。

```txt
Entity sensor.envoy_123456789012_energy_consumption_today from integration enphase_envoy has state class total_increasing, but its state is not strictly increasing. Triggered by state 12.345 (12.543) with last_updated set to 2025-09-05T18:00:23.432536+00:00. Please create a bug report at ...
```

### 调试日志和诊断

此集成提供调试日志和 {% term diagnostics %} 报告，如 [Home Assistant 故障排除页面](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)所述。

#### 调试日志

在使用集成过程中遇到问题时，请为 <abbr title="IQ Gateway">Envoy</abbr> 启用调试日志，然后重启集成。这会将数据收集的详细信息添加到 Home Assistant 日志文件中。请保持调试日志启用足够长的时间以捕获问题的发生。如果问题是间歇性的，这可能需要一段时间，并且可能会使日志文件增长很多。

如果您期望某些功能显示但它们没有显示，请确保在启用调试日志的情况下重新加载集成。
加载此集成时，它会扫描 <abbr title="IQ Gateway">Envoy</abbr> 以查找可用功能并根据需要进行配置。在此次初始扫描之后，仅收集已找到功能的数据。在启用调试的情况下执行重新加载会使调试日志包含初始的完整扫描，以帮助分析任何缺失的功能。某些功能默认是禁用的，如果您希望它们显示，需要手动启用。在开始调试会话之前请先确认这一点。

问题发生后，再次停止调试日志记录（*调试日志文件将自动开始下载*）。报告问题时，请附上调试日志文件以及 [{% term diagnostics %}](#diagnostics) 文件。

调试日志将显示与 Envoy / IQ Gateway 的所有通信。以下面示例开头的行是集成的日志条目：

```txt
2024-03-07 11:20:11.897 DEBUG (MainThread) [homeassistant.components.enphase_envoy
2024-03-07 11:20:11.898 DEBUG (MainThread) [pyenphase
```

下面是日志文件中一个典型的数据请求/回复序列。这些行将包含从 <abbr title="IQ Gateway">Envoy</abbr> 接收到的数据详情。

```txt
... [pyenphase.envoy] Requesting https://192.168.1.2/ivp/meters with timeout ...
... [pyenphase.envoy] Request reply from https://192.168.1.2/ivp/meters status 200:...
```

收集周期的结束标记为：

```txt
... [homeassistant.components.enphase_envoy.coordinator] Finished fetching Envoy 123456 data in 1.234 seconds (success: True)
```

#### 诊断

{% term diagnostics %} 数据文件是一个 JSON 文件，包含一个 `data` 部分，其中有此集成的详细信息。该文件可以用任何文本编辑器查看。数据部分最多有 6 个主要子部分，反映集成的设置方式和数据的使用方式。报告问题时请附上该文件。

下面是这 6 个子部分，每个均已折叠。

```JSON
  "data": {
    "config_entry": { ...
    },
    "envoy_properties": { ...
    },
    "raw_data": { ...
    },
    "envoy_model_data": { ...
    },
    "envoy_entities_by_device": [ ...
    ],
    "fixtures" : { ...
    }
  }
}    
```

##### 配置条目

显示添加集成时创建的集成配置。

##### Envoy 属性

显示初始数据扫描的结论以及识别出的功能，包括在 Envoy 中检测到的固件版本。

##### 原始数据

显示创建诊断报告时最后一次数据扫描期间从 Envoy 收集的数据。如果对仪表盘中显示的数据有疑问，请查看此部分以找到 Envoy 发送的原始数据。集成不会修改这些数据，只是将数据提供给实体。

##### Envoy 模型数据

显示从 raw_data 中提取到 Home Assistant 集成所使用的 Envoy 类数据中的 Envoy 数据。这是完整原始数据集的一个子集。

##### 按设备分组的 Envoy 实体

显示集成根据初始扫描结果创建的所有实体，按设备分组。包含基于最后一个数据收集周期的实体状态。此处的状态值来自 Envoy 模型数据，是仪表盘中可见的值。

##### 测试夹具

用于构建测试夹具的数据。仅当在集成[选项](#options)中启用了 Collect test fixture data 选项时，此部分才可用。

___

## 参考
### Enphase API 参考

[EB-00060-2.0-EN，2025 年 6 月](https://enphase.com/download/accessing-iq-gateway-local-apis-or-local-ui-token-based-authentication)

### IQ Combiner 参考

[TEB-00269-2.0-EN，2025 年 3 月](https://enphase.com/it-it/media/26097)

### 发电机与 Enphase 系统集成

[TEB-00003-4.0，2023 年 5 月](https://enphase.com/download/generator-integration-enphase-energy-system-tech-brief)

### Enphase 令牌门户

请从 [Enphase 令牌门户](https://entrez.enphaseenergy.com) 获取令牌
___
