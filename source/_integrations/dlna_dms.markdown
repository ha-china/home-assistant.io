---
description: 有关如何使用 Home Assistant 访问存储在 DLNA DMS 设备上的媒体的说明。
ha_release: 2022.3
ha_domain: dlna_dms
---

**DLNA 数字媒体服务器** {% term integration %} 允许您浏览并播放来自 [DLNA 数字媒体服务器](https://www.dlna.org/) 的媒体。已配置的 DMS 设备可作为 [媒体源](/home-assistant/integrations/media_source/) 使用，并可在媒体面板中浏览。

{% include integrations/config_flow.md %}

## 重命名

DMS 设备的名称/标题与配置条目的标题相同。可以在“集成”配置页面上，通过三点菜单 {% icon "mdi:dots-vertical" %} 进行更改。

## 媒体源 URI

DLNA DMS 的媒体源 URI 形如 `media-source://dlna_dms/<source_id>/<media_identifier>`。

其中 `<source_id>` 是 DMS 设备名称的 slug 化形式。例如，“DLNA Server” 会变为 “dlna_server”。如果多个 DMS 设备具有相同的名称，其中一些设备的末尾会追加一个下划线和唯一编号，例如 “server”、“server_1” 或 “server_2”。

`<media_identifier>` 可以是以下三种形式之一：

- `path/to/file` 或 `/path/to/file`：通过内容目录的斜杠分隔路径。这必须指向一个唯一的媒体项。
- `:ObjectID`：冒号后跟服务器为对象分配的 ID。
- `?query`：问号后跟要搜索的查询字符串，语法请参见 [DLNA ContentDirectory SearchCriteria](https://openconnectivity.org/wp-content/uploads/2015/11/UPnP-av-ContentDirectory-v4-Service.pdf)（第 65 页的第 5.3.16 节 “A_ARG_TYPE_SearchCriteria” 以及第 269 页的第 D.5 节 “Searching”）。将使用找到的第一个结果。

浏览时生成的 URI 将采用上述 Object ID 形式。不过，这三种形式都可用于 [media_player.play_media](/home-assistant/integrations/media_player/#action-media_playerplay_media) 动作。

### 示例

使用路径 URI：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.living_room_tv
data:
  media_content_id: "media-source://dlna_dms/my_server/videos/favourites/Epic Sax Guy 10 Hours.mp4"
```

使用查询 URI：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.living_room_tv
data:
  media_content_id: 'media-source://dlna_dms/my_server/?dc:title="Big Buck Bunny"'
```

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
