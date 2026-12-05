---
description: 将 Mediaroom 机顶盒集成到 Home Assistant 的说明。
ha_release: 0.63
ha_domain: mediaroom
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Mediaroom** {% term integration %} 集成允许您从 Home Assistant 控制 [Mediaroom](https://en.wikipedia.org/wiki/Ericsson_Mediaroom) 机顶盒（STB）。

要将 Mediaroom 机顶盒添加到您的安装中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
  - platform: mediaroom
```

{% configuration %}
  host:
    description: 设备的主机名或 IP 地址。
    required: false
    type: string
    default: 尝试自动发现您的设备。
  name:
    description: 在前端中显示的设备名称。
    required: false
    type: string
    default: Mediaroom STB
  optimistic:
    description: 如果集成无法确定机顶盒的状态，则视为机顶盒始终开启。
    required: false
    type: boolean
    default: false
{% endconfiguration %}

请注意，所有参数都是可选的，自动发现应该会为您完成所有配置。

#### 使用 Mediaroom 集成

该集成是为目前使用 Mediaroom 平台的葡萄牙电视运营商开发的，但也应该适用于其他可以通过 8082 端口上的套接字远程控制机顶盒的部署环境。

在大多数情况下（单个机顶盒），您只需设置 *platform*，自动发现会完成其余工作。

如果机顶盒与 Home Assistant 处于同一网段，它可以确定设备是开启还是关闭状态。否则，集成将无法确定机顶盒的状态，您需要添加 *optimistic* 配置变量。

## 示例


### 脚本示例

`play_media` 函数可以在脚本中用于切换频道：

```yaml
# Example play_media script to change channel
#
change_channel:
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.mediaroom_stb
      data:
        media_content_id: "{{ channel_number }}"
        media_content_type: "channel"
```

`play_media` 函数还可以用于在机顶盒上触发操作，例如打开视频俱乐部：

```yaml
# Example play_media script to trigger an action
#
press_button:
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.mediaroom_stb
      data:
        media_content_id: "{{ action }}"
        media_content_type: "mediaroom"
```

请查看[这里](https://github.com/dgomes/pymediaroom)了解可能的 media_content_id 列表。

### 包含 2 个机顶盒的配置示例

```yaml
# Example configuration.yaml entry for 2 STB
media_player:
  - platform: mediaroom
    host: 192.168.1.64
    name: Living Room STB
  - platform: mediaroom
    host: 192.168.1.65
    name: Bedroom STB
```
