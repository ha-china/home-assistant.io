---
description: 关于如何从 Home Assistant 发送 Threema 消息的说明。
ha_release: '2026.10'
ha_domain: threema
---

**Threema** {% term integration %} 集成允许您通过 [Threema Gateway](https://gateway.threema.ch) 服务，从 Home Assistant 向 [Threema](https://threema.ch) 用户发送端到端加密的文本消息。此集成专为 Threema Gateway 的 **E2E（端到端）加密模式**设计，消息在发送前会在本地进行加密。如果未配置私钥，集成将回退到**基本模式**（服务器端加密）。

## 前提条件

- 一个 [Threema Gateway](https://gateway.threema.ch) 账户。出于测试目的，您可以向 Threema [申请开发者积分](https://gateway.threema.ch)。
- 一个 Gateway ID（以 `*` 开头）。您可以使用现有的 ID，也可以在设置过程中创建一个新的。请确保在申请时选择 **E2E Gateway** 配置。
- 来自 Threema Gateway 仪表盘的 API 密钥（API secret）。
- 您的 Threema Gateway 账户中需要有消息积分。申请 Gateway ID 本身需要 **E2E 模式 1,600 积分**或**基本模式 800 积分**。

设置 Threema Gateway 分为两个步骤：

1. 生成加密密钥
   - 集成会生成一对公钥和私钥。
   - 在 Threema Gateway 网站上创建 Gateway ID 时，请提供公钥。
   - Threema 会手动审核并批准每个公钥，这可能需要几天时间。因此，您可能会在密钥生成很久之后才完成 Home Assistant 的设置。
2. 配置集成
   - 一旦您的 Gateway ID 获得批准，请使用 Gateway ID、API 密钥以及之前生成的私钥，在 Home Assistant 中完成集成设置。

在设置过程中，您可以在两个选项之间进行选择：

- **添加现有 Gateway ID**：输入您的 Gateway ID、API 密钥以及为其生成的私钥。您还可以选择粘贴您在 [gateway.threema.ch](https://gateway.threema.ch) 注册的公钥。该密钥仅用于验证一次是否与私钥匹配，且不会被存储。
- **生成新的加密密钥**：集成会生成一对加密密钥并显示它们。请保存这些密钥。之后您将无法找回它们。然后使用生成的公钥在 [gateway.threema.ch](https://gateway.threema.ch) 注册一个新的 Gateway ID，并使用您的 Gateway 凭据完成设置。

如果您将私钥留空，集成将改用**基本模式**，通过 Gateway 发送消息而不进行本地端到端加密。

{% details "加密的工作原理" %}

Threema Gateway 的端到端模式使用与 Threema 应用相同的基于 Curve25519 的 NaCl "box" 构造。要加密消息，您的私钥会与接收方的公钥通过椭圆曲线 Diffie-Hellman 交换相结合，从而派生出共享密钥。该密钥使用 XSalsa20 加密消息，并使用 Poly1305 进行身份验证。接收方以相反的顺序执行相同的操作：他们的私钥与您的公钥相结合会得到相同的共享密钥，因为椭圆曲线上的 Diffie-Hellman 无论使用哪一方的密钥都会产生相同的结果。

这就是为什么配置流程只会要求输入公钥来复核您粘贴的内容：您的私钥才是实际执行加密的密钥，因此被存储的是私钥，而您输入的公钥仅在本地使用一次，用于确认它与该私钥匹配。

{% enddetails %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Gateway ID:
  description: "您的 Threema Gateway ID（以 `*` 开头，总共 8 个字符）。"
API secret:
  description: "来自您的 Threema Gateway 仪表盘的 API 密钥。"
Private key:
  description: "基本模式下可选，端到端加密模式下必填。"
Public key:
  description: "可选。仅用于验证一次是否与私钥匹配；它不会被存储。"
{% endconfiguration_basic %}

如果您的 API 密钥在 Threema Gateway 端被撤销或更改，您可以在不移除集成的情况下重新进行身份验证。请参阅 [Home Assistant 要求您重新进行身份验证](#home-assistant-asks-you-to-re-authenticate)。

## 接收方

设置好网关后，将接收方添加为**子条目（subentry）**。前往 **设置** > **设备与服务** > **Threema**，选择您的网关，然后使用 **添加接收方**。输入您想要发送消息的人的 8 位 Threema ID，并可选择输入一个友好的显示名称（例如，“爸爸”）。

## 设备

每个接收方子条目都会创建自己的**设备**，以接收方命名，例如“爸爸 (AB1CD2EF)”，如果未提供名称，则仅显示 Threema ID。该设备托管一个用于向该接收方发送消息的 notify 实体。

如果您为端到端加密配置了私钥，集成还会为网关本身创建一个 **Gateway** 设备。该设备托管下文所述的二维码图像实体，并且在基本模式下不会创建。

## 支持的功能

**Threema** 集成提供以下实体。

### Notify

每个接收方设备都有一个 notify 实体，以接收方命名。要查找其实体 ID，请前往 **设置** > **设备与服务** > **Threema**，并打开该接收方的设备。

### Image

在端到端加密模式下，Gateway 设备有一个 **Gateway QR code** 实体，这是一个诊断实体，包含由您的 Gateway ID 和公钥构建的 `3mid:` 二维码，其格式与 Threema 应用用于验证联系人身份的格式相同。在信任通过网关发送的消息之前，请使用 Threema 应用扫描它，以带外方式确认您配置的网关确实属于您。

## 动作

Threema 集成为您配置的每个接收方创建一个 notify 实体。
使用 [`notify.send_message` 动作](/home-assistant/actions/notify.send_message/) 向接收方发送消息。

在自动化或脚本中添加该动作时，请选择接收方的 Threema notify 实体作为目标。在下面的 YAML 示例中，将 `notify.YOUR_RECIPIENT` 替换为您接收方的实体 ID。

### 发送消息

{% example %}
action: |
  action: notify.send_message
  target:
    entity_id: notify.YOUR_RECIPIENT
  data:
    message: "The front door was opened."
{% endexample %}

### 发送带有标题的消息

Threema 会以粗体显示消息上方的标题。

{% example %}
action: |
  action: notify.send_message
  target:
    entity_id: notify.YOUR_RECIPIENT
  data:
    title: "Security alert"
    message: "Motion was detected in the backyard."
{% endexample %}

## 故障排除

### 设置过程中出现“身份验证无效”

请仔细检查您的 Gateway ID 是否以 `*` 开头且正好为 8 个字符。验证 API 密钥是否与 [Threema Gateway 仪表盘](https://gateway.threema.ch)上显示的一致。如果您同时输入了私钥和公钥，请确保它们属于同一密钥对。否则，设置将因密钥不匹配错误而失败。

<a id="home-assistant-asks-you-to-re-authenticate"></a>

{% details "Home Assistant 要求您重新进行身份验证" %}

### 症状

在 **设置** > **设备与服务** 下，Home Assistant 要求您重新对 Threema 集成进行身份验证。发送消息失败。

#### 描述

您的 API 密钥在 Threema Gateway 端被更改或撤销。Home Assistant 会在启动时或下次消息发送失败时检测到这一点。

#### 解决方法

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在 **需要关注** 下，找到 Threema 集成，并选择 **重新配置**。
3. 在 **重新验证 Threema** 对话框中，输入来自 [gateway.threema.ch](https://gateway.threema.ch) 的新 API 密钥，并选择 **提交**。
   - 结果：集成将使用新的 API 密钥恢复正常工作。

{% enddetails %}

### 消息未送达

- 确保您的 Threema Gateway 账户中有足够的积分。
- 验证接收方的 Threema ID 是否正确（8 个字母数字字符）。
- 在 **设置** > **系统** > **日志** 中查看来自 `threema` 集成的错误详情。

### “配置条目未加载”

这意味着 Home Assistant 启动时集成无法连接到 Threema Gateway，例如由于网络问题或 Threema Gateway 临时中断。Home Assistant 会自动重试。如果问题仍然存在，请检查您的互联网连接，然后尝试从 **设置** > **设备与服务** > **Threema** 重新加载集成。

## 已知限制

- 仅支持文本消息：不支持图片、文件和其他媒体。
- 不支持群组消息：仅支持 1 对 1 消息。
- 仅支持发送：不支持接收消息。
- 没有积分余额传感器：请在 [Threema Gateway 仪表盘](https://gateway.threema.ch)上查看您剩余的 Gateway 积分。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
