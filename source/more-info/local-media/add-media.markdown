---
title: "将媒体添加到 Home Assistant"
description: "有关如何将媒体添加到 Home Assistant 的更多信息。"
related:
  - docs: /actions/media_player.play_media/
    title: 播放指定媒体动作
  - docs: /integrations/media_source/#identifying-a-media-source-from-the-media-browser
    title: 从媒体浏览器中识别媒体源
---

Home Assistant 内置了一个媒体浏览器，可用于浏览、查看和播放本地媒体文件。此功能在 {% term "Home Assistant Operating System" %} 和 {% term "Home Assistant Container" %} 上可用。您可以在侧边栏的 {% my media_browser title="**媒体** > **我的媒体**" %} 中找到它。有关浏览和播放媒体的更多信息，请参阅 [媒体源](/home-assistant/integrations/media_source/) 集成。

在 {% term "Home Assistant Operating System" %} 上，媒体文件夹会自动创建并可直接使用。在 {% term "Home Assistant Container" %} 上，您需要在启动容器时将一个卷挂载到 `/media`。

## 使用媒体浏览器添加媒体

您可以使用内置的媒体浏览器添加媒体文件。此方法适合一次上传少量文件。

您可以添加图片、视频和音频文件。每个文件最大为 20 MB。文件会放入您当前打开的文件夹中。此方法不支持创建文件夹。

### 前提条件

- 管理员权限。
- 在 {% term "Home Assistant Container" %} 上，需要一个[本地媒体文件夹][setup-media]。

### 使用媒体浏览器添加媒体

1. 前往 {% my media_browser title="**媒体** > **我的媒体**" %}。
2. 打开您想要添加文件的文件夹。
3. 在右上角，选择 {% icon "mdi:folder-edit" %} **管理**。
   - 结果：**媒体管理**对话框打开。
4. 选择 {% icon "mdi:upload" %} **添加媒体**，然后在您的设备上选择文件。
   - 结果：文件会显示在列表中。如果文件无法上传，Home Assistant 会显示 **Upload failed**（上传失败）及原因。
5. 如果您上传了错误的文件，可以[将其移除](#removing-media-using-the-media-browser)。

## 使用媒体浏览器移除媒体

您可以使用内置的媒体浏览器移除媒体文件。此方法适合一次删除少量文件。此方法不支持删除文件夹。如果文件夹中只包含其他文件夹，对话框会显示 **Folders cannot be managed via the UI.**（无法通过用户界面管理文件夹。）

### 前提条件

- 管理员权限。

### 使用媒体浏览器移除媒体

1. 前往 {% my media_browser title="**媒体** > **我的媒体**" %}。
2. 打开包含这些文件的文件夹。
3. 在右上角，选择 {% icon "mdi:folder-edit" %} **管理**。
4. 勾选您想要移除的每个文件的复选框。要选择所有文件，请选择 **全选**。
   - 结果：**添加媒体**按钮会变为带有文件数量的 **删除**按钮，例如 **Delete 2**（删除 2 个）。
5. 选择 **删除**按钮。
6. 选择 **确定**以确认。

## 在 Home Assistant OS 上使用网络文件共享添加媒体

如果您正在运行 {% term "Home Assistant Operating System" %}，可以使用 **Samba share** 应用进行批量文件传输。此方法适合使用电脑的文件资源管理器（File Explorer、macOS Finder 或 Linux 文件管理器）一次传输大文件或大量文件。

1. 要安装并使用 Samba share 应用，请按照[安装和使用 Samba share 应用](/home-assistant/common-tasks/os/#installing-and-using-the-samba-share-app)中的说明操作。
2. 设置完成后，您可以在文件资源管理器中通过拖放将媒体文件复制或移动到您的设备上。
3. 您还可以创建文件夹来整理您的媒体。

其他应用（如 **Terminal & SSH**）也可以访问媒体文件夹。

## 在 Home Assistant Container 上添加媒体

在 {% term "Home Assistant Container" %} 上，您的媒体文件夹是主机上的一个文件夹，在容器中挂载为 `/media`。在更新或重新创建容器时，该挂载会保留您的文件。您可以直接在主机上向此文件夹添加文件。此方法适合添加大量文件，或使用文件夹整理您的媒体。

### 前提条件

- Home Assistant Container 安装类型。
- 在 Home Assistant Container 上添加媒体文件之前，您需要在启动容器时将一个卷挂载到 `/media` 目录，以[设置本地媒体文件夹][setup-media]。此操作必须在容器启动时完成。

### 在 Home Assistant Container 上添加媒体

挂载卷之后，您可以直接向主机上的文件夹添加媒体文件。这使您可以直接访问文件系统来添加媒体文件并创建文件夹进行整理。

您的媒体会自动显示在 Home Assistant 媒体浏览器中。您可以通过以下方式管理文件：

- 使用[内置媒体浏览器](#adding-media-using-the-media-browser)。
- 在主机上直接访问文件系统。

[setup-media]: /more-info/local-media/setup-media
