---
description: 在 Home Assistant 中使用 Google Drive 的说明。
ha_release: '2025.2'
ha_domain: google_drive
api: Google Drive API
api_link: https://console.cloud.google.com/apis/library/drive.googleapis.com
related:
  - docs: /common-tasks/general/backups/
    title: 在 Home Assistant 中创建备份
  - url: https://drive.google.com
    title: Google Drive
  - url: https://console.cloud.google.com/apis/library/drive.googleapis.com
    title: Google Cloud 控制台
---

此{% term integration %}可让您将 [Google Drive](https://drive.google.com) 与 [Home Assistant Backups](/home-assistant/common-tasks/general/backups/) 连接。

设置此集成后，您的 Google Drive 中会出现一个名为 `Home Assistant` 的新文件夹，所有备份都将存储在其中。系统会为您的每个 Home Assistant 实例分别创建一个文件夹。您可以随时在 Google Drive 中将该文件夹重命名为任意名称。如果您删除了该文件夹，只要{% term integration %}处于启用状态，它就会自动重新创建。

要打开备份文件夹，请前往 **设置** > **设备与服务** > **Google Drive**，然后选择 **访问**。

有关设置步骤的视频演示，请观看此视频的 13:50 至 19:20 部分
<lite-youtube videoid="pZlYu9bN72U" videoStartAt="830" videotitle="Automate Your Home Assistant Backups Like A Pro!" posterquality="maxresdefault"></lite-youtube>

## 前提条件

您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。
这些凭据与 [Google Sheets](/home-assistant/integrations/google_sheets)、[Nest](/home-assistant/integrations/nest)、[YouTube](/home-assistant/integrations/youtube) 和 [Google Mail](/home-assistant/integrations/google_mail) 所使用的凭据相同。
它们与之前为 [Google Calendar](/home-assistant/integrations/google) 推荐的*设备授权*（Device Auth）凭据不同。

{% include integrations/google_client_secret.md %}

{% include integrations/config_flow.md %}

{% include integrations/google_oauth.md %}

## 传感器
该集成提供以下传感器，每 6 小时更新一次：

- **总可用存储空间**：存储空间上限（如适用）。如果用户拥有无限存储空间，则此值未知。
- **已用存储空间**：所有 Google 服务的总存储使用量。
- **Drive 中已用存储空间**：Google Drive 中所有文件的使用量。此实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **Drive 回收站中已用存储空间**：Google Drive 回收站中文件的使用量。此实体默认禁用。
- **备份总大小**：当前 Home Assistant 安装的所有备份大小之和。

对于属于使用共享存储空间的组织的用户，有关可用存储空间和所有服务已用存储空间的信息是针对整个组织，而非个人用户。

## 示例

通过以下自动化示例开始使用。

### 当 Drive 存储空间接近上限时发送提醒

当 Drive 使用量接近存储上限并需要清理时，发送提醒。

{% details "Example YAML configuration" %}

使用以下代码创建一个自动化。请记得将 `your_email_gmail_com` 替换为您传感器的实际 ID（可在 **设置** > **设备与服务** > **实体** 中找到），并将 `notify.my_device` 替换为您实际的通知器。

```yaml
alias: Alert when Google Account is close to storage limit
description: Send notification to phone when drive needs clean up.
triggers:
  - trigger: template
    value_template: >
      {% set used = states('sensor.your_email_gmail_com_used_storage') | float(0) %}
      {% set total = states('sensor.your_email_gmail_com_total_available_storage') | float(0) %}
      {{ used > (total * 0.9) }}
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: Google Account is almost full!
      message: >
        Google Account has used up {{ states('sensor.your_email_gmail_com_used_storage') }}GB of {{
        states('sensor.your_email_gmail_com_total_available_storage') | float }}GB.
```
{% enddetails %}

## 移除集成

{% include integrations/remove_device_service.md %}

- 如果您移除该集成，Google Drive 中的备份文件夹不会自动删除。您需要在 Google Drive 中手动删除它。

## 已知限制

- 该集成只能访问它在备份文件夹中创建的文件。它无法访问或修改您 Google Drive 中的任何其他文件。

## 故障排除

如果您的凭据出现错误，可以在[应用凭据](/home-assistant/integrations/application_credentials/)用户界面中删除它们。
