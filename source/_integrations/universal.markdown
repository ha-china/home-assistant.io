---
description: 在 Home Assistant 中创建通用媒体播放器的说明。
ha_release: 0.11
ha_domain: universal
related:
  - docs: /docs/configuration/
    title: 配置文件
---

通用媒体播放器可以将 Home Assistant 中多个现有实体（entity）组合成单个媒体播放器 {% term entity %}。它用于创建一个可以控制整个媒体中心的单一媒体播放器 {% term entity %}。

一个通用媒体播放器可以控制多个媒体播放器实体。此外，通用媒体播放器可以将音量和电源命令定向到其他 Home Assistant 实体。例如，这使得媒体播放器的电源和音量命令可以控制电视、功放或音频接收器等设备。

要使用通用媒体播放器，请将其添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
  - platform: universal
    name: MEDIA_PLAYER_NAME
    children:
      - media_player.CHILD_1_ID
      - media_player.CHILD_2_ID
    commands:
      turn_on:
        action: SERVICE
        data: SERVICE_DATA
      turn_off:
        action: SERVICE
        data: SERVICE_DATA
      volume_up:
        action: SERVICE
        data: SERVICE_DATA
      volume_down:
        action: SERVICE
        data: SERVICE_DATA
      volume_mute:
        action: SERVICE
        data: SERVICE_DATA
      media_play:
        action: SERVICE
        data: SERVICE_DATA
      media_pause:
        action: SERVICE
        data: SERVICE_DATA
      media_previous_track:
        action: SERVICE
        data: SERVICE_DATA
      media_next_track:
        action: SERVICE
        data: SERVICE_DATA 
    attributes:
      is_volume_muted: ENTITY_ID|ATTRIBUTE
      state: ENTITY_ID|ATTRIBUTE
    browse_media_entity: media_player.CHILD_2_ID
    device_class: tv
    unique_id: a_unique_string
