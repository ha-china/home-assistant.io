---
description: 有关如何使用 Home Assistant 访问媒体的说明。
ha_release: 0.115
ha_domain: media_source
ha_categories:
  - media_entertainment
related:
  - docs: /more-info/local-media/setup-media/
    title: 设置本地媒体源
  - docs: /more-info/local-media/add-media/
    title: 将您的媒体添加到 Home Assistant
  - docs: /integrations/media_player/
    title: 媒体播放器
  - docs: /actions/media_player.play_media/
    title: 播放指定媒体动作
  - docs: /integrations/radio_browser/
    title: Radio Browser
  - docs: /integrations/homeassistant/#media_dirs
    title: 媒体目录配置
---

**媒体源**（Media source）{% term integration %} 让各个集成能够与 Home Assistant 共享媒体。您可以在媒体浏览器中浏览这些媒体，并在支持的媒体播放器（如 Google Cast 设备）上播放。

## 配置

Home Assistant 会自动设置此集成。它是 `default_config` 的一部分，提供媒体的集成也会加载它。

如果您的配置没有使用 `default_config`，请将以下内容添加到您的 {% term "configuration.yaml" %} 中：

```yaml
media_source:
```

## 本地媒体

您自己的媒体文件位于您的媒体文件夹中。在 {% term "Home Assistant Operating System" %} 和 {% term "Home Assistant Container" %} 上，此文件夹默认为 `/media`。在媒体浏览器中，它显示为 **我的媒体**。

- 要设置该文件夹，请参阅[设置本地媒体源](/home-assistant/more-info/local-media/setup-media/)。
- 要添加文件，请参阅[将您的媒体添加到 Home Assistant](/home-assistant/more-info/local-media/add-media/)。

媒体文件夹中的文件仅对已登录 Home Assistant 的用户可用。这与 [`www` 文件夹](/home-assistant/integrations/http/#hosting-files)不同，后者的文件无需登录即可访问。

要链接到某个文件（例如在伴侣应用的通知中），请使用 `/media/local/` 加上文件的路径。如果您设置了其他媒体文件夹，请使用该文件夹的名称代替 `local`。

## 使用自定义或额外的媒体文件夹

您可以添加更多媒体文件夹，例如来自网络存储的文件夹。具体步骤请参阅[添加额外的媒体目录](/home-assistant/more-info/local-media/setup-media/#adding-additional-media-directories)。

## 浏览您的媒体

媒体浏览器会显示您自己的媒体，例如 `/media` 文件夹中的文件。它还会显示来自其他集成的媒体，例如来自 [Radio Browser](/home-assistant/integrations/radio_browser/) 的电台。要添加您自己的文件，请参阅[将您的媒体添加到 Home Assistant](/home-assistant/more-info/local-media/add-media/)。

1. 在侧边栏中，前往 {% my media_browser title="**媒体**" %}。
2. 在右下角，打开播放器列表，并选择您想在哪里打开媒体。媒体浏览器列出的内容取决于播放器：
   - 要查看所有媒体，并在浏览器中查看或播放，请选择 **Web 浏览器**。
   - 要在媒体播放器（如 Sonos 音箱）上播放媒体，请选择该播放器。此时媒体浏览器只会列出该播放器可以播放的内容，例如音频文件和播放器的收藏。
   - 如果某个播放器不在列表中或显示为灰色，请参阅[故障排除](#troubleshooting)。
3. 选择一个媒体源，例如 **我的媒体**，然后打开一个文件夹浏览其中的文件。
4. 选择一个项目即可查看或播放它。

## 从媒体源播放媒体

在自动化或脚本中，使用[**播放指定媒体**](/home-assistant/actions/media_player.play_media/)动作。在 **媒体** 下，选择 **选择媒体**，然后在媒体浏览器中选择文件。

在 YAML 中，使用其媒体源 ID 来引用文件：`media-source://media_source/<media_dir>/<path>`。默认的 `media_dir` 是 `local`。例如：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.living_room_tv
data:
  media_content_type: "video/mp4"
  media_content_id: "media-source://media_source/local/videos/favorites/holiday.mp4"
```

{% note %}
Home Assistant 不会转换媒体文件。您的媒体播放器或 Web 浏览器必须支持该文件的格式。Web 浏览器和 Google Cast 媒体播放器仅支持少数几种视频格式。如果视频无法播放，请查看您的媒体播放器或 Web 浏览器的文档，了解其支持的格式。
{% endnote %}

### 从媒体浏览器识别媒体源

要在 YAML 中使用某个文件，您需要它的媒体源 ID。最简单的查找方法是在 UI 中选择该文件，然后查看 YAML。

1. 前往 {% my tools_actions title="**设置** > **工具** > **动作**" %}。
2. 在 **动作** 下拉列表中，选择 **播放指定媒体**。
3. 选择 **添加目标**，并选择一个支持浏览媒体的媒体播放器。
4. 在 **媒体** 下，选择 **选择媒体**，然后在媒体浏览器中选择该文件。
5. 选择 **YAML 模式**。
   - 结果：YAML 会在 `media_content_id` 下显示该文件的媒体源 ID。例如，`media-source://media_source/local/NAS_Media/my-music.mp3`。

## 故障排除

### 症状：某个播放器不在播放器列表中

您想在媒体播放器（如音箱）上打开媒体，但该播放器没有出现在媒体浏览器右下角的播放器列表中。

#### 描述

播放器列表首先显示 **Web 浏览器**。之后，它只显示允许 Home Assistant 浏览其媒体的媒体播放器。播放器是否支持此功能取决于其集成。该列表还会省略实体被隐藏或已禁用的播放器。

#### 解决方法

检查该播放器属于以下哪种情况：

- 播放器的实体被隐藏了。
  - 要重新显示它，请在其设置中打开 **可见**。具体步骤请参阅[隐藏实体](/home-assistant/docs/configuration/customizing-entities/#hiding-an-entity)。
- 播放器的实体被禁用了。
  - 要启用它，请参阅[禁用或启用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- 播放器可见且已启用，但仍然不在列表中。
  - 该播放器不支持浏览其媒体。您仍然可以在其上播放媒体，例如使用[**播放指定媒体**](/home-assistant/actions/media_player.play_media/)动作。

### 症状：某个播放器在播放器列表中显示为灰色

播放器在播放器列表中，但显示为灰色，无法选择。

#### 描述

该播放器不可用。Home Assistant 目前无法连接到它。例如，音箱被拔掉了电源，或者失去了网络连接。

#### 解决方法

1. 检查播放器是否已开机并连接到您的网络。
   - 结果：当播放器恢复可用后，您就可以在列表中选择它了。
2. 如果播放器仍然不可用，请查看其集成文档中的故障排除部分。
