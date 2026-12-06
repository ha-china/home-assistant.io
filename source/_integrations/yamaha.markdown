---
description: 将 Yamaha 网络接收机集成到 Home Assistant 的说明。
ha_release: 0.16
ha_domain: yamaha
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Yamaha 网络接收机**{% term integration %}集成（integration）允许你从 Home Assistant 控制 [Yamaha 网络接收机](https://usa.yamaha.com/products/audio-visual/av-receivers-amps/rx)。

支持的设备：

- [HTR-4065](https://www.yamaha.com/cchtr4065/)
- [RX-V473](https://ca.yamaha.com/en/products/audio_visual/av_receivers_amps/rx-v473/specs.html)
- [RX-V573](https://ca.yamaha.com/en/products/audio_visual/av_receivers_amps/rx-v573/specs.html)
- [RX-V585](https://ca.yamaha.com/en/products/audio_visual/av_receivers_amps/rx-v585_u/specs.html)
- [RX-V673](https://ca.yamaha.com/en/products/audio_visual/av_receivers_amps/rx-v673/specs.html)
- [RX-V685](https://ca.yamaha.com/en/products/audio_visual/av_receivers_amps/rx-v685_u/specs.html)
- [RX-V773](https://ca.yamaha.com/en/products/audio_visual/av_receivers_amps/rx-v773/specs.html)
- [RX-V3067](https://ca.yamaha.com/en/products/audio_visual/av_receivers_amps/rx-v3067/specs.html)
- 以及更多

要将 Yamaha 网络接收机添加到你的安装中，请在你的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
  - platform: yamaha
```
你**必须**在接收机上启用网络待机（network standby）功能，否则如果接收机处于关闭状态，Home Assistant 的启动将会挂起。
{% configuration %}
name:
  description: 设备名称。此设置会覆盖设备返回的默认名称（通常是型号）。
  required: false
  type: string
host:
  description: 设备的 IP 地址或主机名。
  required: false
  type: string
source_ignore:
  description: 要在前端隐藏的音源列表。
  required: false
  type: list
source_names:
  description: 将 AVR 内部音源名称映射为自定义名称，例如可将 `HDMI1` 重命名为 `ChromeCast`。
  required: false
  type: list
zone_ignore:
  description: 要在前端隐藏的区域列表。
  required: false
  type: list
zone_names:
  description: 将区域名称映射为自定义名称，例如可将 `Main_Zone` 重命名为 `Family Room`。
  required: false
  type: list
{% endconfiguration %}

### 支持的操作

- Yamaha 创建的媒体播放器支持开关机、静音、
  音量控制和音源选择。对于支持播放控制的音源，
  还可以使用播放和停止等播放控制功能。
- `play_media` 动作仅对 `NET RADIO` 音源实现。
  `media_id` 是一个以 `>` 分隔的字符串，表示 vtuner 服务上的菜单路径。
  例如 `Bookmarks>Internet>WAMC 90.3 FM`。
  MusicCast 设备使用路径 `Radio>Favorites>WAMC 90.3 FM`。

### 配置示例

完整的配置示例如下所示：
```yaml
# Example configuration.yaml entry
media_player:
  - platform: yamaha
    host: 192.168.0.10
    source_ignore:
      - "AUX"
      - "HDMI6"
    source_names:
      HDMI1: "ChromeCast"
      AV4: "Vinyl"
    zone_ignore:
      - "Zone_2"
    zone_names:
      Main_Zone: "Family Room"
```

### `play_media` 脚本示例

`play_media` 功能可以轻松地在脚本中使用，以构建媒体
播放器预设。在脚本中使用时，该序列还允许你
为每个音源设置音量。

```yaml
# Example play_media script
#
# This is for an environment where Zone 2 of the receiver named
# `Living Room Stereo` drives outdoor speakers on the porch.
script:
 rp_porch:
    alias: "Radio Paradise Porch"
    sequence:
      - action: media_player.turn_on
        target:
          entity_id: media_player.living_room_stereo_zone_2
      - action: media_player.volume_set
        target:
          entity_id: media_player.living_room_stereo_zone_2
        data:
          volume_level: 0.48
      - action: media_player.play_media
        target:
          entity_id: media_player.living_room_stereo_zone_2
        data:
          media_content_type: "NET RADIO"
          media_content_id: "Bookmarks>Internet>Radio Paradise"

```

{% include integrations/actions.md %}