```

{% configuration %}
name:
  description: 分配给该播放器的名称。
  required: true
  type: string
children:
  description: 此实体将控制的子媒体播放器的有序列表。
  required: false
  type: list
active_child_template:
  description: "一个[模板](/home-assistant/docs/templating/)，允许您选择（覆盖）活动子播放器。必须返回被选为活动状态的子播放器的 `entity_id`，或返回 `None` 以使用默认行为。"
  required: false
  type: template
state_template:
  description: "可以指定一个[模板](/home-assistant/docs/templating/)来渲染媒体播放器的状态。这样，状态可以依赖于本身不是媒体播放器的实体，例如开关或输入布尔值。"
  required: false
  type: template
commands:
  description: "要覆盖的媒体播放器命令。几乎所有媒体播放器动作命令都可以被覆盖。示例条目包括 `turn_on`、`turn_off`、`select_source`、`volume_set`、`volume_up`、`volume_down`、`volume_mute`、`media_play`、`media_pause`、`media_stop`、`media_previous_track`、`media_next_track` 和 `play_media`（完整列表请参阅 [`media_player` 文档](/home-assistant/integrations/media_player/)）。"
  required: false
  type: string
attributes:
  description: "可以覆盖的属性。大多数（即使不是全部）媒体播放器属性都可以被覆盖。示例条目包括 `is_volume_muted`、`state`、`source`、`source_list` 和 `volume_level`。值应为实体 ID 和状态属性，用竖线字符（|）分隔。如果应使用实体 ID 的状态，则只需提供实体 ID。"
  required: false
  type: string
browse_media_entity:
  description: 允许将浏览媒体的实体覆盖为所需的媒体播放器。
  required: false
  type: string
device_class:
  description: 设置媒体播放器的[设备类别](/home-assistant/integrations/media_player/#device-class)，例如 `tv` 或 `speaker`。
  required: false
  type: string
unique_id:
  description: 此实体的唯一标识符。需要在 `media_player` 平台内保持唯一。
  required: false
  type: string
{% endconfiguration %}

通用媒体播放器将主要模仿其 `children` 之一。通用媒体播放器将控制列表中第一个处于活动状态（非空闲/关闭）的子播放器。如果未提供 `state_template`，通用媒体播放器还将从第一个活动子播放器继承其状态。`children:` 列表中的实体必须是媒体播放器，但状态模板可以包含任何 {% term entity %}。

如果默认行为不适合您的任务，使用 `active_child_template` 将允许您指定一个活动的 {% term entity %}。模板必须返回将被选为活动状态的子播放器的 `entity_id`，或返回 `None` 以使用默认行为。

建议将命令 `turn_on`、命令 `turn_off` 和属性 `state` 一起提供。`state` 属性指示媒体播放器是开启还是关闭。如果 `state` 指示媒体播放器已关闭，此状态将优先于子播放器的状态。如果所有子播放器都处于空闲/关闭状态而 `state` 为开启，则通用媒体播放器的状态将为开启。如果未提供，`toggle` 命令将根据 `state` 委托给 `turn_on` 或 `turn_off`。

还建议将命令 `volume_up`、命令 `volume_down`、命令 `volume_mute` 和属性 `is_volume_muted` 一起提供。当音量静音时，属性 `is_volume_muted` 应返回 True 或开启状态。`volume_mute` {% term action %} 应切换静音设置。

当提供 `select_source` 作为命令时，建议同时提供属性 `source` 和 `source_list`。`source` 属性是当前选择的源，而 `source_list` 属性是所有可用源的列表。

使用 `state_template` 时，如果您使用的模板依赖于当前时间，建议使用 `now()`。使用 `now()` 将使模板在每分钟开始时刷新。更多信息请参阅模板文档中的[时间](/home-assistant/template-functions/now/)部分。

`browse_media_entity` 参数允许您指定在媒体浏览器中使用哪个媒体播放器。

## 使用示例

### 使用开关控制 Chromecast 和 Kodi

在此示例中，有一个开关可用于控制电视的电源。还有开关可用于调高音量、调低音量和静音。这些可以是命令行开关或 Home Assistant 中的任何其他 {% term entity %}。`turn_on` 和 `turn_off` 命令将被重定向到电视，音量命令将被重定向到音频接收器。`select_source` 命令将直接传递给 A/V 接收器。

子播放器是一个 Chromecast 和一个 Kodi 播放器。如果 Chromecast 正在播放，通用媒体播放器将反映其状态。如果 Chromecast 处于空闲状态而 Kodi 正在播放，通用媒体播放器将切换以反映其状态。

```yaml
media_player:
  platform: universal
  name: Test Universal
  children:
    - media_player.living_room_cast
    - media_player.living_room_kodi
  commands:
    turn_on:
      action: switch.turn_on
      target:
        entity_id: switch.living_room_tv
    turn_off:
      action: switch.turn_off
      target:
        entity_id: switch.living_room_tv
    volume_up:
      action: switch.turn_on
      target:
        entity_id: switch.living_room_volume_up
    volume_down:
      action: switch.turn_on
      target:
        entity_id: switch.living_room_volume_down
    volume_mute:
      action: switch.turn_on
      target:
        entity_id: switch.living_room_mute
    select_source:
      action: media_player.select_source
      target:
        entity_id: media_player.receiver
      data:
        source: "{{ source }}"
    volume_set:
      action: media_player.volume_set
      target:
        entity_id: media_player.receiver
      data:
        volume_level: "{{ volume_level }}"

  attributes:
    state: switch.living_room_tv
    is_volume_muted: switch.living_room_mute
    volume_level: media_player.receiver|volume_level
    source: media_player.receiver|source
    source_list: media_player.receiver|source_list
```

### Kodi CEC 电视控制

在此示例中，一个 [Kodi 媒体播放器](/home-assistant/integrations/kodi) 运行在支持 CEC 的设备上（例如全天候运行在 Raspberry Pi 上的 OSMC/OpenElec），并且安装了 JSON-CEC Kodi 加载项（add-on）后，它可以打开和关闭所连接的电视。

我们将所连接电视的状态存储在一个[输入布尔值](/home-assistant/integrations/input_boolean/)中，以便区分电视是开还是关，而 Kodi 始终处于“空闲”状态，并使用通用媒体播放器通过模板渲染其状态。这样我们就可以区分“空闲”和“关闭”状态（后者是指处于空闲状态且电视已关闭时）。

由于用于存储电视状态的输入布尔值仅在使用 Home Assistant 的 `turn_on` 和 `turn_off` 动作时才会改变，而 Kodi 可以通过多种方式进行控制，因此我们还定义了一些自动化（automation），以便在需要时更新此输入布尔值。

完整的配置如下：

```yaml
homeassistant:
  customize:
    media_player.kodi_tv:
      friendly_name: Kodi

input_boolean:
  kodi_tv_state:

