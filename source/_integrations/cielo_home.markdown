---
description: 关于如何在 Home Assistant 中集成 Cielo 智能温控器的说明。
ha_release: 2026.6
ha_domain: cielo_home
---

**Cielo Home** {% term integration %} 集成允许您通过基于云的 **Cielo Connect API**，直接在 Home Assistant 中控制 [Cielo](https://www.cielowigle.com) 设备。

## 支持的设备

**Cielo Home** {% term integration %} 集成支持以下设备。

- **Cielo Breez Max**：适用于迷你分体式空调的智能温控器。
- **Cielo Breez Edge Pro**：适用于迷你分体式空调的智能温控器。
- **Cielo Thermostat Eco**：适用于中央空调（HVAC）系统的智能温控器。
- **Cielo Smart Thermostat**：适用于中央空调（HVAC）系统的智能温控器。

## 前提条件

在将 Cielo 设备与 Home Assistant 集成之前，请确保：

- 您的 Cielo 设备已在 **Cielo Home** 应用中注册。
- 该设备属于上面列出的受支持设备。
- 该设备已配置遥控器（自动或手动）。
- 您的 Home Assistant 服务器可以访问互联网。
- 在继续之前，请确保 Cielo 设备与 Home Assistant 完全兼容。

### 重要的 API 密钥规则

为了保障安全并防止未经授权的访问，Cielo 实施了以下 API 安全限制：

- 每个 API 密钥只能使用一次。
- 在当前密钥被撤销之前，无法生成新的 API 密钥。
- 每月最多可生成 3 个密钥。
- 生成新的 API 密钥后，请等待 60 秒，它才会显示在屏幕上。
- 撤销 API 密钥后，Home Assistant 将立即或在约一分钟内断开连接。

### 获取 API 密钥

1. 访问 [Cielo Web Portal](https://home.cielowigle.com)。
2. 通过选择左上角的汉堡菜单图标 {% icon "mdi:menu" %} 打开菜单。
3. 在侧边栏中选择 **Home Assistant**。
4. 将显示 API 密钥。从对话框中复制该 API 密钥。


{% tip %}
如果出现 **This key is already used** 消息，您必须先撤销旧密钥，然后才能生成新密钥。
{% endtip %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "来自您的 Cielo Home 账户的 API 密钥。获取方法请参见[获取 API 密钥](#obtaining-an-api-key)。"
{% endconfiguration_basic %}

如果身份验证成功，Home Assistant 将自动为账户中所有受支持的 Cielo 设备创建 climate 实体和传感器实体。

{% note %}

如果在 Home Assistant 中配置集成之后添加或设置了新的 Cielo 设备，您必须重新加载该集成：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **Cielo Home**，然后在右角选择三个点 {% icon "mdi:dots-vertical" %} 菜单。
3. 选择 **Reload**。

{% endnote %}

## 支持的功能

每个受支持的设备至少暴露一个 **climate** 实体。

{% note %}

取决于设备的支持情况，某些实体可能不可用，因为设备不支持它们。

{% endnote %}

### Climate 实体

climate 平台将兼容的 Cielo 设备集成到 Home Assistant 中，允许通过其用户界面进行控制。

#### Cielo Breez Max 与 Cielo Breez Edge Pro

- **HVAC 模式**（因设备而异）：制热、制冷、除湿、送风、自动、关闭
- **温度控制**：在适用的情况下提供目标温度。
- **风扇模式**：在适用的情况下提供风扇模式。
- **垂直摆动位置**：在适用的情况下提供垂直摆动位置。
- **预设**：Home、Away、Sleep 和 Pets（在受支持且已定义的情况下）

{% note %}

某些风扇模式或摆动位置取决于设备的遥控器配置。

{% endnote %}

#### Cielo Smart Thermostat 与 Cielo Smart Thermostat Eco

- **HVAC 模式**（因设备而异）：制冷、自动、制热、关闭
- **温度控制**：设置温度设定点。
- **预设**：Home、Away、Sleep 和 Pets（在受支持且已定义的情况下）

### 传感器

每个受支持的设备还会暴露传感器实体，它们显示在与 climate 实体相同的设备下：

- **温度**：报告设备当前的室内温度。单位（°C 或 °F）遵循设备设置。
- **湿度**：报告设备当前的湿度，以百分比表示。

## 数据更新

此集成依赖于云端 {% term polling %}，数据大约每 120 秒（2 分钟）刷新一次。如果 Cielo API 或您的设备变得不可用，Home Assistant 将自动重试。

- 在 Cielo Home 应用中或通过红外遥控器所做的手动更改会在下一次轮询时自动同步。

{% note %}

如果设备是在集成之后添加的，您需要重新加载 Cielo Home 集成。

{% endnote %}

## 动作

此集成_不_提供任何自定义服务动作。所有控制均通过标准的 Home Assistant climate 服务执行。

## API 限制

- API 密钥不能重复使用。
- 撤销 API 密钥将立即断开 Home Assistant 的连接。
- 在过去 30 天内，您最多可以生成三个 API 密钥。

## 故障排除

此集成依赖于有效的互联网连接以及对 Cielo Home API 的访问。在提交问题之前，请检查以下几点：

- 确认您的 Home Assistant 可以访问互联网。
- 通过在 Cielo Home 应用中查看其状态，验证您的 Cielo 设备是否在线。
- 确保设备的遥控器配置已完成。没有遥控器的设备将不会暴露 HVAC 模式。
- 检查您的 API 密钥是否仍然有效且未被撤销。
- 重新配置集成并提供一个新生成的密钥。
- 尝试在 Home Assistant 中手动刷新实体。

如果执行这些步骤后设备仍然无法加载，请联系 [Cielo Tech Support](https://support.cielowigle.com/)。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}

{% note %}

**可选**：在 [Cielo Home Web Portal](https://home.cielowigle.com) 中撤销您的 API 密钥。

{% endnote %}
