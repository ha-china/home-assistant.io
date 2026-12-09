---
description: 将 Kodi 集成到 Home Assistant 的说明。
ha_release: pre 0.7
ha_domain: kodi
---

**Kodi** {% term integration %} 集成允许您从 Home Assistant 控制 [Kodi](https://kodi.tv/) 多媒体系统。

设置 Kodi 平台的首选方式是通过发现功能，这需要在您的 Kodi 安装中启用[网络界面](https://kodi.wiki/view/Web_interface)。

目前 Home Assistant 支持以下设备类型：

- [媒体播放器](#configuration)
- [通知](#notifications)

{% include integrations/config_flow.md %}

如果您之前通过 {% term "`configuration.yaml`" %} 配置了 Kodi，建议将其移除，并从用户界面进行配置。
如果不移除，您的配置将被导入，但存在以下限制：
- 您的打开/关闭动作将不会被导入。此功能现在可通过设备触发器使用。
- 可能会出现重复的实体。
- Home Assistant 首次加载时，Kodi 必须处于开启状态，配置才能被导入。

{% include integrations/actions.md %}
## 自动化示例

### 打开/关闭 Kodi（媒体播放器动作）

您可以通过自动化自定义打开和关闭动作。只需使用相关的 Kodi 设备触发器，您的自动化就会被调用以执行 `turn_on` 或 `turn_off` 序列；请参阅 [Kodi 打开/关闭示例](#turning-kodi-onoff-examples)部分，了解可使用的脚本。

这些自动化可以通过用户界面进行配置（参见[设备触发器](/home-assistant/triggers/device/)自动化）。如果您更喜欢 YAML，则需要从用户界面自动化编辑器中获取设备 ID。自动化的形式如下：

```yaml
automation:
  - alias: "Kodi: turn on"
    triggers:
      - trigger: device
        device_id: !secret kodi_device_id
        domain: kodi
        entity_id: media_player.kodi
        type: turn_on
    actions:
      - action: script.kodi_turn_on

  - alias: "Kodi: turn off"
    triggers:
      - trigger: device
        device_id: !secret kodi_device_id
        domain: kodi
        entity_id: media_player.kodi
        type: turn_off
    actions:
      - action: script.kodi_turn_off
```


### 打开/关闭 Kodi 示例

以下脚本可在自动化中用于打开/关闭您的 Kodi 实例；请参阅[打开/关闭](#turning-onoff)。您也可以直接在自动化中使用这些序列，而无需创建脚本。

#### 使用 Wake on LAN 打开 Kodi

使用此配置，当在 Kodi 设备上调用 `media_player/turn_on` 时，将向指定的 MAC 地址发送一个_魔术数据包_。要使用此动作，首先需要在 Home Assistant 中配置 [`wake_on_lan`](/home-assistant/integrations/wake_on_lan) 集成，只需在您的 {% term "`configuration.yaml`" %} 中添加 `wake_on_lan:` 即可。

```yaml
script:
  turn_on_kodi_with_wol:
    sequence:
      - action: wake_on_lan.send_magic_packet
        data:
          mac: aa:bb:cc:dd:ee:ff
          broadcast_address: 192.168.255.255
```

#### 通过 API 调用关闭 Kodi

以下是配置旧版关闭 Kodi 各选项（`quit`、`hibernate`、`suspend`、`reboot` 或 `shutdown`）的等效方法：

- **Quit** 方法

```yaml
script:
  kodi_quit:
    sequence:
      - action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: Application.Quit
```

- **Hibernate** 方法

```yaml
script:
  kodi_hibernate:
    sequence:
      - action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: System.Hibernate
```

- **Suspend** 方法

```yaml
script:
  kodi_suspend:
    sequence:
      - action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: System.Suspend
```

- **Reboot** 方法

```yaml
script:
  kodi_reboot:
    sequence:
      - action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: System.Reboot
```

- **Shutdown** 方法

```yaml
script:
  kodi_shutdown:
    sequence:
      - action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: System.Shutdown
```

#### 使用 Kodi JSON-CEC 应用打开和关闭电视

对于连接到支持 CEC 的电视并全天候运行的 Kodi 设备（例如在 Raspberry Pi 上运行的 OSMC / OpenElec 及类似系统），此配置实现了从 Home Assistant 打开/关闭所连接电视的最佳方式，同时 Kodi 始终保持活动并就绪：

```yaml
script:
  turn_on_kodi_with_cec:
  sequence:
    - action: kodi.call_method
      target:
        entity_id: media_player.kodi
      data:
        method: Addons.ExecuteAddon
        addonid: script.json-cec
        params:
          command: activate

  turn_off_kodi_with_cec:
    sequence:
      - action: media_player.media_stop
        target:
          entity_id: media_player.kodi
      - action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: Addons.ExecuteAddon
          addonid: script.json-cec
          params:
            command: standby
```

{% important %}
此示例及以下示例需要在您的 Kodi 播放器上安装 [script.json-cec](https://github.com/joshjowen/script.json-cec) 插件。它还会在您的 Kodi 播放器上暴露 standby、toggle 和 activate 端点，且无需身份验证。请谨慎使用。
{% endimportant %}

### Kodi 动作示例（媒体播放器动作）

#### 作为时间函数在某个频道打开 PVR 的简单脚本

```yaml
script:
  play_kodi_pvr:
    alias: "Turn on the silly box"
    sequence:
      - alias: "TV on"
        action: media_player.turn_on
        target:
          entity_id: media_player.kodi
      - alias: "Play TV channel"
        action: media_player.play_media
        target:
          entity_id: media_player.kodi
        data:
          media_content_type: "CHANNEL"
          media_content_id: >
            {% if (now().hour < 14) or ((now().hour == 14) and (now().minute < 50)) %}
              10
            {% elif (now().hour < 16) %}
              15
            {% elif (now().hour < 20) %}
              2
            {% elif (now().hour == 20) and (now().minute < 50) %}
              10
            {% elif (now().hour == 20) or ((now().hour == 21) and (now().minute < 15)) %}
              15
            {% else %}
              10
            {% endif %}
```

#### 播放智能播放列表的简单脚本

```yaml
script:
  play_kodi_smp:
    alias: "Turn on the silly box with random Firefighter Sam episode"
    sequence:
      - alias: "TV on"
        action: media_player.turn_on
        target:
          entity_id: media_player.kodi
      - action: media_player.play_media
        target:
          entity_id: media_player.kodi
        data:
          media_content_type: DIRECTORY
          media_content_id: special://profile/playlists/video/feuerwehrmann_sam.xsp
```

### 触发 Kodi 视频库更新（Kodi 动作）

```yaml
script:
  update_library:
    alias: "Update Kodi Library"
    sequence:
      - alias: "Call Kodi update"
        action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: VideoLibrary.Scan
```

## 通知

`kodi` 通知平台允许您从 Home Assistant 向您的 [Kodi](https://kodi.tv/) 多媒体系统发送消息。

要将 Kodi 添加到您的安装中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
notify:
  - platform: kodi
    name: NOTIFIER_NAME
    host: IP_ADDRESS
```

{% configuration %}
name:
  description: 在前端显示的名称。通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  type: string
host:
  description: 运行 Kodi 的设备的主机名或地址。
  required: true
  type: string
port:
  description: HTTP 端口号。
  required: false
  default: 8080
  type: integer
proxy_ssl:
  description: 使用 HTTPS 连接 Kodi。当 Kodi 位于 SSL 代理之后时很有用。
  required: false
  default: "`false`"
  type: boolean
username:
  description: XBMC/Kodi HTTP 用户名。
  required: false
  type: string
password:
  description: XBMC/Kodi HTTP 密码。
  required: false
  type: string
{% endconfiguration %}

### 脚本示例

```yaml
kodi_notification:
  sequence:
  - action: notify.NOTIFIER_NAME
    data:
      title: "Home Assistant"
      message: "Message to KODI from Home Assistant!"
      data:
        displaytime: 20000
        icon: "warning"
```

#### 消息变量

{% configuration %}
title:
  description: 显示在消息上的标题。
  required: false
  type: string
message:
  description: 要显示的消息。
  required: true
  type: string
data:
  description: 配置消息属性
  required: false
  type: map
  keys:
    icon:
      description: "Kodi 自带 3 个默认图标：`info`、`warning` 和 `error`，也可以使用指向图片的 URL。"
      required: false
      default: "`info`"
      type: string
    displaytime:
      description: 消息在屏幕上停留的时长（毫秒）。
      required: false
      default: "`10000` ms"
      type: integer
{% endconfiguration %}

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

## 按键事件

键盘/遥控器的按键可以在 Kodi 中被覆盖，并配置为向 Home Assistant 发送事件，然后可在自动化中使用该事件，例如调高/调低电视/接收器的音量。

可以使用 [Kodi 按键映射 XML](https://kodi.wiki/view/Keymap) 或在 Kodi 图形界面中使用 [Keymap Editor 附加组件](https://kodi.wiki/view/Add-on:Keymap_Editor)来覆盖 Kodi 中的按键。

以下是一个使用 XML 的 Kodi 按键映射配置示例，它将覆盖 volume_up/volume_down 按钮，改为向 Home Assistant 发送事件：

```xml
<keymap>
  <global>
    <keyboard>
      <volume_up>NotifyAll("KodiLivingroom", "OnKeyPress", {"key":"volume_up"})</volume_up>
      <volume_down>NotifyAll("KodiLivingroom", "OnKeyPress", {"key":"volume_down"})</volume_down>
    </keyboard>
  </global>
</keymap>
```

`"KodiLivingroom"` 可以设置为任意值，并将作为 `"sender"` 出现在事件数据中。
`"OnKeyPress"` 用于在 Home Assistant 中识别事件，请勿更改。
`{"key":"volume_up"}` 可以包含任意 JSON，它将出现在事件数据的 `"data"` 键下，通常用于识别按下了哪个键。

有关可能的键盘按键名称，请参阅：https://kodi.wiki/view/List_of_keynames
有关其他动作，请参阅：https://kodi.wiki/view/Keymap#Keynames

对于上面的示例，当按下音量增大键时，Home Assistant 中将触发如下事件：
```yaml
event_type: kodi_keypress
data:
  type: keypress
  device_id: 72e5g0ay5621f5d719qd8cydj943421a
  entity_id: media_player.kodi_livingroom
  sender: KodiLivingroom
  data:
    key: volume_up
```

使用该事件调高/调低接收器音量的自动化示例：

```yaml
alias: Kodi keypress
mode: parallel
max: 10
triggers:
  - trigger: event
    event_type: kodi_keypress
    event_data:
      entity_id: media_player.kodi_livingroom
actions:
  - choose:
      - conditions:
          - condition: template
            value_template: "{{trigger.event.data.data.key=='volume_up'}}"
        sequence:
          - action: media_player.volume_up
            target:
              entity_id: media_player.receiver
      - conditions:
          - condition: template
            value_template: "{{trigger.event.data.data.key=='volume_down'}}"
        sequence:
          - action: media_player.volume_down
            target:
              entity_id: media_player.receiver
```
