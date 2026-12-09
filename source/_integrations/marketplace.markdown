---
description: 查找并安装社区创建的集成、仪表盘卡片、主题和模板。
ha_release: 2026.11
ha_domain: marketplace
related:
  - docs: /integrations/update/
    title: 更新实体
  - docs: /integrations/repairs/
    title: 修复
  - docs: /integrations/frontend/#defining-themes
    title: 主题
---

**Marketplace**{% term integration %}（市场）集成让您可以查找并安装社区创建的集成、仪表盘卡片、主题和模板。集成可以为 Home Assistant 未包含的设备和服务添加支持。目录中包含数千个项目，Marketplace 会检查您所安装项目的更新。

Marketplace 随 Home Assistant 一起提供，开箱即用。使用前无需安装或配置任何内容。

{% warning %}
Marketplace 中的所有内容均由社区而非 Home Assistant 项目制作和发布。Marketplace 内容在 Home Assistant 中运行。它可以访问您的家庭、您的数据以及运行 Home Assistant 的系统。

- Marketplace 中发布的任何内容都未经 Home Assistant 项目测试、审核或支持。
- Marketplace 内容可能危及 Home Assistant、您的家庭和您的网络的安全。
- Marketplace 内容可能侵犯您的隐私，例如将您的数据发送给他人。
- Marketplace 内容可能降低 Home Assistant 的稳定性和性能。

您从 Marketplace 安装的一切均由您自行承担风险。在安装之前，请查看其作者、近期项目动态和社区反馈。
{% endwarning %}

## 打开 Marketplace

要打开 Marketplace，请前往 **设置** > **Marketplace**。Marketplace 仅对管理员可用。

首次打开时，Marketplace 会显示上述警告。
在您接受该警告之前，Home Assistant 无法安装或更新 Marketplace 内容，包括通过自动化进行安装或更新。

## 可以安装的内容

Marketplace 项目发布在 GitHub 仓库中。仓库是项目在 GitHub 上的源代码位置。

Marketplace 不安装应用（app）。应用作为独立的应用程序在 Home Assistant 旁边运行，您需要从{% term "Home Assistant Operating System" %}的应用商店中安装它们。有关区别，请参阅[应用与集成](/home-assistant/docs/apps-and-integrations/)。

Marketplace 包含以下内容类型。

### 集成

集成可以为设备和服务添加支持，就像 Home Assistant 自带的集成一样。Marketplace 会将它们安装到配置文件夹（存储您的 Home Assistant 配置）中的 `custom_components` 文件夹。您可以在{% my integrations title="**设置** > **设备与服务**" %}下添加大多数集成。某些集成使用 YAML 配置，如其文档中所述。有些集成需要重启 Home Assistant 后才能添加。Marketplace 会在需要时告知您。

### 仪表盘

仪表盘内容会向您的仪表盘添加卡片、卡片功能或其他项目。Marketplace 会将其安装到配置文件夹中的 `www/community` 文件夹，并将其添加为仪表盘资源。然后您可以将其添加到仪表盘中。

{% note %}
如果您在 YAML 中管理仪表盘资源，Marketplace 无法自动添加仪表盘资源。安装对话框会显示您需要添加到 YAML 配置中的资源。
{% endnote %}

### 主题

主题会改变 Home Assistant 的外观。Marketplace 会将它们安装到配置文件夹中的 `themes` 文件夹。然后您可以在用户个人资料中选择主题。

{% note %}
Home Assistant 通常会自动加载 Marketplace 主题。这需要在您的 `configuration.yaml` 文件中有以下一行。Home Assistant 在创建该文件时会自动添加它。

