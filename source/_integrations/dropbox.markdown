---
description: 有关在 Home Assistant 中设置备份到 Dropbox 账户的说明。
ha_release: 2026.4
ha_domain: dropbox
---

此 {% term integration %} 可让您将 [Dropbox](https://dropbox.com) 账户与 Home Assistant 备份连接起来。

{% include integrations/config_flow.md %}

{% note %}
默认情况下，此集成使用 Home Assistant Link 账户关联服务来向 Dropbox 进行身份验证。这不需要 Home Assistant Link 订阅，也是设置此集成最简单且推荐的方式。如果您想改用您自己的 Dropbox 应用凭据，请按照下方“使用自定义应用凭据”一节中的说明操作。
{% endnote %}

{% details "Using custom application credentials" icon="mdi:account-key" %}

1. 前往 [Dropbox App Console](https://www.dropbox.com/developers/apps) 并创建一个应用。
2. 为 API 选择 **Scoped access**，为访问类型选择 **App folder**。
3. 为该应用指定一个唯一的名称。
4. 记下 **App key** 和 **App secret**。这些就是您新建应用的应用程序凭据。
5. 在 **OAuth 2** 部分，在 **Redirect URIs** 下输入以下 URL：`https://my.home-assistant.io/redirect/oauth`，然后选择 **Add**。
6. 在 **Permissions** 选项卡上，启用 `files.content.write` 和 `files.content.read`。
7. 在 Home Assistant 中，在 {% my integrations title="**Settings** > **Devices & services**" %} 右上角的三个点 {% icon "mdi:dots-vertical" %} 菜单 > **Application credentials** 中，选择用于添加应用程序凭据的按钮。
8. 选择 Dropbox 并输入应用的名称。对于客户端 ID 和客户端密钥，请输入第 4 步中的应用密钥和应用密钥值，然后选择 **Add**。

{% enddetails %}

## 使用集成

集成设置完成后，Dropbox 将作为备份位置出现在 Home Assistant 的备份功能中。备份将存储在您 Dropbox 的 Apps 文件夹内一个名为“Home Assistant”的文件夹中。您可以将此文件夹重命名或移动到任何位置，备份仍会存储在那里。

## 已知限制

- 此集成只能访问它创建的文件夹中的文件。它无法访问或修改您 Dropbox 账户中该文件夹之外的任何其他文件。
- 只有直接位于该文件夹中的备份才会被检测到。如果您将备份移动到子文件夹中，Home Assistant 将不再列出它。
- 每个 Dropbox 账户只能添加一次。要将备份存储到第二个账户，请为该账户添加单独的配置条目。

## 故障排查

### 备份上传失败

一旦您的 Dropbox 账户存储空间用尽，上传就会失败。备份文件很大，而且根据您的备份设置，Home Assistant 会保留多个备份文件。

要解决此问题，请尝试以下步骤：

1. 检查您 Dropbox 账户中的可用存储空间。
2. 删除您不再需要的旧备份，可以从 Home Assistant 备份列表中删除，也可以直接从 Dropbox 文件夹中删除。
3. 前往 {% my supervisor_backups title="**Settings** > **System** > **Backups**" %}，在 **Automatic backups** 下选择 **Configure automatic backups**，以减少 Home Assistant 保留的备份数量。

### 存储在 Dropbox 中的备份未在 Home Assistant 中列出

每个备份由两个文件组成：备份本身（以 `.tar` 结尾）以及一个同名的元数据文件（以 `.metadata.json` 结尾）。只有当这两个文件都存在且元数据文件有效时，Home Assistant 才会列出该备份。如果其中一个文件被重命名、移动或删除，该备份就会被忽略。

要解决此问题，请确保这两个文件仍在文件夹中，并且它们的名称除文件扩展名外保持一致。如果元数据文件缺失，则无法通过该集成恢复此备份。您仍然可以从 Dropbox 下载 `.tar` 文件，并手动将其上传到 Home Assistant。

### 重新认证失败并提示“Wrong account”

配置条目会始终与其设置时所用的 Dropbox 账户绑定。如果您在重新认证时使用其他账户登录，流程会停止并显示消息 **Wrong account: Please authenticate with the correct account.**。

要解决此问题，请在浏览器中退出 Dropbox，然后再次启动重新认证，并使用您最初使用的账户登录。如果您想切换到其他 Dropbox 账户，请删除该配置条目并重新设置集成。

### 使用自定义应用凭据时设置集成失败

如果您无法使用自己的 Dropbox 应用完成设置，则存储的应用程序凭据可能不正确。请在 [Application credentials](/home-assistant/integrations/application_credentials/) 界面中删除它们，然后重新添加，并确保应用密钥和应用密钥值与 Dropbox App Console 中显示的保持一致。

报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)。重新加载集成。问题再次出现后，请立即再次停止调试日志记录。调试日志文件将会自动下载。

## 移除集成

{% include integrations/remove_device_service.md %}

如果您移除该集成，Dropbox 中包含您备份的 Home Assistant 文件夹不会被自动删除。如果您想删除备份文件，需要手动删除 Dropbox 中的 Home Assistant 文件夹。
