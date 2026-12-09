---
title: "configuration.yaml 文件"
description: "Home Assistant 中 configuration.yaml 文件的工作方式：何时需要它、在哪里找到它，以及如何安全地编辑它。"
related:
  - docs: /docs/configuration/yaml/
    title: YAML 语法
  - docs: /docs/configuration/secrets
    title: 在 `secrets.yaml` 文件中存储凭据
  - docs: /common-tasks/general/backups/
    title: 创建和恢复备份
  - docs: /docs/tools/dev-tools/#reloading-the-yaml-configuration
    title: 从工具重新加载 YAML 配置
  - docs: /common-tasks/os/#configuring-access-to-files
    title: 在操作系统上配置文件访问
  - docs: /docs/configuration/troubleshooting/
    title: 配置故障排除
---

虽然您可以在用户界面中配置 Home Assistant 的大部分内容，但仍有少数集成和高级用户功能需要在 `configuration.yaml` 文件中添加几行内容。本页面将解释该文件的工作方式，以便您在需要时使用它。

<p class='img'>
<img src='/home-assistant/images/docs/configuration/config-yaml_via-file-editor.png' alt='Screenshot of an example of a configuration.yaml file, accessed using the File editor app on a Home Assistant Operating System installation.'>
在 Home Assistant Operating System 安装上使用 File editor 应用访问 configuration.yaml 文件的示例。
</p>

## 编辑 `configuration.yaml`

如何编辑 `configuration.yaml` 文件取决于您的编辑器偏好以及安装 Home Assistant 时使用的[安装类型](/home-assistant/installation/#about-installation-types)。请按照以下步骤操作：

1. [设置文件访问权限并准备编辑器](#set-up-file-access-and-prepare-an-editor)。
2. [找到配置目录](#find-the-configuration-directory)。
3. [编辑 `configuration.yaml` 文件](#edit-the-configuration-file)。
4. 保存更改并[重新加载配置](#reloading-the-configuration-to-apply-changes)以应用更改。

### 设置文件访问权限并准备编辑器

在编辑文件之前，您需要了解如何访问 Home Assistant 中的文件并设置编辑器。
文件访问取决于您的[安装类型](/home-assistant/installation/#about-installation-types)。例如，如果您使用 {% term "Home Assistant Operating System" %}，可以使用编辑器应用。如果您使用 {% term "Home Assistant Container" %}，则无法使用应用。

要在 Home Assistant Operating System 上设置文件访问权限，请按照以下步骤操作：

- 如果您不确定选择哪个选项，请安装 [file editor 应用](/home-assistant/common-tasks/os/#installing-and-using-the-file-editor-app)。
  - 或者，使用 [Studio Code Server 应用](/home-assistant/common-tasks/os/#installing-and-using-the-studio-code-server-app)。该编辑器提供实时语法检查和多种 Home Assistant 实体（entity）的自动填充功能，但看起来比 file editor 更复杂。
  - 如果您更倾向于使用计算机上的文件编辑器，请使用 [Samba 应用](/home-assistant/common-tasks/os/#installing-and-using-the-samba-share-app)。

### 查找配置目录

1. 要查找配置目录的路径，请前往 {% my system_health title="**Settings** > **System** > **Repairs**" %}。
   - 选择三点菜单，然后选择 **System information**。

    ![Show system information option](/home-assistant/images/screenshots/System_information_menu.png)

2. 找到 **Configuration directory** 的位置。

    ![Screenshot showing the top of the system information panel](/home-assistant/images/screenshots/system_information.png)
   - 除非您更改了文件结构，否则默认位置如下：     - 
     - {% term "Home Assistant Operating System" %}：`configuration.yaml` 位于安装的 `/config` 文件夹中。
     - {% term "Home Assistant Container" %}：`configuration.yaml` 位于您挂载到容器中的 config 文件夹中。

### 编辑配置文件

找到 config 文件夹后，您就可以编辑 `configuration.yaml` 文件了。如何编辑该文件取决于您在步骤 1 中设置的编辑器：

- **如果您使用的是 File editor 应用**：打开该应用，在左侧的文件浏览器中导航到 `/config` 文件夹，然后选择 `configuration.yaml` 文件以在编辑器中打开它。
- **如果您使用的是 Studio Code Server 应用**：打开该应用，使用左侧的文件资源管理器导航到 `configuration.yaml` 文件，然后选择它以在编辑器中打开。
- **如果您使用 Samba 访问文件**：导航到计算机上的共享文件夹，找到 `configuration.yaml` 文件，并使用您喜欢的文本编辑器（如 [Notepad++](https://notepad-plus-plus.org/) 或 [Visual Studio Code](https://code.visualstudio.com/)）打开它。

{% note %}

如果您看过任何关于使用 `configuration.yaml` 设置 Home Assistant 的视频（尤其是较旧的视频），您可能会注意到您的默认配置文件比视频中显示的要小得多。不必担心，您没有做错任何事。那些旧视频中显示的默认配置文件中的许多项目，现在已包含在您配置文件中看到的 `default_config:` 行中。有关该行中包含内容的更多信息，请参阅 [default config 集成](/home-assistant/integrations/default_config/)。

{% endnote %}

## 验证配置

更改配置或自动化（automation）文件后，您可以检查配置是否有效。当您重新加载配置或重启 Home Assistant 时，也会自动进行配置检查。

运行配置检查的方法取决于您的[安装类型](/home-assistant/installation/#about-installation-types)。请查看适用于您安装类型的常见任务：

- [Operating System 上的配置检查](/home-assistant/common-tasks/os/#configuration-check)
- [Container 上的配置检查](/home-assistant/common-tasks/container/#configuration-check)

## 重新加载配置以应用更改

更改 `configuration.yaml` 或其他 YAML 文件后，需要应用这些更改。大多数更改只需快速重新加载即可生效，无需重启。有些更改则需要重启，例如，首次在 YAML 中添加集成（integration）时。

有关具体步骤，请参阅[重新加载 YAML 配置](/home-assistant/common-tasks/general/restarting/#reloading-the-yaml-configuration)和[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。

## 配置故障排除

如果您在配置 Home Assistant 时遇到问题，请参阅[配置故障排除页面](/home-assistant/docs/configuration/troubleshooting/)。
