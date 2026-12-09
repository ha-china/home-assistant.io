---
title: Seafile
description: 如何将 Seafile 服务器集成到 Home Assistant 的说明。
ha_categories:
  - computers_network.nas_servers
ha_release: '2026.11'
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@erwindouna'
ha_domain: seafile
ha_platforms:
  - backup
  - button
  - sensor
ha_integration_type: service
ha_quality_scale: bronze
---

**Seafile** {% term integration %} 集成将 Home Assistant 连接到您的 [Seafile](https://www.seafile.com/) 服务器。

Seafile 是一个自托管的文件同步和共享服务器。文件存储在资料库（library）中。此集成会显示您所选资料库的大小、文件数量和最后修改时间，并可以在其中存储 Home Assistant 备份。

## 使用场景

- 关注资料库占用了多少存储空间，并在某个资料库增长过大时收到通知。
- 检查您用于备份的资料库是否仍在更新。
- 将您的 Home Assistant 备份存储在自己的 Seafile 服务器上。

## 前提条件

- 一台 Home Assistant 可以访问的 Seafile 服务器。
- 一个对您要添加的资料库具有访问权限的 Seafile 账户。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "您在浏览器中打开 Seafile 时使用的地址，例如 `https://seafile.example.com`。"
Username:
  description: "您的 Seafile 账户的电子邮件地址或登录 ID。"
Password:
  description: "您的 Seafile 账户的密码。它仅用于创建访问令牌，不会被存储。"
Verify SSL certificate:
  description: "如果您的服务器使用自签名证书，请关闭此选项。"
{% endconfiguration_basic %}

如果您的账户启用了双因素认证，系统会要求您输入身份验证器应用中的验证码。

Home Assistant 会用您的密码换取一个访问令牌。在 Seafile 中，该令牌会列在您账户的已关联设备下，名称为 **Home Assistant**，后跟括号中的您家庭名称。在该处撤销令牌将断开 Home Assistant 的连接。

登录后，您可以选择要添加的资料库。您也可以跳过此步骤，稍后再添加资料库。

## 添加资料库

1. 转到 {% my integrations title="**设置** > **设备与服务**" %}，然后选择 **Seafile** 集成。
2. 选择 **添加资料库**。
3. 选择您要添加的资料库。
4. （可选）打开 **存储备份** 并选择一个 **备份文件夹**。参见[备份](#backups)。

要稍后更改资料库的备份设置，请选择该资料库旁边的 {% icon "mdi:cog-outline" %} **重新配置资料库** 按钮。

{% configuration_basic %}
Library:
  description: "要添加的资料库。不支持加密资料库。"
Store backups:
  description: "使此资料库在 Home Assistant 中可用作备份位置。"
Backup folder:
  description: "资料库中用于存储备份的文件夹。默认为 `/Home Assistant backups`。它会在上传第一个备份时创建。"
{% endconfiguration_basic %}

## 重新配置

如果您的 Seafile 服务器迁移到新地址、其证书发生更改，或者您想使用不同的用户名或密码登录，您可以更新此集成，而无需删除后重新添加。

1. 转到 {% my integrations title="**设置** > **设备与服务**" %}，然后选择 **Seafile** 集成。
2. 在账户旁边，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **重新配置**。
3. 输入 **URL**、**用户名** 和 **密码**，并根据需要更改 **验证 SSL 证书**，然后选择 **提交**。

Home Assistant 会重新登录并创建一个新的访问令牌。然后它会尝试使用之前的 URL 和 SSL 设置撤销旧令牌。如果失败，例如因为旧地址不再可用，旧的 **Home Assistant** 条目将保留在您账户的已关联设备下，您可以自行在该处将其删除。您必须登录到之前设置的同一个 Seafile 账户。

## 支持的功能

每个资料库都会作为单独的设备添加到 Home Assistant 中，并带有以下实体。

### 传感器

- **大小**
  - **描述**：资料库中文件的总大小。
- **文件**
  - **描述**：资料库中的文件数量。
- **最后修改**
  - **描述**：资料库最后一次更改的时间。

### 按钮

- **清空回收站**
  - **描述**：永久删除资料库回收站中的文件和文件夹。此操作无法撤销。只有资料库的所有者或管理员才能清空其回收站。

### 选择

- **历史记录**
  - **描述**：Seafile 为该资料库保留多少文件历史记录，以便您可以恢复文件的旧版本。
  - **选项**：
    - **保留完整历史记录**：保留所有旧版本。这是 Seafile 中的默认设置。
    - **不保留历史记录**：不保留任何旧版本。Seafile 会删除现有历史记录。
    - **保留一段历史记录**：将旧版本保留设定的天数。从其他选项切换到此选项时，会设置 30 天的期限。已设置的期限保持不变。可通过 **历史记录天数** 更改天数。
  - **备注**：仅适用于您拥有或管理的资料库。

### 数字

- **历史记录天数**
  - **描述**：Seafile 为资料库中的文件保留旧版本的天数，范围为 1 到 3650 天。
  - **备注**：仅在 **历史记录** 设置为 **保留一段历史记录** 时可用。

### 备份

每个启用了 **存储备份** 的资料库都可在 Home Assistant 中用作备份位置，以账户和资料库命名，例如 **admin@example.com (seafile.example.com) - Documents**。在设置集成时选择的资料库默认关闭备份；通过重新配置资料库来开启它。

每个备份都以 `.tar` 文件的形式存储在备份文件夹中，旁边有一个描述该备份的 `_meta.json` 文件。不要只重命名或删除两个文件中的一个：缺少任一文件的备份将不会显示。

备份以 50 MiB 的分片上传，因此即使 Seafile 位于限制请求大小的代理（如 Cloudflare）之后也能正常工作。

有关备份的更多信息，请参阅[备份](/home-assistant/common-tasks/general/#backups)。

## 数据更新

**Seafile** 集成每 5 分钟{% term polling polls %}一次您的 Seafile 服务器。

备份列表会缓存 5 分钟。您直接在 Seafile 中添加或删除的备份可能需要长达 5 分钟才会显示在 Home Assistant 中。

## Seafile 自动化示例

以下示例使用名为 **Documents** 的资料库和名为 **Laptop backup** 的资料库。请将实体替换为您自己资料库的实体。以下是一些帮助您入门的示例。

{% include docs/paste_yaml_tip.md %}


### 自动化：资料库增长过大时通知

当 **Documents** 资料库超过 50 GiB 时，此自动化会发送通知。阈值使用 **大小** 传感器显示的单位，默认为 GiB。

- **触发器**：数值状态超过阈值
  - **实体**：Documents Size
  - **高于**：`50`
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)
  - **消息**：{% raw %}`The Documents library in Seafile is now {{ states('sensor.documents_size') }} GiB.`{% endraw %}

{% details "资料库增长过大时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Seafile library grows too large"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.documents_size
      above: 50
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The Documents library in Seafile is now {{ states('sensor.documents_size') }} GiB."
{% endexample %}

{% enddetails %}

### 自动化：每周清空资料库的回收站

此自动化每周日凌晨 03:00 清空 **Documents** 资料库的回收站。回收站中的文件会被永久删除，因此仅对不需要恢复已删除文件的资料库使用此功能。只有资料库的所有者或管理员才能清空其回收站。

- **触发器**：时间
  - **时间**：`03:00:00`
  - **星期**：星期日
- **动作**：按下按钮
  - **目标**：Documents Empty trash

{% details "每周清空回收站的 YAML 示例" %}

{% example %}
automation: |
  alias: "Empty Seafile trash weekly"
  triggers:
    - trigger: time
      at: "03:00:00"
      weekday: sun
  actions:
    - action: button.press
      target:
        entity_id: button.documents_empty_trash
{% endexample %}

{% enddetails %}

### 自动化：备份资料库停止更新时通知

当 **Laptop backup** 资料库连续 7 天没有更改时，此自动化会发送通知，这可能意味着您的备份已停止运行。

- **触发器**：模板，该资料库的 **最后修改** 传感器超过 7 天
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)
  - **消息**：`The Laptop backup library in Seafile has not changed for 7 days.`

{% details "备份资料库停止更新时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Seafile backup library not updated"
  triggers:
    - trigger: template
      value_template: >
        {% set modified = states('sensor.laptop_backup_last_modified') | as_datetime(None) %}
        {{ modified is not none and now() - modified > timedelta(days=7) }}
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The Laptop backup library in Seafile has not changed for 7 days."
{% endexample %}

{% enddetails %}

## 支持的版本

此集成已在 Seafile 13 和 14（社区版）上进行了测试。

## 已知限制

- 不支持加密资料库，它们也不会显示在资料库列表中。
- 一个服务器上的账户只能添加一次。
- 当资料库在 Seafile 服务器上被删除，或您的账户失去对它的访问权限时，Home Assistant 不会自动将其移除，因为该资料库可能只是暂时不可用。取而代之的是，会生成一个修复问题让您将其移除。
- 如果 Seafile 服务器管理员关闭了资料库历史记录设置，更改 **历史记录** 或 **历史记录天数** 将因权限错误而失败。

## 故障排除

### 症状：资料库的传感器不可用

一个或多个资料库的实体显示为不可用。您可能还会看到一个名为 **Seafile library "_name_" not found** 的修复问题，其中 _name_ 是您的资料库名称。

#### 描述

Home Assistant 无法访问 Seafile 服务器，或者该资料库对您的账户不再可用：它在服务器上被删除了，或者您的账户失去了对它的访问权限。当服务器无法访问时，该账户的传感器也不可用。当服务器可以访问但资料库已不存在时，Home Assistant 会创建一个修复问题，并且该资料库不能再用作备份位置。

#### 解决方法

1. 检查 Home Assistant 是否可以访问 Seafile 服务器，并在 {% my logs title="**设置** > **系统** > **日志**" %} 中查找连接错误。
2. 使用同一账户登录 Seafile 网页界面，检查该资料库是否仍在列表中。如果资料库恢复了，例如因为重新共享给您，修复问题会在几分钟内自动消失。
3. 如果资料库已永久消失，请在 {% my repairs title="**设置** > **系统** > **修复**" %} 中打开该修复问题并选择 **提交**。这将从 Home Assistant 中移除该资料库、其设备和实体，以及其备份位置。您也可以在 **Seafile** 集成页面上删除该资料库条目。

### 症状：资料库未列为备份位置

创建备份时，该资料库未显示为位置。

#### 描述

该资料库的 **存储备份** 已关闭，或者 Seafile 账户未加载。

#### 解决方法

1. 在 **Seafile** 集成页面上，选择该资料库旁边的 {% icon "mdi:cog-outline" %} **重新配置资料库** 按钮。
2. 打开 **存储备份** 并选择 **提交**。
3. 如果该资料库仍未列出，请检查集成是否已加载且其传感器可用。

### 症状：Home Assistant 要求您重新登录 Seafile

Seafile 集成需要注意，其实体不可用。

#### 描述

集成的访问令牌已被撤销或不再有效，例如，因为 **Home Assistant** 条目已从您账户的已关联设备中删除。

#### 解决方法

1. 转到 {% my integrations title="**设置** > **设备与服务**" %}，然后在 Seafile 集成上选择 **重新配置**。
2. 使用同一个 Seafile 账户的用户名和密码登录。如果该账户启用了双因素认证，还需输入验证码。

Home Assistant 会创建一个新的访问令牌并重新加载集成。使用其他账户登录将不被接受。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

如果还要从 Seafile 中移除访问令牌，请从您账户的已关联设备中删除 **Home Assistant** 条目。
