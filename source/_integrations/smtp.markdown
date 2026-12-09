---
description: 有关如何向 Home Assistant 添加电子邮件通知的说明。
ha_release: pre 0.7
ha_domain: smtp
---

**SMTP** {% term integration %} 允许您将通知从 Home Assistant 发送到电子邮件收件人。

## 关于 SMTP

<abbr title="Simple Mail Transfer Protocol">SMTP</abbr> 是一种标准协议，用于在邮件服务器和电子邮件客户端之间发送电子邮件。SMTP 服务器由您的电子邮件服务提供，负责处理外发电子邮件的投递。

## 集成的用途

SMTP 集成允许 Home Assistant 通过 SMTP 服务器发送电子邮件通知。您可以在自动化和脚本中使用它，通过电子邮件发送信息、警报或其他通知。

## 前提条件

您需要一个支持 SMTP 访问的电子邮件帐户。您的电子邮件提供商必须允许您连接到其 SMTP 服务器并使用您的帐户进行身份验证。

在设置 SMTP 集成之前，请确保您已掌握电子邮件提供商提供的 SMTP 设置。大多数电子邮件提供商会在其帮助或支持页面上列出这些设置。

{% include integrations/config_flow.md %}

{% configuration_basic %}
发件人邮箱:
    description: "将显示在发件人（From）字段中的电子邮件地址。"
发件人名称:
    description: "显示为电子邮件发件人的名称。"
主机:
    description: "您的 SMTP 服务器的主机名或 IP 地址。例如，`smtp.example.com`。"
端口:
    description: "您的 SMTP 服务器使用的端口号。常见值为 `587`（STARTTLS）和 `465`（TLS）。"
连接安全性:
    description: "SMTP 连接使用的加密方式。`starttls` 将普通连接升级为加密连接（推荐）。`tls` 从一开始就使用加密。`none` 不加密发送。"
用户名:
    description: "用于向 SMTP 服务器进行身份验证的用户名。"
密码:
    description: "SMTP 帐户的密码或应用专用密码。"
验证 SSL 证书:
    description: "为安全的 SSL/TLS 连接启用证书验证。"
{% endconfiguration_basic %}

## 配置选项

该集成提供以下配置选项：

{% configuration_basic %}
连接超时:
    description: "在中止连接尝试之前，等待 SMTP 服务器响应的最长时间（以秒为单位）。默认为 60 秒。必须在 1 到 1800 秒（30 分钟）之间。"
回复邮箱地址:
    description: "用于收件人回复的电子邮件地址。如果未指定，则使用发件人的电子邮件地址。"
回复名称:
    description: "显示为回复（Reply-To）名称的名称。"
{% endconfiguration_basic %}

## 添加收件人

您需要至少添加一个收件人电子邮件地址。在集成设置过程中，系统会要求您添加第一个收件人电子邮件地址。之后可以添加更多收件人。收件人可以单独管理，可以随时添加、编辑或删除。

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **SMTP** 集成。
2. 选择 **添加收件人**。
3. 输入您要向其发送通知的电子邮件地址。
4. 选择 **提交**。

重复这些步骤以添加更多收件人。您添加的每个电子邮件地址都可以被选为相应集成的目标。

## 特定电子邮件提供商的配置

以下是一些特定电子邮件提供商的配置示例。
如果您对所需的 SMTP 设置有疑问，请查看您的电子邮件提供商的配置或帮助页面，以了解其特定 SMTP 配置的更多信息。

### Google Mail

Google Mail 的配置示例。

| **参数** | 值 |
| -------- | ------------- |
| **主机** | `smtp.gmail.com` |
| **端口** | `587` |
| **发件人邮箱** | `example@gmail.com` |
| **发件人名称** | _发件人名称_ |
| **连接安全性** | `STARTTLS` |
| **用户名** | `example@gmail.com` |
| **密码** | _您的应用密码_ |

Google 有一些需要特别注意的额外保护层。您必须在通知配置中使用[应用专用密码](https://support.google.com/mail/answer/185833)。

要能够创建应用密码：

- 您的帐户必须已启用两步验证，且使用的是安全密钥以外的其他身份验证机制。
- 您的 Google 帐户不得注册加入 Google 的[高级保护计划](https://landing.google.com/advancedprotection/)。
- 您的 Google 帐户不得属于已禁用此功能的 Google Workspace。由学校、企业或其他组织拥有的帐户就是 Google Workspace 帐户的例子。

## 支持的功能

### 通知器

**SMTP** {% term integration %} 会为每个已配置的收件人添加一个 notify {% term entity %}。要发送通知，您可以使用 **发送通知消息**（`notify.send_message`）{% term action %}。如需更可自定义的通知，请改用 [**发送消息**](/home-assistant/actions/smtp.send_message/)（`smtp.send_message`）。

{% example %}
action: |
  action: notify.send_message
  data:
    title: "Reminder Have you considered frogs?"
    message: "Just checking in. Have you considered frogs today? If not, there's still time."
  target:
    entity_id: notify.my_email
{% endexample %}

{% include integrations/actions.md %}

## SMTP 自动化示例

您可以使用此集成创建自动化，在发生某些事情时向您的电子邮件地址发送通知。

{% include docs/paste_yaml_tip.md %}

### 自动化：前门打开时发送电子邮件

此自动化在前门打开时向电子邮件地址发送通知消息。

- **触发器**：门已打开
  - **实体**：前门二进制传感器
  - **到**：开
- **动作**：发送通知消息
  - **目标**：我的电子邮件地址（`notify.my_email`）

{% details "YAML example for email notification when door opens" %}

{% example %}
automation: |
  alias: "Notify by email: front door opened"
  triggers:
    - trigger: door.opened
      target:
        entity_id: binary_sensor.front_door
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_email
      data:
        title: "Alert: Front Door Opened"
        message: >
          The front door was opened at {{ now().strftime('%Y-%m-%d %H:%M:%S') }}.
{% endexample %}

{% enddetails %}

## 已知限制

- **SMTP** 集成目前不支持 OAuth 2.0 身份验证。

## 故障排除

 **SMTP** 集成需要与已配置的 SMTP 服务器建立网络连接。如果您使用互联网上的邮件服务器，请验证您的互联网连接是否稳定。您的电子邮件服务提供商也可能出现停机，包括计划内的维护。

在报告问题时，请启用[调试日志记录](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)。重新加载集成。一旦问题再次出现，请再次停止调试日志记录。调试日志文件将自动下载。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
