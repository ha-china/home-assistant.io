---
title: "媒体播放器当前信号源"
condition: media_player.is_current_source
domain: media_player
description: "测试一个或多个媒体播放器是否设置为特定信号源。"
related_conditions:
  - media_player.is_on
  - media_player.is_playing
  - media_player.is_volume
---

当媒体播放器{% term entity %}被设置为你所选的信号源之一时，**媒体播放器当前信号源**条件通过。信号源是设备可以切换的输入，并且因设备而异：电视可能提供 **HDMI 1**、**HDMI 2** 和 **TV**，而功放可能提供 **Phono**、**Stream** 或 **Coax1**。当你希望自动化仅在媒体播放器处于特定输入时运行，请使用**媒体播放器当前信号源**，例如仅在接收机切换到蓝光播放器时调暗灯光。

当你定位多个媒体播放器时，条件的**条件通过条件（Condition passes if）**选项控制检查结果的组合方式。你可以要求任意一个目标媒体播放器处于所选信号源，也可以要求所有媒体播放器都处于所选信号源。

{% include conditions/ui_header.md %}

要在自动化中使用**媒体播放器当前信号源**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择媒体播放器所在的区域，或选择设备、特定实体、楼层或标签。
5. 在该目标显示的条件中，选择**媒体播放器当前信号源**。
6. 在**信号源**下，选择一个或多个要检查的信号源。列表显示目标媒体播放器提供的信号源。你也可以输入列表中没有的信号源。
7. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
8. 在**至少持续**下，输入媒体播放器必须在所选信号源上保持多久条件才通过。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Source:
  description: 要检查的信号源。列表显示目标媒体播放器提供的信号源，你也可以输入列表中没有的信号源。信号源因设备而异，通常包括 **HDMI 1**、**TV**、**Bluetooth** 或 **Phono** 等输入。
Condition passes if:
  description: |
    当定位多个媒体播放器时，控制结果的组合方式：

    - **任意**：如果至少一个目标媒体播放器处于所选信号源之一，则通过（默认）。
    - **全部**：仅当每个报告信号源的目标媒体播放器都处于所选信号源之一时才通过。
For at least:
  description: 媒体播放器必须在所选信号源上保持多久条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**媒体播放器当前信号源**写作 `media_player.is_current_source`。一个基本示例如下：

{% example %}
condition: |
  condition: media_player.is_current_source
  target:
    entity_id: media_player.amplifier
  options:
    source: "Phono"
{% endexample %}

当功放当前设置为 `Phono` 信号源时，此条件通过。

要检查多个信号源中的任意一个：

{% example %}
condition: |
  condition: media_player.is_current_source
  target:
    entity_id: media_player.living_room_tv
  options:
    source:
      - "HDMI 1"
      - "HDMI 2"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
source:
  description: >
    要检查的信号源。接受单个信号源字符串或信号源字符串列表。每个信号源必须与媒体播放器报告的名称完全匹配，包括大小写。
  required: true
  type: [string, list]
behavior:
  description: |
    当定位多个媒体播放器时，控制结果的组合方式：

    - `any`（UI 中为**任意**，默认）：如果至少一个目标媒体播放器处于所选信号源之一，则通过。
    - `all`（UI 中为**全部**）：仅当每个报告信号源的目标媒体播放器都处于所选信号源之一时才通过。
  required: false
  type: string
  default: any
for:
  description: >
    媒体播放器必须在所选信号源上保持多久条件才通过。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示等待 5 分钟。有关所有可接受格式的列表，请参阅 [YAML 中的时长格式](/home-assistant/docs/automation/durations/#duration-formats-in-yaml)。
  required: false
  type: [ string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

- 可用的信号源完全取决于设备。Home Assistant 仅显示目标媒体播放器报告的信号源。
- 该条件检查媒体播放器报告的信号源。这包括那些报告当前信号源但无法从 Home Assistant 切换到其他信号源的媒体播放器。
- 某些媒体播放器仅在其开机时才报告信号源列表。如果你在构建自动化时设备处于关闭状态，**信号源**下拉列表可能为空。请打开设备以选择信号源，或手动输入。
- 处于关闭、`unavailable`、`unknown` 或未报告信号源的媒体播放器不参与检查。媒体播放器在关闭时不会报告信号源。使用**任意**时，它们不会使条件通过。使用**全部**时，它们不会使条件失败。如果所有目标媒体播放器都未报告信号源，**任意**将失败，**全部**将通过。若还要求数据媒体播放器处于开启状态，请将此条件与[媒体播放器已开启](/home-assistant/conditions/media_player.is_on/)结合使用。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅为蓝光信号源激活影院场景

当你按下电影之夜按钮时，激活影院{% term scene %}，但仅当客厅接收机已切换到 **HDMI 1**（蓝光）信号源时。

- **触发器**：状态改变
  - **目标**：电影之夜输入按钮
- **条件**：媒体播放器当前信号源
  - **目标**：客厅接收机
  - **信号源**：HDMI 1
- **动作**：激活场景
  - **目标**：影院场景

{% details "影院场景的 YAML 示例" %}

{% example %}
automation: |
  alias: "Activate cinema scene for Blu-ray"
  triggers:
    - trigger: state
      entity_id: input_button.movie_night
  conditions:
    - condition: media_player.is_current_source
      target:
        entity_id: media_player.living_room_receiver
      options:
        source: "HDMI 1"
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.cinema
{% endexample %}

{% enddetails %}

### 自动化：当功放处于外部输入时发送提醒

每天晚上，如果功放处于其外部输入之一，则发送提醒以切换回流媒体。

- **触发器**：时间
  - **在时间**：`22:00:00`
- **条件**：媒体播放器当前信号源
  - **目标**：功放
  - **信号源**：Coax1, Opt1
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "外部输入提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me that the amplifier is on an external input"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: media_player.is_current_source
      target:
        entity_id: media_player.amplifier
      options:
        source:
          - "Coax1"
          - "Opt1"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The amplifier is still on an external input."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