media_player:
  - platform: universal
    name: Kodi TV
    state_template: >
      {% if is_state('media_player.kodi', 'idle') and is_state('input_boolean.kodi_tv_state', 'off') %}
        off
      {% else %}
        {{ states('media_player.kodi') }}
      {% endif %}
    children:
      - media_player.kodi
    commands:
      turn_on:
        action: media_player.turn_on
        target:
          entity_id: media_player.kodi
      turn_off:
        action: media_player.turn_off
        target:
          entity_id: media_player.kodi
    attributes:
      is_volume_muted: media_player.kodi|is_volume_muted
      volume_level: media_player.kodi|volume_level

  - platform: kodi
    name: "Kodi"
    host: 192.168.1.10
    turn_on_action:
      - action: input_boolean.turn_on
        target:
          entity_id: input_boolean.kodi_tv_state
      - action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: Addons.ExecuteAddon
          addonid: script.json-cec
          params:
            command: activate

    turn_off_action:
      - action: input_boolean.turn_off
        target:
          entity_id: input_boolean.kodi_tv_state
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

automation:
  - alias: "Turn on the TV when Kodi is activated"
    triggers:
      - trigger: state
        entity_id: media_player.kodi_tv
        from: "off"
        to: "playing"
    actions:
      - action: media_player.turn_on
        target:
          entity_id: media_player.kodi_tv

  - alias: "Turn off the TV when Kodi is in idle > 15 min"
    triggers:
      - trigger: state
        entity_id: media_player.kodi_tv
        to: "idle"
        for:
          minutes: 15
    actions:
      - action: media_player.turn_off
        target:
          entity_id: media_player.kodi_tv
```

### Harmony 遥控器示例

完整的配置如下：

```yaml
media_player:
  - platform: universal
    name: Media Room TV
    attributes:
      state: remote.harmony_hub
      source_list: remote.harmony_hub|activity_list
      source: remote.harmony_hub|current_activity
    commands:
      turn_on:
        action: remote.turn_on
        target:
          entity_id: remote.harmony_hub
      turn_off:
        action: remote.turn_off
        target:
          entity_id: remote.harmony_hub
      volume_up:
        action: remote.send_command
        target:
          entity_id: remote.harmony_hub
        data:
          device: Receiver
          command: VolumeUp
      volume_down:
        action: remote.send_command
        target:
          entity_id: remote.harmony_hub
        data:
          device: Receiver
          command: VolumeDown
      select_source:
        action: remote.turn_on
        target:
          entity_id: remote.harmony_hub
        data:
          activity: "{{ source }}"
    device_class: tv
    unique_id: media_room_harmony_hub
```

### Denon AVR 和 HEOS

此媒体播放器组合了 [Denon AVR](/home-assistant/integrations/denonavr/) 和 [HEOS](/home-assistant/integrations/heos/) 集成（integration）提供的媒体播放器。

功能：
- 通过 Denon 实体进行音量控制（可能比 HEOS 音量控制更精细）
- 通过 Denon 实体实现开/关按钮（HEOS 媒体播放器不提供）
- 通过 Denon 实体进行声音模式选择（HEOS 媒体播放器不提供）
- 通过 HEOS 实体显示专辑封面和元数据（Denon 媒体播放器不提供）

完整的配置如下：

```yaml
media_player:
  - platform: universal
    name: Denon
    unique_id: denon_universal_remote
    device_class: receiver
    children:
      - media_player.denon_avr_x2700h       # Denon AVR Integration entity
      - media_player.denon_avr_x2700h_heos  # Denon HEOS Integration entity
    browse_media_entity: media_player.denon_avr_x2700h_heos
    commands:
      turn_off:
        action: media_player.turn_off
        data:
          entity_id: media_player.denon_avr_x2700h
      turn_on:
        action: media_player.turn_on
        data:
          entity_id: media_player.denon_avr_x2700h
      volume_up:
        action: media_player.volume_up
        data:
          entity_id: media_player.denon_avr_x2700h
      volume_down:
        action: media_player.volume_down
        data:
          entity_id: media_player.denon_avr_x2700h
      select_sound_mode:
        action: media_player.select_sound_mode
        target:
          entity_id: media_player.denon_avr_x2700h
        data:
          sound_mode: "{{ sound_mode }}"
    attributes:
      sound_mode: media_player.denon_avr_x2700h|sound_mode
      sound_mode_raw: media_player.denon_avr_x2700h|sound_mode_raw
      sound_mode_list: media_player.denon_avr_x2700h|sound_mode_list
```

### 覆盖活动子播放器

此示例展示了如何使用 `active_child_template`：

```yaml
media_player:
  - platform: universal
    name: sony_tv
    unique_id: sony_tv
    children:
      - media_player.sony_tv_cast
      - media_player.sony_tv_psk
    active_child_template: >
      {% if is_state_attr('media_player.sony_tv_cast', 'app_name', 'TV') %}
         media_player.sony_tv_psk
      {% else %}
         media_player.sony_tv_cast
      {% endif %}
```

{% include integrations/actions.md %}
