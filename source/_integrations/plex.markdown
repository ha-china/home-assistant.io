---
description: 将 Plex 集成到 Home Assistant 的说明。
featured: true
ha_release: 0.7.4
ha_domain: plex
---

**Plex Media Server** {% term integration %} 允许您将 Home Assistant 连接到 [Plex Media Server](https://plex.tv)。配置完成后，正在播放的 [Plex 客户端](https://www.plex.tv/apps-devices/) 会作为[媒体播放器](/home-assistant/integrations/media_player/)显示，并通过 Home Assistant 中的[传感器](/home-assistant/integrations/sensor/)报告播放状态和媒体库大小。媒体播放器允许您控制媒体播放并查看当前正在播放的项目。

在关联的 [Sonos](/home-assistant/integrations/sonos/) 扬声器上直接播放音乐的支持，请参见 [Sonos 播放](#sonos-playback) 部分。

目前 Home Assistant 支持以下设备类型：

- [传感器](#sensor)
- [按钮](#button)
- [更新](#update)
- [媒体播放器](#media-player)

如果 Plex 服务器已通过[认领界面](https://plex.tv/claim)被某个 Plex 账户认领，Home Assistant 将需要身份验证才能连接。

{% include integrations/config_flow.md %}

在设置过程中，您需要以服务器管理员身份登录。该集成会检查连接到您的 Plex 服务器的所有可能方式，即本地或公共地址、HTTP 或 HTTPS、通过 IP 或使用 `plex.direct` 的子域名，或者在所有其他方法都失败时使用 Plex 中继。集成会优先选择本地而非公共、安全而非不安全，按此顺序。所选地址显示在集成页面的 Plex 卡片上。

如果您的路由器启用了 DNS 重绑定保护，连接到本地 `plex.direct` 主机名可能会失败（参见 [Plex 文档](https://support.plex.tv/articles/206225077-how-to-use-secure-server-connections/#dnsrebinding)）。为避免此问题，请按照文档链接中的说明配置路由器，允许对 `plex.direct` 进行 DNS 重绑定。

### 集成选项

提供了多个选项来调整 `media_player` 实体的行为。可以在集成页面的 **Plex** > **选项** 中进行更改。

**使用剧集图片**：显示电视剧集图片而不是电视节目图片。

**受监控的用户**：有权访问 Plex 服务器的账户列表。只有选中的用户才会创建 `media_player` 实体。

**忽略新的受管/共享用户**：启用后将忽略被授予服务器访问权限的新 Plex 账户。

**忽略 Plex Web 客户端**：不为 Plex Web 客户端创建 `media_player` 实体。

### 手动配置

或者，您可以在配置 Plex 集成时选择“手动配置 Plex 服务器”来手动配置 Plex 服务器连接。这将允许您指定服务器连接选项，这些选项将在设置完成前进行验证。可用选项如下所述：

**主机**：您的 Plex 服务器的 IP 地址或主机名。如果提供了“Token”则为可选。

**端口**：您的 Plex 服务器的端口。

**使用 SSL**：使用 HTTPS 连接到 Plex 服务器。

**验证 SSL 证书**：验证您的 Plex 服务器的 SSL 证书。在使用 IP 连接或使用自签名证书时可能会用到。

**Token**：您的 Plex 服务器的有效授权令牌。如果在不提供“主机”的情况下提供，将从 Plex 获取连接 URL。

## 传感器

活动传感器提供当前正在从 Plex 服务器观看媒体的用户数量。选择该传感器可查看活动用户和媒体流的详细信息。

媒体库传感器显示每个媒体库中的项目数量。根据媒体库的内容，传感器会在其属性中显示额外的详细信息。例如，电视节目的媒体库传感器将表示媒体库中剧集的总数，其属性还会报告所包含的节目数和季数。每个媒体库传感器还会提供最后添加的媒体项目（电影、专辑或剧集）以及显示其添加时间的时间戳。

除了项目数量外，每个媒体库传感器还会提供最后添加的媒体项目（电影、专辑或剧集）以及显示其添加时间的时间戳。

### 自动化：添加新媒体时通知

您可以使用媒体库传感器上的 `last_added_item` 属性，在添加新媒体时通知您。

要在 UI 中创建此自动化：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 选择 **创建自动化** > **创建新的自动化**。
3. 添加三个 **状态改变** 触发器：
   - **实体**：电影媒体库传感器，例如 `sensor.plex_library_movies`
   - **实体**：音乐媒体库传感器，例如 `sensor.plex_library_music`
   - **实体**：电视节目媒体库传感器，例如 `sensor.plex_library_tv_shows`
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择 **发送通知消息**。
   - **目标**：我的设备（`notify.my_device`）
6. 输入通知标题和消息。
7. 选择 **保存**。

{% details "新媒体通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when Plex adds new media"
  triggers:
    - trigger: state
      entity_id: sensor.plex_library_movies
      id: movie
    - trigger: state
      entity_id: sensor.plex_library_music
      id: album
    - trigger: state
      entity_id: sensor.plex_library_tv_shows
      id: episode
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "New {{ trigger.id }} added"
        message: "{{ trigger.to_state.attributes.last_added_item }}"
{% endexample %}

{% enddetails %}

{% important %}
媒体库传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，但可以在 Plex 集成页面上启用。启用传感器后，您可能需要向媒体库添加一个新项目，最后添加的媒体属性才会被填充。
{% endimportant %}

## 按钮

`button.scan_clients` 实体可用于发现新的可控制的 Plex 客户端。在控制 Plex 客户端应用程序的脚本或自动化中，如果底层设备必须先打开，则可能需要此功能。此按钮优于旧版的 `plex.scan_for_clients` 动作。

### 脚本：在电视上播放 Plex

您可以在脚本中使用扫描客户端按钮，该脚本会在电视上打开 Plex，扫描 Plex 客户端，然后开始播放。

要在 UI 中创建此脚本：

1. 前往 {% my scripts title="**设置** > **自动化与场景**" %}。
2. 选择 **创建脚本**。
3. 为您的电视媒体播放器添加一个 **选择媒体播放器源** 动作，并选择 **Plex** 作为源。
4. 添加一个等待，直到电视媒体播放器打开。
5. 为 Plex 扫描客户端按钮添加一个 **按下按钮** 动作。
   - **目标**：扫描客户端 Plex（`button.scan_clients_plex`）
6. 添加一个等待模板，检查 Plex 媒体播放器是否可用。
7. 为 Plex 媒体播放器添加一个 **播放指定媒体** 动作。
   - **目标**：Plex 智能电视（`media_player.plex_smart_tv`）
8. 选择 **保存**。

{% details "在电视上播放 Plex 的 YAML 示例" %}

{% example %}
script: |
  play_plex_on_tv:
    sequence:
      - action: media_player.select_source
        target:
          entity_id: media_player.smart_tv
        data:
          source: "Plex"
      - wait_for_trigger:
          - trigger: state
            entity_id: media_player.smart_tv
            to: "on"
        timeout:
          seconds: 10
      - action: button.press
        target:
          entity_id: button.scan_clients_plex
      - wait_template: >-
          {{ not is_state('media_player.plex_smart_tv', 'unavailable') }}
        timeout: "00:00:10"
        continue_on_timeout: false
      - action: media_player.play_media
        target:
          entity_id: media_player.plex_smart_tv
        data:
          media_content_id: >
            {"library_name": "Movies", "title": "Zoolander"}
          media_content_type: movie
{% endexample %}

{% enddetails %}

## 更新

Plex Media Server 新版本的发布通知通过更新实体显示。并提供详细的发布说明。

对于某些安装类型（例如 Windows 和某些 NAS 设备），可以触发 Plex Media Server 的自动升级。

## 媒体播放器

Plex 媒体播放器平台将为每个已连接的客户端设备创建媒体播放器实体。这些实体将显示媒体信息、播放进度和播放控制（如果流媒体设备支持）。

默认情况下，Plex 集成将为 Plex 服务器上的所有本地、受管和共享用户创建媒体播放器实体。要自定义要监控的用户或客户端类型，请调整[集成选项](#integration-options)下描述的“*受监控的用户*”、“*忽略新的受管/共享用户*”和“*忽略 Plex Web 客户端*”选项。

### 在自动化中播放 Plex 媒体

要播放 Plex 服务器上托管的媒体，请使用[**播放指定媒体**](/home-assistant/actions/media_player.play_media/)动作，并选择您的 Plex 媒体播放器作为目标。您可以播放音乐、播放列表、电视剧集、电影以及来自 Plex 媒体库的搜索结果。

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他东西调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的内容。在 **按目标** 下，选择 Plex 媒体播放器。
6. 从该目标显示的动作中，选择 **播放指定媒体**。
7. 从媒体浏览器中选择媒体，或输入 **媒体内容 ID** 和 **媒体内容类型**。
8. 选择 **保存**。

`media_content_id` 值可以是一个标识要播放的 Plex 媒体的 JSON 载荷。该载荷可以包含以下常用搜索参数：

- `library_name`：要搜索的 Plex 媒体库。大多数搜索都需要。
- `shuffle`：打乱媒体的播放顺序。使用 `true` 启用。
- `resume`：如果可用，从上次部分观看的位置恢复播放。否则，从头开始播放。对于电视节目，播放从 Plex 中该节目的 On Deck 剧集开始。这是您正在观看的剧集，位于您停止的位置，或者是下一个未观看的剧集。如果该节目没有 On Deck 剧集，则从第一集开始播放。
- `offset`：以秒为单位的播放起始位置。
- `allow_multiple`：允许搜索中的多个匹配项，并将所有找到的项目加入播放队列。使用 `true` 启用。
- `username`：要使用的本地 Plex 用户账户。仅当 Plex 服务器有多个用户且您想为特定用户播放媒体时才需要。
- `continuous`：自动播放该系列的下一集。使用 `true` 启用。

搜索会尝试根据搜索中最具体的媒体类型来查找媒体类型。例如，使用 `artist.title` 和 `album.year` 的搜索会查找该艺术家在那一年发行的专辑。如果您添加 `track.title`，搜索则会查找曲目。要直接选择媒体类型，请添加 `libtype`，其值可以是：`movie`、`episode`、`season`、`show`、`track`、`album` 或 `artist`。

对于音乐，JSON 载荷可以包含 `artist_name`、`artist.title`、`album_name`、`album.title`、`track_name`、`track.title`、`track_number` 和 `track.index`。

对于播放列表，JSON 载荷可以包含 `playlist_name`。

对于电视剧集，JSON 载荷可以包含 `show_name`、`show.title`、`season_number`、`season.index`、`episode_number` 和 `episode.index`。

对于电影，JSON 载荷可以包含 `title`。

对于更具体的搜索，JSON 载荷还可以包含 Plex 支持的过滤器，例如 `actor`、`collection`、`contentRating`、`decade`、`director`、`genre`、`resolution`、`sort`、`unwatched` 和 `year`。某些搜索可能需要 `maxresults` 来将结果限制为单个项目。

更多搜索参数可在 [`plexapi` 库文档](https://python-plexapi.readthedocs.io/en/latest/modules/library.html#plexapi.library.LibrarySection.search)中找到。

{% important %}
必须使用令牌配置集成，播放命令才能生效。如果您使用 Plex 服务器的 **List of IP addresses and networks that are allowed without auth** 选项，请在该选项临时禁用的情况下配置集成。
{% endimportant %}

#### 动作：从 Plex 媒体库播放电影

此示例在 Plex 媒体播放器上播放 Plex 媒体库中的一部电影。

- **动作**：播放指定媒体
  - **目标**：Plex 播放器（`media_player.plex_player`）
  - **媒体内容类型**：movie
  - **媒体内容 ID**：`{"library_name": "Movies", "title": "Blade"}`

{% details "从 Plex 媒体库播放电影的 YAML 示例" %}

{% example %}
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.plex_player
  data:
    media_content_type: movie
    media_content_id: >
      {"library_name": "Movies", "title": "Blade"}
{% endexample %}

{% enddetails %}

#### 动作：从 Plex 媒体库播放随机电视剧集

此示例在 Plex 媒体播放器上播放 Plex 媒体库中的一个随机电视剧集。

- **动作**：播放指定媒体
  - **目标**：Plex 播放器（`media_player.plex_player`）
  - **媒体内容类型**：episode
  - **媒体内容 ID**：包含 `library_name`、`show_name` 和 `shuffle` 的 JSON 载荷

{% details "播放随机电视剧集的 YAML 示例" %}

{% example %}
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.plex_player
  data:
    media_content_type: episode
    media_content_id: >
      {
        "library_name": "Kids TV",
        "show_name": "Sesame Street",
        "shuffle": true
      }
{% endexample %}

{% enddetails %}

#### 动作：从 Plex 合集播放最早的未观看电影

此示例在 Plex 媒体播放器上播放 Plex 合集中最早的未观看电影。

- **动作**：播放指定媒体
  - **目标**：Plex 播放器（`media_player.plex_player`）
  - **媒体内容类型**：movie
  - **媒体内容 ID**：包含 `library_name`、`collection`、`unwatched`、`sort` 和 `maxresults` 的 JSON 载荷

{% details "播放最早的未观看电影的 YAML 示例" %}

{% example %}
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.plex_player
  data:
    media_content_type: movie
    media_content_id: >
      {
        "library_name": "Movies",
        "collection": "Back to the Future",
        "unwatched": true,
        "sort": "year:asc",
        "maxresults": 1
      }
{% endexample %}

{% enddetails %}

### 兼容性

| 客户端             | 限制                                       |
| ------------------ | ------------------------------------------ |
| 远程客户端         | 控制不可用                                 |
| Apple TV           | 无                                         |
| iOS                | 无                                         |
| NVidia Shield      | 无                                         |
| Plexamp            | 无（仅音乐播放）                           |
| Plex Desktop & Web | 控制不可用（截至 2022 年 6 月）            |
| Plex HTPC          | 无                                         |

## Sonos 播放

要将 Plex 音乐直接播放到 Sonos 扬声器，必须满足以下要求：

1. 您的 Plex 服务器已启用远程访问。
2. Sonos 扬声器已链接到您的 Plex 账户。有关设置说明，请参阅[使用 Plex 应用控制 Sonos 播放](https://support.plex.tv/articles/control-sonos-playback-with-a-plex-app/)。
3. 已配置 [Sonos](/home-assistant/integrations/sonos/) 集成。

调用[播放指定媒体](/home-assistant/actions/media_player.play_media/)动作，使用 Sonos 集成设备的 `entity_id`，并将 `media_content_type` 以 `plex://` 为前缀。有效的 `media_content_type` 值为 `music` 和 `playlist`。

### 动作：在 Sonos 扬声器上播放 Plex 曲目

此示例直接在 Sonos 扬声器上播放一首曲目。

- **动作**：播放指定媒体
  - **目标**：Sonos 扬声器（`media_player.sonos_speaker`）
  - **媒体内容类型**：`plex://music`
  - **媒体内容 ID**：包含 `library_name`、`artist_name`、`album_name` 和 `track_name` 的 JSON 载荷

{% details "在 Sonos 上播放 Plex 曲目的 YAML 示例" %}

{% example %}
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.sonos_speaker
  data:
    media_content_type: plex://music
    media_content_id: >
      {
        "library_name": "Music",
        "artist_name": "Adele",
        "album_name": "25",
        "track_name": "Hello"
      }
{% endexample %}

{% enddetails %}

### 动作：在 Sonos 扬声器上播放 Plex 播放列表

此示例直接在 Sonos 扬声器上播放一个 Plex 播放列表。

- **动作**：播放指定媒体
  - **目标**：Sonos 扬声器（`media_player.sonos_speaker`）
  - **媒体内容类型**：`plex://playlist`
  - **媒体内容 ID**：`{"playlist_name": "Party Mix"}`

{% details "在 Sonos 上播放 Plex 播放列表的 YAML 示例" %}

{% example %}
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.sonos_speaker
  data:
    media_content_type: plex://playlist
    media_content_id: >
      {"playlist_name": "Party Mix"}
{% endexample %}

{% enddetails %}

{% include integrations/actions.md %}

## 注意事项

- Plex 集成支持多个 Plex 服务器。可以在 {% my integrations title="**设置** > **设备与服务**" %} 下配置其他连接。
- 电影必须位于 Plex 媒体库的“Movies”部分下，才能正确显示“正在播放”状态。