如果您删除了这一行，或者您的 Home Assistant 配置是在 Home Assistant 自动添加它之前创建的，请将其添加回去。更多信息，请参阅[定义主题](/home-assistant/integrations/frontend/#defining-themes)：

```yaml
frontend:
  themes: !include_dir_merge_named themes
```
{% endnote %}

### 模板

模板提供可复用的模板宏。Marketplace 会将它们安装到配置文件夹中的 `custom_templates` 文件夹。然后您可以将这些宏导入到您的模板中。

## 查找要安装的内容

Marketplace 打开时显示目录。要查找项目：

- 使用 **搜索** 按名称、描述或仓库名称进行查找。
- 使用 **筛选器** 显示特定内容类型或仅显示已安装的项目。
- 在 **筛选器** 下，使用 **类别** 按功能查找集成。选择父类别时也会包含其子类别。当所列仓库提供类别信息时，此筛选器可用；没有该信息的项目不会匹配所选类别。
- 使用 **排序方式** 对列表排序，例如按 GitHub 星数或近期动态排序。

选择一个仓库以打开其页面。页面会显示项目描述、可用版本、作者，以及源代码和问题跟踪器的链接。利用这些信息来判断您是否信任该项目。

仓库列表还有一个可选的 **类别** 列。它默认隐藏，显示每个集成提供的类别。这些类别描述集成的用途；它们与集成、仪表盘、主题和模板等内容类型是分开的。

最近加入目录的仓库会标记为“新”。要清除所有这些标记，请选择右上角的三点{% icon "mdi:dots-vertical" %}菜单，然后选择 **忽略新仓库**。

## 安装仓库

1. 打开您想要的仓库页面。
2. 选择 **安装**。
3. 检查对话框中显示的版本。首次安装仓库时，对话框还会提醒您该项目未经 Home Assistant 项目审核或支持。
4. 选择 **安装**。

接下来会发生什么取决于类型：

- **集成**：当 Home Assistant 可以立即加载它时，安装完成后会打开集成设置页面。如果您关闭了它，可以稍后在{% my integrations title="**设置** > **设备与服务**" %}下添加该集成。某些集成只能在重启后加载，例如使用 YAML 配置时。{% my repairs title="**设置** > **系统** > **修复**" %}下的修复项会在需要重启时提醒您，并可以为您重启 Home Assistant。
- **仪表盘**：重新加载浏览器以加载新的仪表盘资源。如果 Home Assistant 启动时您的配置文件夹中没有 `www` 文件夹，修复项会要求您先重启 Home Assistant。
- **主题**和**模板**：Home Assistant 会自动重新加载它们，它们即可使用。

### 安装其他版本

要安装最新版本以外的版本，请选择仓库页面右上角的三点{% icon "mdi:dots-vertical" %}菜单，然后选择 **安装其他版本**。对话框会列出可用版本。请勿在更新后使用此选项回退到较早版本。请改为恢复备份。

当最新版本需要比您当前更新的 Home Assistant 版本时，安装对话框会自动列出较早的版本，以便您选择一个可用的版本。

### 当安装会替换内置集成时

某些社区集成使用与 Home Assistant 自带集成相同的域名（domain）。域名是集成的内部标识符。这可以提供更新或不同的实现。Home Assistant 支持这一点，但安装对话框会显示警告，因为它会产生后果。

在您安装此类集成并重启 Home Assistant 后，对于使用该域名的现有和未来设置，它将加载已安装的集成而不是内置集成。您已设置的设备和服务可能会停止工作。对内置集成的修复和改进不再随 Home Assistant 更新提供。Home Assistant 项目无法帮助解决由已安装集成引起的问题。

要重新使用内置集成，请卸载该社区集成并重启 Home Assistant。

## 保持安装内容为最新

对于每个已安装的仓库，Marketplace 会创建一个[更新实体](/home-assistant/integrations/update/)。当有新版本可用时，它会与 Home Assistant 更新一起显示在{% my updates title="**设置** > **更新**" %}下。在那里，您可以阅读发行说明并安装更新。您也可以使用自动化，在有人接受 Marketplace 警告后安装更新。

Marketplace 每 6 小时检查一次目录中的新版本。如果它无法访问目录或 GitHub（针对您通过链接添加的仓库），受影响的更新实体将不可用，直到 Marketplace 能够再次访问它们。在此期间，已安装的内容仍可正常工作。

更新集成后，请重启 Home Assistant 以应用更新。修复项会提醒您，并可以为您重启 Home Assistant。

默认情况下，Marketplace 仅提供稳定版本。要同时获取仓库的预发布版本，请启用其 **预发布** 开关。您可以在仓库的 Marketplace 设备页面中找到它，位于{% my integration domain="marketplace" title="**设置** > **设备与服务** > **Marketplace**" %}下。**预发布** 实体默认禁用。启用该实体，然后打开开关。

## Marketplace 自动化示例

Marketplace 更新实体可以帮助您及时了解可用更新。以下是一个入门示例。

{% include docs/paste_yaml_tip.md %}

### 自动化：有更新可用时显示通知

当 Marketplace 仓库有新版本可用时，此自动化会在 Home Assistant 中创建一条通知。将 `update.card_mod` 替换为该仓库的更新实体 ID。您可以在仓库的 Marketplace 设备页面中找到它，位于{% my integration domain="marketplace" title="**设置** > **设备与服务** > **Marketplace**" %}下。

- **触发器**：状态改变
  - **实体**：Marketplace 仓库更新（`update.card_mod`）
  - **到**：有更新可用
- **动作**：创建持久通知
  - **标题**：Marketplace 更新
  - **消息**：Marketplace 仓库有新版本可用。

{% details "Marketplace 更新通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Marketplace update available"
  description: "Tell me when a new version of a repository is available"
  triggers:
    - trigger: state
      entity_id: update.card_mod
      from: "off"
      to: "on"
  actions:
    - action: persistent_notification.create
      data:
        title: "Marketplace update"
        message: >-
          Version {{ state_attr(trigger.entity_id, 'latest_version') }} of
          {{ state_attr(trigger.entity_id, 'friendly_name') }} is available.
{% endexample %}

{% enddetails %}

## 卸载仓库

1. 打开该仓库的页面。
2. 选择右上角的三点{% icon "mdi:dots-vertical" %}菜单，然后选择 **卸载**。
3. 确认。

Marketplace 会删除已安装的文件。对于仪表盘卡片，除非您在 YAML 中管理资源，否则它还会移除其仪表盘资源。在这种情况下，请从您的 YAML 配置中移除该资源。

当您卸载的集成仍在运行时，{% my repairs title="**设置** > **系统** > **修复**" %}下的修复项会要求您重启 Home Assistant，并可以为您执行重启。

集成在 Home Assistant 中仍处于配置状态时无法卸载。其设置使用 Marketplace 安装的文件。没有这些文件，集成将无法加载，并会遗留其设备和实体。Marketplace 会显示现有的集成设置。选择 **查看集成** 以自行移除集成设置，或选择 **删除并卸载** 以一步完成移除设置并卸载集成。Marketplace 会要求您确认，因为移除设置也会删除其设备和实体。

您也可以从{% my integrations title="**设置** > **设备与服务**" %}中移除最后一个 Marketplace 集成设置。然后 Home Assistant 会询问您是否要卸载它。

## 自定义仓库

并非每个社区项目都列在目录中。如果某个社区项目不在目录中，您可以自行添加其仓库。Marketplace 随后会像对待其他仓库一样对待它：您可以安装它并保持其为最新。

自定义仓库必须满足与目录中仓库相同的要求：

- 它是 GitHub 上的公开仓库。
- 它包含一个描述它的 `hacs.json` 文件。大多数社区项目已经有这个文件。
- 它包含集成、仪表盘、主题或模板，并使用其内容类型所需的文件夹结构。

要添加自定义仓库，请先[连接 GitHub](#connecting-github)。如果您尚未连接 GitHub，Marketplace 会在您添加仓库时要求您连接。

要添加自定义仓库：

1. 前往 **设置** > **Marketplace**。
2. 在右上角，选择 **从链接添加**。
3. 在 **GitHub 链接** 下，以完整的 GitHub URL（例如 `https://github.com/owner/repository`）或 `owner/repository` 的形式输入仓库。
4. 选择 **添加**。

Marketplace 会检查仓库以识别其内容类型。如果无法识别类型，或者仓库包含多种类型的内容，请在 **类型** 下选择类型，然后再次选择 **添加**。

然后该仓库会出现在列表中。选择该仓库以打开其页面，然后安装它。如果 Marketplace 无法添加它，对话框会说明原因。例如，该仓库可能已在 Marketplace 中，或包含应用（Marketplace 不安装应用）。

要从列表中移除自定义仓库，请选择 **从链接添加**，然后在 **已添加的链接** 下选择其旁边的移除按钮。您已安装的仓库会保留在列表中，直到您卸载它。

当目录稍后开始收录某个自定义仓库时，Marketplace 会注意到这一点，并从那时起将其视为常规目录仓库。您无需执行任何操作。

## 连接 GitHub

您无需连接 GitHub 账户即可浏览目录、安装目录内容和更新目录内容。

以下情况需要连接 GitHub：

- **添加自定义仓库**。Marketplace 直接从 GitHub 读取它们。
- **保持自定义仓库为最新**。建立连接后，Marketplace 每 48 小时检查一次新版本。
- **更高的请求限额**。没有连接时，GitHub 会限制 Home Assistant 请求信息的频率。如果达到此限制，请等待其重置或连接 GitHub。GitHub 连接可提供更高的限额。

该连接不会请求访问私有仓库或在 GitHub 上进行更改的权限。Marketplace 只能读取无需登录即可获得的公开信息。

该连接仅在 Marketplace 从 GitHub 获取内容时使用。当中继作为[下载源](#download-source)时，Marketplace 不会使用您的 GitHub 账户。

### 连接您的 GitHub 账户

Marketplace 使用 GitHub 的设备登录方式。您在 GitHub 中批准连接，而不是在 Home Assistant 中输入密码。

1. 当 Marketplace 需要连接时，它会说明连接的作用。选择 **继续**。Marketplace 会显示一个代码和一个指向 GitHub 的链接。
2. 打开该链接，如需请登录 GitHub，然后输入代码。
3. 在 GitHub 上批准该连接。
4. 返回 Home Assistant。Marketplace 会自动完成连接。

GitHub 会向 Home Assistant 提供一个访问令牌，Home Assistant 会存储它以维持连接。如果连接未完成，请重试。GitHub 每次都会创建一个新代码。

要在需要之前连接 GitHub，或连接其他 GitHub 账户，请前往{% my integration domain="marketplace" title="**设置** > **设备与服务** > **Marketplace**" %}。打开 **Marketplace** 集成条目的三点{% icon "mdi:dots-vertical" %}菜单，然后选择 **重新配置**。

### 撤销 GitHub 连接

您可以随时在 GitHub 账户设置的 **Applications** > **Authorized OAuth Apps** 下撤销连接。Marketplace 随后会注意到令牌不再有效，并要求您重新连接。在此之前，需要 GitHub 的 Marketplace 功能将不可用。

## 下载源

默认情况下，Marketplace 从 GitHub 获取目录和您安装的所有内容。如果 GitHub 不稳定，Marketplace 可以改用中继。中继通过一台能够访问 GitHub 的服务器转发 Marketplace 的下载。

以下下载源可用：

- **GitHub**：由 GitHub 和 Open Home Foundation 运营。这是默认选项。
- **非官方中国中继**：由 Home Assistant 中国社区（[hasscn.top](https://hasscn.top)）运营，并以第三方中继作为后备。

{% important %}
使用中继作为下载源时，Marketplace 下载的所有内容都会经过该中继的运营者，包括其后备的任何第三方中继：包括目录和您安装的内容。请只选择您信任的下载源。
{% endimportant %}

要更改下载源：

1. 前往 **设置** > **Marketplace**。
2. 在右上角，选择三点{% icon "mdi:dots-vertical" %}菜单，然后选择 **下载源**。
3. 选择下载源，然后选择 **提交**。

Marketplace 会立即使用新的下载源重启。

如果 Marketplace 无法访问目录，并且您的国家/地区有可用的中继，修复项会建议使用该中继。您可以从修复项切换到中继，或继续使用 GitHub。如果您继续使用 GitHub，Marketplace 将不再建议使用中继。

## 从 HACS 迁移而来

Marketplace 取代了 Home Assistant 中的 Home Assistant Community Store（HACS）。如果您使用过 HACS，在更新后 Home Assistant 启动时，Marketplace 会自动迁移您的 HACS 内容。

为 HACS 制作的按钮仍然有效，并会在 Marketplace 中打开该仓库。

迁移期间：

- 您使用 HACS 安装的所有内容保持安装状态，并继续接收更新。没有 `hacs.json` 文件的自定义仓库会保持安装状态，但 Marketplace 无法更新它。
- 您的自定义仓库和更新实体会连同其名称、区域和标签一起迁移。
- HACS 集成及其文件会被移除。
- 指向 `/hacs` 的书签会打开 Marketplace。
- 如果您使用过 [HACS-China](https://github.com/hacs-china)，Marketplace 会将[非官方中国中继](#download-source)设为下载源。其共享池中的 GitHub 令牌会被移除。您自己的 GitHub 连接会被保留。

以下 HACS 功能和路径在 Marketplace 中有所变化：

- **AppDaemon 应用和 Python 脚本**不再被管理。它们的文件保留在原处并继续工作，但不再从 Marketplace 接收更新。修复项会告知您涉及哪些内容。
- **仪表盘资源**现在从 `/local/community/` 提供。旧的 `/hacsfiles/` 路径仍然有效。如果您在 YAML 中配置了资源，修复项会提醒您将其更改为新路径。
- **HACS 选项**（包括侧边栏标题和图标）不可用。Marketplace 位于 **设置** 下，并显示所有内容类型。

### 对自动化、模板和自定义工具的更改

更新实体保留其实体 ID，因此使用它们的自动化和仪表盘继续工作。对 HACS 本身的引用会发生变化：

- **模板**：通过 HACS 集成查找实体的模板必须改用 Marketplace 集成名称。使用 `integration_entities('hacs')` 的模板将找不到任何内容。请改用 `integration_entities('marketplace')`。
- **更新后重启**：HACS 将重启信息存储在其更新实体的 `release_summary` 属性中。Marketplace 改为在{% my repairs title="**设置** > **系统** > **修复**" %}下创建修复项。该属性保持为空。
- **用于自定义工具的 WebSocket API**：调用 HACS `hacs/` 命令（例如 `hacs/repositories/list`）的工具会收到未知命令。Marketplace 在 `marketplace/` 下提供自己的命令，命令格式不同。
- **链接和图标**：指向 HACS 集成页面的链接以及仪表盘上的 `hacs:hacs` 图标，现在会指向并显示 Marketplace。
- **使用 HACS 数据的自定义集成**：在更新后 Home Assistant 首次启动时，HACS 会被移除。读取 `.storage` 中 `hacs.*` 文件、使用 `hass.data["hacs"]` 或监听 `hacs_dispatch_*` 信号的自定义集成将无法再找到该数据。Marketplace 更新实体提供相同的已安装版本和最新版本信息。

## 禁用 Marketplace

如果您不想使用 Marketplace，可以将其禁用。前往{% my integration domain="marketplace" title="**设置** > **设备与服务** > **Marketplace**" %}。打开 **Marketplace** 集成条目的三点{% icon "mdi:dots-vertical" %}菜单，然后选择 **禁用**。

在 Marketplace 被禁用期间，已安装的 Marketplace 内容继续工作，但不再接收更新。删除集成条目不会禁用 Marketplace。Home Assistant 会在下次启动时重新设置它。

## 故障排除

### Marketplace 不可用

Marketplace 在恢复模式下不会加载。如果 Marketplace 无法启动，也会显示此消息。详情请查看 Home Assistant 日志。

### 达到 GitHub 限额

没有 GitHub 连接时，Marketplace 与您互联网连接上的其他设备共享 GitHub 的每小时请求限额。请等待限额重置后重试，或[连接 GitHub](#connecting-github) 以获得更高的限额。

### 仓库已从目录中移除

目录有时会移除某个仓库，例如其作者不再维护它时。当这种情况发生在已安装的内容上时，{% my repairs title="**设置** > **系统** > **修复**" %}下的修复项会告知您原因。已安装的内容继续工作，但不再接收更新。如果您不再使用它，请将其卸载。

### 仓库因存在严重问题而被移除

极少数情况下，某个仓库可能有害，例如某次更新会删除数据或出现意外行为。此时目录会将其标记为严重。如果您安装了该仓库，Marketplace 会立即将其卸载并重启 Home Assistant。

修复项会说明移除了哪个仓库以及原因，并提供指向更多信息的链接。检查使用该仓库的任何自动化、仪表盘或其他 Home Assistant 功能，然后确认该修复项。

### 您安装的内容无法工作

Marketplace 安装项目作者发布的内容，但不为该内容提供支持。打开仓库页面并选择 **问题跟踪器**，向项目作者报告问题。Home Assistant 项目无法帮助解决社区内容中的问题。

如果安装失败，Marketplace 会显示原因。详情请查看 Home Assistant 日志。
