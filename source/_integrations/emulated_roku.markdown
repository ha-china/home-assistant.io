---
description: 在 Home Assistant 中设置 Emulated Roku 的说明。
ha_release: 0.86
ha_domain: emulated_roku
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Emulated Roku** {% term integration %} 集成将一个模拟的 Roku API 集成到 Home Assistant 中，
这样 Harmony 遥控器和 Android 应用等就可以通过 Wi-Fi 连接到它，就像它是一台 Roku 播放器一样。
Home Assistant 会将按键和应用启动视为事件（Event），你可以将其用作自动化的触发器。
如果按键不够用，可以通过指定多个服务器条目来启动多个 Roku 服务器。

{% note %}

不支持 Windows，因为 Home Assistant 使用的 `ProactorEventLoop` 不支持 UDP 套接字。

{% endnote %}

{% caution %}

此 {% term integration %} 会在主机上打开一个未经身份验证的 API，允许本地网络上的任何设备
通过你创建的以模拟 Roku 作为触发器的自动化来访问你的 Home Assistant 实例。
建议使用带有 IP 白名单的代理。（将 `advertise_ip` 设置为代理的 IP 或 DNS 名称）

{% endcaution %}

{% include integrations/config_flow.md %}

## 手动配置

如果你想配置其他选项，可以在你的 {% term "`configuration.yaml`" %} 文件中添加以下条目。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
emulated_roku:
  servers:
    - name: Home Assistant
      listen_port: 8060
```

{% configuration %}
name:
  description: 将在 Harmony 中显示为序列号的 Roku 名称。
  required: true
  type: string
listen_port:
  description: Roku API 将运行的端口。可以是系统上任何空闲端口。
  required: true
  type: integer
host_ip:
  description: 你的 Home Assistant 安装所运行的 IP 地址。如果不指定此选项，集成将尝试自行确定 IP 地址。
  required: false
  type: string
advertise_ip:
  description: 如果你需要覆盖用于 UPnP 发现的 IP 地址或 DNS 名称。（例如，在 Docker 中使用网络隔离或使用代理时）
  required: false
  type: string
advertise_port:
  description: 如果你需要覆盖通告的 UPnP 端口。
  required: false
  type: integer
upnp_bind_multicast:
  description: 是否将 UPnP (SSDP) 监听器绑定到多播地址 (239.255.255.250)，还是绑定到上面指定的（单播）host_ip 地址（或自动确定的地址）。默认值为 true，这在大多数情况下都可以正常工作。在特殊情况下，例如在 FreeBSD 或 FreeNAS jail 中运行时，你可能需要禁用此选项。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

启动后，你可以检查模拟的 Roku 是否可以在 Home Assistant 实例的指定端口上访问（例如：`http://192.168.1.101:8060/`）。

## 事件

### 事件 `roku_command`

所有 Roku 命令都作为 `roku_command` 事件发送。

| 字段          | 描述                                                                                                  |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| `source_name` | 发送该事件的模拟 Roku 实例的名称。仅在使用多个实例过滤事件来源时需要。 |
| `type`        | 在 API 上调用的事件类型。                                                                            |
| `key`         | 当命令 `type` 为 `keypress`、`keyup` 或 `keydown` 时，表示被按下按键的代码。                                     |
| `app_id`      | 当命令 `type` 为 `launch` 时，表示被启动应用的 id。                                                         |

可用的按键代码 |
------------------- |
`Home`
`Rev`
`Fwd`
`Play`
`Select`
`Left`
`Right`
`Down`
`Up`
`Back`
`InstantReplay`
`Info`
`BackSpace`
`Search`
`Enter`
`PowerOff`

## 自动化

以下是一个自动化示例实现：
```yaml
# Example automation
- id: amp_volume_up
  alias: "Increase amplifier volume"
  triggers:
  - trigger: event
    event_type: roku_command
    event_data:
      source_name: Home Assistant
      type: keypress
      key: Fwd
  actions:
  - action: media_player.volume_up
    target:
      entity_id: media_player.amplifier
```

### 视频教程

这个全面的视频教程解释了事件在 Home Assistant 中是如何工作的，以及如何设置 Emulated Roku 以使用物理遥控器控制媒体播放器。

<lite-youtube videoid="nDHh1OjyuMA" videotitle="Event Triggers Unveiled: Control the Home Assistant Media Player with Your Remote Control!" posterquality="maxresdefault"></lite-youtube>

## 故障排除

如果你更改了通告的 IP 或端口，则必须在你的应用中重新添加模拟的 Roku。
使用 Harmony 时，一旦检测到设备不可达，应用应通过 UPnP 发现自动发现任何更改（如果 `name` 未更改）。
或者，你可以在应用中按下不可达设备遥控器上的某个按钮来触发“修复”页面，等待约 10 秒，然后点击“修复它”。

已知限制：
- 一些 Android 遥控器发送按键抬起/按下事件而不是按键事件。
- 除按键和应用启动之外的功能尚未实现。
- 应用 id 限制在 1-10 之间。（模拟的 API 会报告 10 个虚拟应用）
- Harmony 使用 UPnP 发现（配对后不再需要 UPnP），这在 Docker 中可能无法工作。你可以：
  - 临时将 Docker 更改为 host 网络模式，配对后再改回。
  - 在其他地方直接运行 emulated_roku 库中的 `advertise.py` 辅助脚本，并将其指向模拟的 Roku API。
- Harmony 无法启动应用，因为它使用红外（IR）而不是 Wi-Fi API，并且不会显示自定义的虚拟应用列表。
- 在 Harmony Hub Companion 遥控器上，无法将家庭控制按钮分配给模拟的 Roku，因为在 Harmony 中它们仅限于 Hue（可能还有其他 API）。
- Harmony 不会将添加的模拟 Roku 设备的名称设置为指定的 `name`。
