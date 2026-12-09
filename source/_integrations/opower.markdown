---
description: 有关如何在 Home Assistant 中集成 Opower 的说明。
ha_release: 2023.8
ha_domain: opower
---

**Opower** {% term integration %} 集成允许您从使用 [Opower](https://www.oracle.com/utilities/opower-energy-efficiency/) 的公用事业公司获取能源信息。

超过 175 家公用事业公司使用 Opower。目前该集成仅支持以下公用事业公司：

- AES Indiana
- American Electric Power (AEP) 子公司
  - AEP Ohio
  - AEP Texas
  - Appalachian Power
  - Indiana Michigan Power
  - Kentucky Power
  - Public Service Company of Oklahoma (PSO)
  - Southwestern Electric Power Company (SWEPCO)
- Burbank Water and Power (BWP)
- City of Austin Utilities
- Clark Public Utilities
- Consolidated Edison (ConEd) 及其子公司
  - Orange & Rockland Utilities (ORU)
- Duquesne Light Company (DQE)
- Evergy
- Eversource
- Exelon 子公司
  - Atlantic City Electric
  - Baltimore Gas and Electric (BGE)
  - Commonwealth Edison (ComEd)
  - Delmarva Power
  - PECO Energy Company (PECO)
  - Potomac Electric Power Company (Pepco)
- Glendale Water and Power (GWP)
- Northern Indiana Public Service Company (NIPSCO)
- Pacific Gas & Electric (PG&E)
- Puget Sound Energy (PSE)
- Rhode Island Energy (RIEnergy)
- Sacramento Municipal Utility District (SMUD)
- Seattle City Light (SCL)
- Southern Maryland Electric Cooperative (SMECO)
- Southwest Gas

当您将 Opower 集成添加到 Home Assistant 时，您需要提供公用事业账户的身份验证信息，以便获取您的能源数据。
这通常与访问公用事业公司网站所需的信息相同。

## 公用事业账户身份验证要求

对于许多公用事业公司，只需用户名和密码即可访问您的账户。某些公用事业公司需要额外的身份验证信息。
可能需要为您的公用事业账户配置一种与 Opower 集成兼容的身份验证方法。
各公用事业公司特定的身份验证要求如下所示：

### Burbank Water and Power (BWP)

您需要先在 <https://bwp.opower.com/> 创建一个账户，并在设置集成时使用这些凭据。

### Consolidated Edison (ConEd)

您的 ConEd 账户必须设置为使用基于时间的一次性密码（TOTP）进行双因素身份验证。不支持其他身份验证方法，例如密保问题。

在添加 Opower ConEd 集成时，您需要提供用于将您的身份验证器应用（如 Google Authenticator）与 ConEd 账户同步的 TOTP 密钥。

注意：TOTP 密钥不是 6 位数的基于时间的数字代码。
它是一个约 16 个字符的字符串，包含共享密钥，使您的身份验证器应用能够在适当的时间生成正确的基于时间的代码。
用于设置 TOTP 账户的二维码中包含该密钥。
使用 TOTP 密钥，Opower 集成将能够在需要向 ConEd 网站进行身份验证时生成正确的基于时间的代码。

如果您已经设置了 TOTP，有一些方法可以从您的身份验证器应用中导出账户，然后使用工具从编码字符串中获取 TOTP 密钥。

或者，您可以为您的账户创建一个新的 TOTP 密钥，并使用“无相机扫描”选项来捕获 TOTP 密钥。您也可以通过拍照或使用二维码扫描器来捕获二维码。有一些工具可以从二维码中解码 TOTP 数据。

**注意：目前，ConEd 每个账户只能设置一个 TOTP。因此，请务必在 Opower 和您的身份验证器应用中为 ConEd 访问配置相同的 TOTP 密钥。**

**故障排除：“2FA code was invalid”错误**

如果凭据和 TOTP 密钥正确但身份验证仍然失败，这可能是由于您的 Home Assistant 服务器时钟与 ConEd 服务器时钟不同步所致。TOTP 代码仅在 30 秒的时间窗口内有效。尝试更新并重启 Home Assistant Core，这可能会解决该问题。一些用户报告需要多次重启才能解决该问题。

### Exelon 子公司（ACE、BGE、ComEd、Delmarva、PECO、Pepco）

该集成通过发送到电子邮件或手机短信的验证码，为 Exelon 子公司正确支持多因素身份验证（MFA）。这些子公司已自动为客户启用 MFA，
但您可能尚未添加电话号码。该集成支持这种使用场景，但请注意，一旦添加了电话号码，您很可能无法将其完全移除。
系统会定期要求您通过 MFA 重新进行身份验证。

### Pacific Gas & Electric (PG&E)

该集成通过电子邮件或电话为 PG&E 正确支持多因素身份验证（MFA）。
系统每 180 天会要求您通过 MFA 重新进行身份验证。

### Southwest Gas

在设置集成时，请使用您的 **Energy Savings Portal**（Opower）凭据。这些凭据与您的 Southwest Gas **MyAccount** 凭据不同。

如果您还没有 Energy Savings Portal 账户，请在 [Southwest Gas Energy Savings Portal](https://swg.opower.com/) 创建一个。您需要提供您的公用事业账户号码以及与能源账单上完全一致的全名。

如果您看到 **Invalid authentication**，但仍可以登录 Southwest Gas **MyAccount** 门户，则您可能输入的是 **MyAccount** 凭据而不是 **Energy Savings Portal** 凭据。

{% include integrations/config_flow.md %}

## 传感器

{% note %}
根据您的公用事业公司，部分或全部用量和费用传感器可能不会提供，或者它们可能永久显示 `0` 值。**对于某些公用事业公司来说，这可能是正常现象。如果您的公用事业公司应该提供这些传感器，请参考故障排除步骤。**

该集成向 Home Assistant 提供历史能源数据的主要方式是通过**统计（statistics）**。这些统计不会作为标准传感器实体公开。

在配置能源仪表盘时，通过选择**统计（statistic）**来使用这些统计。您还可以在 {% my tools_statistics title="**Settings** > **Tools** > **Statistics**"%} 中查看可用的统计。
{% endnote %}

该集成为每个账户添加以下诊断传感器：

- Last changed
- Last updated

仅当您的公用事业公司提供预测用量/费用时，该集成才会添加以下传感器：

对于电力：

- 当前账单周期至今的电力用量
- 当前账单周期至今的电力费用
- 当前账单周期预测电力用量（账单的前几天此值为 0）
- 当前账单周期预测电力费用（账单的前几天此值为 0）
- 典型月度电力用量（基于往年同月，账户使用不满一年时不填充）
- 典型月度电力费用（基于往年同月，账户使用不满一年时不填充）

对于燃气：

- 当前账单周期至今的燃气用量
- 当前账单周期至今的燃气费用
- 当前账单周期预测燃气用量（账单的前几天此值为 0）
- 当前账单周期预测燃气费用（账单的前几天此值为 0）
- 典型月度燃气用量（基于往年同月，账户使用不满一年时不填充）
- 典型月度燃气费用（基于往年同月，账户使用不满一年时不填充）

请注意，燃气的单位是 CCF（百立方英尺）。1 CCF 即一百立方英尺，相当于 1 therm。

## 能源

由于公用事业公司发布用量/费用数据有 48 小时的延迟，该集成将数据插入到统计对象中。
您可以在 {% my tools_statistics title="**Settings** > **Tools** > **Statistics**"%} 中找到这些统计，并搜索 "opower"。
**此延迟意味着能源仪表盘中今天（很可能还有昨天）将没有数据**（取决于您查看的时间）。

在初始设置时，该集成会拉取自账户开通以来的历史月度用量/费用。如果公用事业公司提供更细粒度的数据，它会拉取过去 3 年的每日用量/费用以及过去 2 小时的每小时用量/费用（注意：通常，公用事业公司仅提供燃气的月度或每日数据）。
初始设置后，该集成会持续拉取过去 30 天的数据（每天两次），以便对公用事业公司数据中的任何更正进行处理。

在能源仪表盘的配置中（**{% my config_energy title="Settings > Dashboards > Energy" %}**）：

对于电力：

1. 在 **Electricity grid** 下选择 **Add consumption**。
2. 为 **consumed energy** 选择 **Opower {utility name} elec {account number} consumption**。
3. 选择单选按钮 **Use an entity tracking the total costs**。
4. 为 **entity with the total costs** 选择 **Opower {utility name} elec {account number} cost**。

{% details "Track return to grid energy and compensation" %}

1. 在 **Electricity grid** 下选择 **Add return**。
2. 为 **energy returned to the grid** 选择 **Opower {utility name} elec {account number} return**。
3. 选择单选按钮 **Use an entity tracking the total received money**。
4. 为 **entity with the total compensation** 选择 **Opower {utility name} elec {account number} compensation**。

{% enddetails %}

您的 **Configure grid consumption** 现在应该如下所示：
![Screenshot configure grid consumption](/home-assistant/images/integrations/opower/configure_grid_consumption.png)

对于燃气：

1. 为 **Gas consumption** 选择 **Add gas source**。
2. 为 **gas usage** 选择 **Opower {utility name} gas {account number} consumption**。
3. 选择单选按钮 **Use an entity tracking the total costs**。
4. 为 **entity with the total costs** 选择 **Opower {utility name} gas {account number} cost**。

您的 **Configure gas consumption** 现在应该如下所示：
![Screenshot configure gas consumption](/home-assistant/images/integrations/opower/configure_gas_consumption.png)

完成上述更改后，您的（**{% my config_energy title="Settings > Dashboards > Energy" %}**）页面现在应该如下所示：

![Screenshot Energy Configuration](/home-assistant/images/integrations/opower/energy_config.png)

## 已知限制

- 传感器和统计数据更新到最新数据存在延迟，通常长达几天。
- 对于某些公用事业公司，该集成不会添加用量/费用传感器，或者它们可能一直显示 `0` 值。这是预期行为，属于正常情况；您应该改用统计数据。
- 对于某些公用事业公司，用量/费用传感器可能会在账单周期开始时消失或变为不可用。
- 对于使用不满一年的账户，典型月度用量和费用传感器不会被填充。
- 许多公用事业公司提供细粒度的用量数据（例如每日或每小时），但不提供费用。它们仅按账单周期（例如一个月）提供费用。这意味着每日和每小时的费用统计显示为 `0`。据报告，Consolidated Edison (ConEd) 的电力和燃气、Puget Sound Energy (PSE) 的燃气以及 AEP Ohio 存在此情况。在这种情况下，在**能源**仪表盘的年度视图中查看时，月度总计仍然会显示。
- 对于某些公用事业公司，Home Assistant 中显示的账户号码可能与您的公用事业账单或网络门户上的账户号码不一致。这是预期行为。该集成使用 Opower 系统中的内部标识符（`preferredUtilityAccountId`），它可能与您的公开账单账户号码（`accountName`）不同。这并不意味着您连接到了其他人的账户，也不意味着您看到的是其他人的统计数据。

## 故障排除

- 如果您的用量或费用传感器完全缺失或显示 `0`，这可能是预期行为；请参阅上方的**已知限制**。
- 如果用量正常，但每日费用统计显示 `0`，而按年查看能源仪表盘时月度总计仍然显示，则您的公用事业公司仅提供账单周期费用。这是预期行为，您无需提交 issue。
- 如果 Home Assistant 中显示的账户号码与您账单上的不一致，这是正常现象，并不意味着您连接到了其他人的账户；请参阅上方的[已知限制](#known-limitations)。
- 在提交 issue 之前，请确保您可以访问公用事业公司网站上的能源用量部分/仪表盘，并验证那里的数据是最新的。
- 在 Home Assistant 中配置能源仪表盘时，请按照上方**已知限制**中的说明使用统计数据。

## 移除集成

{% include integrations/remove_device_service.md %}

如果您移除该集成，统计数据不会自动删除。
您可以在 {% my tools_statistics title="**Settings** > **Tools** > **Statistics**"%} 中找到并删除这些统计，搜索 "opower" 即可。
