---
description: 将 Music Assistant 集成到 Home Assistant 的说明。
featured: true
ha_release: 2024.12
ha_domain: music_assistant
---

**Music Assistant**（MA）{% term integration %} 允许你将 Home Assistant 连接到 [Music Assistant Server](https://www.music-assistant.io/)。配置完成后，所有 [MA 播放器](https://www.music-assistant.io/player-support/) 都会显示为 Home Assistant 的[媒体播放器实体](/home-assistant/integrations/media_player/)。媒体播放器可以让你控制媒体播放并查看当前正在播放的项目。

## 前提条件

此集成会连接到 Music Assistant 服务器。

- 如果你运行 {% term "Home Assistant Operating System" %}，则无需做任何准备。Home Assistant 可以在设置过程中为你安装并启动官方的 Music Assistant 应用。
- 对于其他安装类型，或者如果你想在别处运行 Music Assistant 服务器，请确保你已有一个正在运行的 Music Assistant 服务器。相关说明请参阅 [Music Assistant 文档](https://www.music-assistant.io/installation/)。

{% include integrations/config_flow.md %}

### 使用 Music Assistant 应用进行设置

如果你运行 {% term "Home Assistant Operating System" %}，设置过程会询问你是否要使用官方的 Music Assistant 应用。

1. 保持选中 **Use the official Music Assistant app**，然后选择 **Submit**。
   - 如果该应用尚未安装，Home Assistant 会安装它。这可能需要几分钟时间。
   - 如果该应用未在运行，Home Assistant 会启动它。
2. 如果这是全新的 Music Assistant 安装，Music Assistant 将在新的浏览器标签页中打开。在那里完成其初始设置。
   - Music Assistant 设置完成后，Home Assistant 会自动继续。

如果你已经以其他方式运行 Music Assistant，例如在另一个应用中、在你自己的容器中或在另一台机器上，请取消勾选 **Use the official Music Assistant app** 复选框。然后你可以手动输入 Music Assistant 服务器的 URL。

### 手动配置

在正常情况下，Home Assistant 会自动发现你正在运行的 Music Assistant 服务器。如果 Home Assistant 或 Music Assistant 的设置有特殊之处（例如，Music Assistant 服务器作为远程 Docker 容器运行），或者自动发现不起作用，你可以手动指定 Music Assistant 服务器的 URL。

## 支持的功能

目前支持以下 Home Assistant 平台：

- [媒体播放器](#media-player-entities)
- [仪表盘显示](#dashboards)
- [按钮](#favorite-current-song-button)
- [开关](#queue-settings)

根据播放器提供方的不同，还支持其他平台：[Number、Select、Sensor、Switch、Text](#player-options)。


Music Assistant 播放器实体支持所有 Home Assistant [媒体播放器控制动作](/home-assistant/integrations/media_player/#media-control-actions)。仪表盘显示实体仅支持媒体播放、媒体浏览和关闭。

如果使用 `media_player.play_media`，请注意 `media_content_id` 载荷可以是以下任意一种：

- 曲目、艺术家或专辑的名称。例如 `Queen`。
- 曲目或专辑加上艺术家的名称。例如 `Queen - Innuendo`。
- 流媒体提供方的 URI。例如 `spotify://artist/12345`。
- 流媒体提供方的 URL。例如 `https://open.spotify.com/track/31cWPvM99ZHxMl3mdgiw4I`。

`media_player.play_media` 动作会以发出请求的 Home Assistant 用户身份运行（如果其用户名与某个 Music Assistant 用户匹配）。这会影响播放日志条目以及为该用户配置的任何提供方过滤。`media_player.play_media` 动作不允许你选择用户，因此如果你从脚本或自动化中调用它并希望将请求归属于特定用户，请改用 Music Assistant 的 [Play media](/home-assistant/actions/music_assistant.play_media/) 动作并设置其 **Username** 字段。

如果使用 `media_player.browse_media`，则 `media_content_id` 载荷必须是 `library://artist/1`、`library://album/20` 或 `spotify://album/5zj4Ej0FrlJQaSo0d6cttH` 形式的 URI。URI 所指的项目类型必须是专辑或艺术家。

例如，这些 URI 可以从 [Get library items](/home-assistant/actions/music_assistant.get_library/) 或 [Search Music Assistant](/home-assistant/actions/music_assistant.search/) 动作的输出中获取，也可以从 Home Assistant 的 `media_player.browse_media` 动作中获取。

流媒体提供方的 URL 可以从该提供方的网页界面获取。

### 媒体播放器实体

Music Assistant 集成为 MA 中所有可用的播放器和分组创建媒体播放器实体，包括从 Home Assistant 导入的那些。这是提供 Music Assistant 全部功能所必需的。这些完整功能包括将正在播放的音乐队列从一个播放器转移到另一个播放器、在播报期间自动暂停播放，以及更丰富的媒体选择选项。这些实体会显示媒体信息、播放进度和播放控制。

### 仪表盘

Music Assistant 可以在显示设备上显示仪表盘，例如派对队列或“正在播放”屏幕，这些设备可以是运行 Music Assistant receiver 的 Chromecast、Fully Kiosk 浏览器或 Apple TV。每个显示设备都会成为其自己的 Home Assistant 设备（“仪表盘显示”），并带有一个使用 `tv` 设备类别的媒体播放器实体。显示设备在其提供方运行期间会获得其实体，而当显示设备断开连接时，实体会变为 `unavailable`。在 Music Assistant 网页界面上打开的浏览器标签页不是显示设备。

要通过自动化或脚本显示仪表盘，请对该显示实体执行 `media_player.play_media` 动作。最简单的设置方法是在编辑器中添加该动作，并使用 **Pick media** 浏览到你想要的仪表盘。Home Assistant 会为你自动填入媒体内容 ID 和类型。

媒体内容类型始终为 `dashboard`。媒体内容 ID 为 `party`、`music_quiz`，或特定 Music Assistant 播放器的“正在播放”屏幕对应的 `now_playing/<player id>`。例如：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.kitchen_display
data:
  media_content_type: dashboard
  media_content_id: now_playing/<player id>
```

你也可以从实体的媒体浏览器中选择仪表盘。它会列出该显示设备支持的仪表盘，其中包含一个“正在播放”文件夹，用于选择要显示的 Music Assistant 播放器。

要再次隐藏仪表盘，请调用 `media_player.turn_off`。即使当前没有显示任何内容，或显示设备已断开连接，调用它也是安全的。

显示仪表盘时，实体的状态为 `playing`，媒体标题和图像为该仪表盘的名称和封面图。当没有显示任何内容时，它会恢复为 `idle`；如果显示设备断开连接，则会变为 `unavailable`。

显示未知或不受支持的仪表盘，或在没有播放器的情况下使用 `now_playing`，会返回明确的错误消息。

Music Assistant 动作（例如 **Play media**、**Play announcement**、**Transfer queue** 和 **Get queue**）仅适用于扬声器实体。要显示仪表盘，请使用上文所述的标准 `media_player.play_media` 动作。

此功能需要 Music Assistant 服务器版本 2.10 或更高版本。

### 收藏当前歌曲按钮

Music Assistant 集成为每个播放器创建一个按钮实体，用于收藏当前歌曲。按下此按钮（手动或通过自动化）会将当前歌曲添加到你的 Music Assistant 收藏夹中。这适用于本地存储的歌曲以及来自流媒体提供方的曲目。它也适用于远程内容，例如 Spotify Connect、AirPlay 或电台，只要外部来源提供艺术家和标题的组合（以及可选的专辑）即可。

### 队列设置

Music Assistant 集成为每个播放器的队列创建两个开关实体：

- **Crossfade**：将每首曲目的结尾淡入下一首的开头。
- **Autoplay**：当队列播完后继续播放相似的音乐。在开启重复播放时无法开启自动播放。

这些开关属于播放器自己的队列。当一个播放器与另一个播放器一起播放时，请在另一个播放器上更改它们。

这些实体需要 Music Assistant 服务器版本 2.11 或更高版本。

### 播放器选项

如果播放器提供方支持播放器选项，Music Assistant 集成会公开额外的实体。例如，你可能会有一个数字实体来调整媒体播放器的低音或高音值。请参阅[播放器文档](https://www.music-assistant.io/player-support/)以了解你的播放器是否支持此功能。

{% include integrations/actions.md %}

## 说明

- 添加到 Music Assistant 的任何 Home Assistant 播放器都会出现重复，因为会创建该播放器的 MA 版本。如果需要，可以隐藏原始的 HA 播放器。

## 支持的设备

此集成需要 Music Assistant 服务器版本 2.4 或更高版本。该集成可以连接以应用形式托管或在单独 Docker 容器中托管的 Music Assistant 服务器。

Music Assistant 原生支持[广泛的设备](https://www.music-assistant.io/player-support/)，也可以通过 [Home Assistant 提供方](https://www.music-assistant.io/player-support/home-assistant/)支持。安装 Home Assistant 提供方后，任何 Home Assistant 媒体播放器都可以作为播放器出现在 Music Assistant 中，从而受益于 Music Assistant 提供的高级播放功能。一般而言，如果有原生的 Music Assistant 提供方，则应通过该方法添加设备，而不是使用 Home Assistant 媒体播放器。与各提供方相关的限制在 [Music Assistant 文档](https://www.music-assistant.io/)中相应的播放器提供方页面上有说明。

## 已知限制

如果项目不在资料库中（例如，直接从 Spotify 选择的项目进行播放），`get_queue` 动作返回的数据将受到部分限制。诸如收藏状态、露骨内容状态、上次播放时间、播放次数和唱片封面 URL 等元数据仅适用于 MA 资料库中的项目。

电台模式仅适用于某些音乐提供方，如果尝试在未链接到这些提供方之一的项目上启用电台模式，将会显示错误。请查阅 [Music Assistant 文档](https://www.music-assistant.io/music-providers/#summary)以确定哪些提供方支持此功能。

## 故障排除

### 找不到 MA 动作

#### 症状：编辑器中未显示 Music Assistant 动作

在通过 GUI 设置脚本或自动化时，找不到任何 MA 动作。

##### 描述

这表示应用可能已安装，但集成尚未安装。

##### 解决方法

前往[配置部分](/home-assistant/integrations/music_assistant/#configuration)并安装该集成。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

删除集成后，前往 {% my supervisor_addon title="**Settings** > **Apps**" addon="music_assistant" %} 并从那里也移除 **Music Assistant** 应用（如果已安装）。
