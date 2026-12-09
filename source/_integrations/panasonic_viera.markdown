---
description: 将 Panasonic Viera 电视与 Home Assistant 集成的说明。
ha_release: 0.17
ha_domain: panasonic_viera
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Panasonic Viera** {% term integration %} 集成允许您控制 Panasonic Viera 电视。

目前 Home Assistant 支持以下设备类型：

- 媒体播放器
- [遥控器](#remote)

{% include integrations/config_flow.md %}

如果您的电视需要配对，系统会提示您输入电视上显示的 PIN 码。

要让您的电视在关机状态下也能被开启或控制，请在设置中启用 `Powered On By Apps`（如果可用）：**Network > TV Remote App Settings**

## 手动配置

如果您更喜欢使用 YAML 来设置 Panasonic Viera 电视，仍然可以这样做。它还允许一些额外的设置。
要通过 YAML 启用该集成，请将其添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
panasonic_viera:
  host: YOUR_TV_IP
```

{% configuration %}
host:
  description: 您的 Panasonic Viera 电视的 IP 地址，例如 `192.168.1.10`。
  required: true
  type: string
name:
  description: 您希望为电视实体（entity）指定的名称。
  required: false
  default: Panasonic Viera TV
  type: string
port:
  description: 您的 Panasonic Viera 电视的端口号。
  required: false
  default: 55000
  type: integer
turn_on_action:
  description: 定义打开电视的动作（action）。如果未指定，将尝试向电视发送电源键信号。请注意，某些型号可能无法正常工作。
  required: false
  type: list
{% endconfiguration %}

当您重启 Home Assistant 时，请确保电视已开启并连接到您的本地网络。如果您的电视需要配对，您需要前往 **设置 > 设备与服务**，输入电视上显示的 PIN 码并完成设置。

### `turn_on_action` 示例

此示例设置了两台电视。每台电视都是一个独立的列表项，拥有各自的设置。客厅电视使用 `turn_on_action` 通过魔术 Wake on LAN 数据包来打开电视。此示例需要先设置 [Wake on LAN](/home-assistant/integrations/wake_on_lan) 集成。卧室电视没有 `turn_on_action`，因此会向其发送电源键信号。

```yaml
# Example configuration.yaml entry with two TVs and a Wake-on-LAN turn_on_action
panasonic_viera:
  - host: LIVING_ROOM_TV_IP
    name: Living Room TV
    turn_on_action:
      - action: wake_on_lan.send_magic_packet
        data:
          mac: "AA:BB:CC:DD:99:1A"
  - host: BEDROOM_TV_IP
    name: Bedroom TV
```

### `play_media` 脚本示例

`play_media` 函数可用于在电视网页浏览器中通过 URL 打开网页和其他媒体类型（图片、视频）。

```yaml
# Example play_media script
script:
  front_door_camera:
    alias: "Show who's at the door"
    sequence:
      - action: media_player.turn_on
        target:
          entity_id: media_player.living_room_tv
      - action: media_player.play_media
        target:
          entity_id: media_player.living_room_tv
        data:
          media_content_type: "url"
          media_content_id: YOUR_URL
      - delay:
        seconds: 5
      - action: media_player.media_stop
        target:
          entity_id: media_player.living_room_tv
```

### 遥控器

配置该集成后，将创建两个实体：一个 `media_player` 和一个 `remote`。遥控器允许您使用 `remote.send_command` 动作向电视发送按键命令。

一些已知有效的按键值包括：

- `up`
- `down`
- `left`
- `right`
- `enter`
- `home`
- `back`
- `power`

所有已知有效按键的列表可以在[这里](https://github.com/florianholzapfel/panasonic-viera/blob/521cefadc8e1543514ce41d3d49e9218d1c2302d/panasonic_viera/__init__.py#L35)找到。此外，您还可以发送自定义命令，例如 `"NRC_HOME-ONOFF"`（与 `home` 相同）。其他未记录的命令包括用于选择 HDMI 输入的 `"NRC_HDMI1-ONOFF"`、`"NRC_HDMI2-ONOFF"`、`"NRC_HDMI3-ONOFF"` 和 `"NRC_HDMI4-ONOFF"`，以及用于应用程序的 `"NRC_NETFLIX-ONOFF"`、`"NRC_APPS-ONOFF"`、"`NRC_MYAPP-ONOFF`"。

### 目前已知支持的型号

- TC-P50ST50
- TC-P55ST50
- TC-P60S60
- TC-P60ST50（无法开机）
- TC-P65VT30
- TH-32ES500
- TH-P60ST50A（无法开机）
- TX-32AS520E
- TX-32DSX609
- TX-40CXE720
- TX-40DX600
- TX-40DX700B
- TX-42AS650
- TX-48JZ980E
- TX-49DX650B
- TX-49FXW654
- TX-50DX700B
- TX-55ASM655
- TX-55ASW654
- TX-55CS630E（无法开机）
- TX-55CX680B
- TX-55CX700E
- TX-55EXW584
- TX-55EXW604S
- TX-55FX680W
- TX-55FZ802B
- TX-55JZ1000W
- TX-58AX802B
- TX-58DX700B
- TX-58DX800E
- TX-65CX800E
- TX-65EXW784
- TX-65FX720W
- TX-65GZ1000E
- TX-L42ET50
- TX-L42EW6（无法开机）
- TX-L47ET60E（无法开机）
- TX-LF37E30（无法开机）
- TX-P42STW50
- TX-P42VT30E
- TX-P50GT30Y
- TX-P50GT60E
- TX-65HZ1000W
- TX-65HZ1500

如果您的型号不在列表中，请进行测试。如果一切正常，请将其添加到 [GitHub](https://github.com/home-assistant/home-assistant.io/blob/current/source/_integrations/panasonic_viera.markdown) 上的列表中。
