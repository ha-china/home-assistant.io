---
description: 将 OwnTone 服务器集成到 Home Assistant 的说明。
ha_release: '0.110'
ha_domain: forked_daapd
---

**OwnTone** {% term integration %} 允许您从 Home Assistant 控制 [OwnTone（之前称为 forked-daapd）](https://github.com/owntone/owntone-server) 服务器。该集成可以控制 OwnTone 的输出（区域），支持有限的播放控制（播放/暂停、上一曲/下一曲）以及媒体信息支持。不支持播放列表操作。

## 要求

OwnTone 集成需要一个启用了 libwebsockets 的 OwnTone 服务器，版本 >= 27.0。

{% include integrations/config_flow.md %}

## 输出

OwnTone 集成设置完成后，输出将从服务器自动加载，并实时添加到 Home Assistant 中。

## 管道

由于 OwnTone 支持通过管道（pipe）播放音频输入，该集成支持将基本播放器控制（播放、暂停、下一曲、上一曲）直接转发到管道的源。目前仅支持管道源 librespot-java。要使用此功能，请将您的 OwnTone 服务器配置为自动启动管道，并将您的 librespot-java 管道命名为 "librespot-java"（通过名为 "librespot-java.metadata" 的元数据管道，还可以支持随附的元数据）。OwnTone 集成将在数据库中找到 librespot-java 管道，并将其设置为源。

## 播放列表

OwnTone 集成会将数据库中的播放列表视为源。可以在集成的配置选项中设置显示为源的播放列表数量。

## Spotify

OwnTone 集成支持通过 [Spotify 集成](/home-assistant/integrations/spotify) 进行媒体浏览。但是，要播放 Spotify 内容，您的 OwnTone 实例必须已登录 Spotify。这可以通过 OwnTone 自己的网页界面完成。更多详情，请参阅 [OwnTone 关于 Spotify 的说明](https://owntone.github.io/owntone-server/integrations/spotify/#spotify)。您应该为 OwnTone 服务器和 Home Assistant 的 [Spotify 集成](/home-assistant/integrations/spotify) 登录同一个 Spotify 账户。
