---
description: 有关如何设置 OneDrive 以配合备份使用的说明。
ha_release: 2025.2
ha_domain: onedrive
related:
  - docs: /common-tasks/general/backups/
    title: 备份
---

本{% term integration "integration 集成" %}允许您使用 [OneDrive](https://www.microsoft.com/en-us/microsoft-365/onedrive/online-cloud-storage) 进行 [Home Assistant 备份](/home-assistant/common-tasks/general/backups/)，以及将通用文件上传到您的 OneDrive。

备份加密默认启用，可以按照[备份文档](/home-assistant/common-tasks/general/backups/#to-define-the-backup-location-for-automatic-backups)中的说明将其禁用。

默认情况下，备份将创建在 OneDrive 的 `App Folder` 中一个名为 `Home Assistant\backups_<id>` 的文件夹内。
`id` 是 Home Assistant 实例唯一标识的一部分，以便多个实例的备份可以存放到同一个 OneDrive 账户中。

该集成只能访问 `App Folder` 中一个应用专属的 `Home Assistant` 文件夹，无法访问您 OneDrive 的任何其他部分。

{% important %}
由于 Microsoft API 中的一个已知问题，该应用专属文件夹通常被命名为 `Graph` 而不是 `Home Assistant`。更多信息请见[下文](#backup-folder-is-called-graph)。
{% endimportant %}

{% include integrations/config_flow.md %}
{% configuration_basic %}
Client ID:
  description: "要与集成一起使用的应用注册的应用程序 ID。默认使用 Home Assistant 提供的。"
Client secret:
  description: "应用注册的应用程序密钥。默认使用 Home Assistant 提供的。"
Folder name:
  description: "实例专属[备份文件夹](#backup-folder)的名称。"

{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Delete files permanently:
  description: 默认情况下，文件被删除时会放入回收站，并在其中再保留 30 天。如果启用此选项，文件在被备份系统清理时将立即被删除。
{% endconfiguration_basic %}

## 备份文件夹

备份文件夹为 `root:\Apps\[Home Assistant | Graph]\backups_{id}`。此项不可配置，否则该集成将需要写入您整个云盘的权限。不过，您可以重命名 OneDrive 中名为 `Home Assistant` 或 `Graph` 的应用文件夹。

层级结构中的最后一个文件夹（`backups_{id}`）始终是每个 Home Assistant 实例专属的唯一文件夹，以确保不同实例的备份不会混在一起。此文件夹的名称可以在集成设置时指定，之后可以通过重新配置集成或在 OneDrive 中重命名该文件夹来更改。

### 备份文件夹被命名为 `Graph`

本集成使用 Microsoft 的 Graph API 与您的 OneDrive 通信。由于该 API 中的一个[问题](https://github.com/OneDrive/onedrive-api-docs/issues/1866)，应用文件夹通常不会以应用程序的名称（`Home Assistant`）命名，而是被命名为 `Graph`。

不同的应用程序不会在 `Graph` 文件夹中混在一起，如果您已经因为其他应用程序而拥有一个 `Graph` 文件夹，接下来的文件夹将依次被命名为 `Graph 1`、`Graph 2` 等等。

您应该可以手动将该文件夹重命名为其他名称，而不会导致集成失效。

## 集成所请求的权限

为了正常工作，该集成将在您的 OneDrive 上请求以下权限：

- `Files.ReadWrite.AppFolder`：授予应用程序在其位于您 OneDrive 内的专属应用文件夹中读取和写入的权限
- `offline_access`：授予应用程序刷新其身份验证令牌的权限，无需您手动干预
- `openid`：授予应用程序读取基本信息的权限，例如您是否拥有 OneDrive


<img src='/home-assistant/images/integrations/onedrive/onedrive-permissions.png' alt='应用程序将请求的权限列表。'>

## 传感器

该集成提供以下传感器，每 5 分钟更新一次：

- **总可用存储空间**：您的云盘的总大小（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）
- **已用存储空间**：您已使用的存储量
- **剩余存储空间**：云盘中剩余的存储量
- **云盘状态**：根据剩余存储空间计算出的云盘状态。可能的值：`Normal`、`Nearing limit`、`Critical`、`Exceeded`

{% note %}
处于 **云盘状态** `Exceeded` 的云盘将被自动冻结（即您无法再上传任何备份和文件），直到您清理出足够的存储空间。
{% endnote %}

{% include integrations/actions.md %}

## 自动化

通过以下自动化示例快速上手。

### 当云盘接近存储上限时发送警报

当云盘使用量接近存储上限并需要清理时，发送警报。

{% details "Example YAML configuration" %}

```yaml
alias: Alert when OneDrive is close to storage limit
description: Send notification to phone when drive needs cleanup.
triggers:
  - trigger: state
    entity_id:
      - sensor.my_drive_drive_state
    from: "normal"
    to: "nearing"
  - trigger: state
    entity_id:
      - sensor.my_drive_drive_state
    from: "nearing"
    to: "critical"
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: OneDrive is almost full!
      message: >
        OneDrive has used up {{ states('sensor.my_drive_used_storage') }} of {{
        states('sensor.my_drive_total_available') }}GB.  Only {{ states('sensor.my_drive_remaining_storage') }}GB remaining.
mode: single
```
{% enddetails %}


## 获取应用程序凭据

本集成通过 Home Assistant 账户链接提供了一组预定义的[应用程序凭据](/home-assistant/integrations/application_credentials/)。这意味着您无需提供凭据，而是会被重定向到 Microsoft 的登录页面。

即使您使用默认凭据，除了您自己，任何人都无法访问您的数据，因为该应用自身没有任何操作权限。它仅在有用户登录的情况下工作（它只有 `delegated` 权限，而非 `application permissions`）。

不过，如果您想使用自己的凭据，请按照[此指南](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app?tabs=certificate)创建您自己的客户端 ID 和密钥。

{% tip %}
您需要一个拥有有效 Azure 订阅的 Azure 租户才能创建自己的客户端凭据。
{% endtip %}

请确保在应用注册中配置以下设置：

- **受支持的账户类型**：仅限个人 Microsoft 账户
- **重定向 URI**：类型：`Web`，URL：`https://my.home-assistant.io/redirect/oauth`

<img src='/home-assistant/images/integrations/onedrive/onedrive-app-registration.png' alt='配置自定义应用。'>


{% note %}
如果您先使用默认凭据设置集成，之后切换到自定义凭据，您的备份文件夹在 OneDrive 中的位置将会改变，您需要手动将现有备份从旧文件夹复制到新文件夹。
{% endnote %}

## 已知限制

- 目前仅支持个人 OneDrive。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

## 故障排除

{% details "添加集成时出现未知错误" %}

请确保您的 OneDrive 未被冻结。如果您长时间未使用它，或者超出了数据配额，就可能会发生这种情况。{% enddetails %}

{% details "默认凭据不可用" %}

如果集成要求您提供 `client ID` 和 `client secret`，这很可能意味着您在 Home Assistant 配置中禁用了 `default_config` 的部分内容。要使账户链接正常工作，您需要加载 `my` 和 `cloud` 集成。{% enddetails %}
