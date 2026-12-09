---
description: 如何将 Bluesound 设备集成到 Home Assistant 的说明。
ha_release: 0.51
ha_domain: bluesound
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Bluesound** {% term integration %} 让您可以从 Home Assistant 控制您的 [Bluesound](https://www.bluesound.com/) 以及其他 BluOS 播放器。

## 使用场景

- 在您的 Home Assistant 仪表盘中控制播放器，与家中其他设备放在一起。
- 将不同房间的播放器分组，让整个家播放相同的音乐。
- 通过自动化启动 BluOS 预设或睡眠定时器。
- 在自动化中使用播放器的播放、音量和音源。

## 支持的设备

该集成支持运行 BluOS 的播放器：

- Bluesound 无线音箱，例如 PULSE 和 PULSE FLEX
- Bluesound 流媒体播放器和功放，例如 NODE、POWERNODE 和 VAULT
- 其他品牌运行 BluOS 的播放器

{% include integrations/config_flow.md %}

Home Assistant 会自动发现您的播放器。如果某个播放器未被发现，请使用以下字段手动添加：

{% configuration_basic %}
Host:
  description: "播放器的主机名或 IP 地址。例如 `192.168.1.100`。您可以在路由器中找到 IP 地址。"
Port:
  description: "播放器上 BluOS API 的端口。通常是 `11000`，即默认值。"
{% endconfiguration_basic %}

{% note %}
如果您的播放器获得了新的 IP 地址，Home Assistant 在再次发现该播放器时会自动更新。如果您因为播放器未被发现而手动添加了它，请在路由器中为播放器设置固定 IP 地址。
{% endnote %}

## 支持的功能

该集成会为每个播放器创建一个设备，并包含以下实体。

### 媒体播放器

媒体播放器实体使用您播放器的名称。通过它，您可以：

- 查看正在播放的内容：标题、艺术家、专辑、封面图以及曲目中的位置
- 播放、暂停和停止播放
- 跳到下一首或上一首曲目
- 在曲目内跳转，前提是当前流支持
- 开启或关闭随机播放
- 更改音量并将播放器静音
- 选择音源：播放器的预设和输入
- 播放媒体并浏览 Home Assistant 的音频源，例如 [Radio Browser](/home-assistant/integrations/radio_browser/) 或您的本地媒体
- 使用 [**Join media players**](/home-assistant/actions/media_player.join/) 和 [**Unjoin media player**](/home-assistant/actions/media_player.unjoin/) 动作将播放器分组
- 清除播放队列

### 按钮

以下是可用的按钮实体：

- `button.speaker_name_set_sleep_timer`：设置睡眠定时器。
- `button.speaker_name_clear_sleep_timer`：清除睡眠定时器。

将 `speaker_name` 替换为您的音箱名称。

#### 按钮 `button.speaker_name_set_sleep_timer`

设置一个睡眠定时器，在时间到时停止播放。每次按下会将定时器推进到下一步：15、30、45、60 和 90 分钟。在 90 分钟时再次按下会移除定时器。

如果定时器已在运行，按下会将其推进到下一步。例如，剩余 13 分钟时，定时器会被设置为 15 分钟。

{% note %}
该按钮[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
{% endnote %}

#### 按钮 `button.speaker_name_clear_sleep_timer`

清除音箱上的睡眠定时器（如果已设置）。

{% note %}
该按钮默认禁用。
{% endnote %}

## Bluesound 自动化示例

以下是一些帮助您入门的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：当所有人离开家时停止音乐

当最后一个人离开家时，此自动化会停止播放器上的音乐。将您的所有播放器选为目标。

- **触发器**：区域占用清除
  - **区域**：家 (`zone.home`)
- **动作**：停止媒体
  - **目标**：客厅 (`media_player.living_room`) 和厨房 (`media_player.kitchen`)

{% details "当所有人离开家时停止音乐的 YAML 示例" %}

{% example %}
automation: |
  alias: "Stop the music when everyone leaves home"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: media_player.media_stop
      target:
        entity_id:
          - media_player.living_room
          - media_player.kitchen
{% endexample %}

{% enddetails %}

### 自动化：在早晨启动预设

每天早上 7:00，此自动化会设置厨房播放器的音量并启动其某个 BluOS 预设。预设会作为播放器的音源出现，因此您可以按其在 BluOS 中的名称选择它们。

- **触发器**：时间，07:00
- **动作**：
  - 设置媒体播放器音量
    - **目标**：厨房 (`media_player.kitchen`)
    - **级别**：0.2
  - 选择媒体播放器音源
    - **目标**：厨房 (`media_player.kitchen`)
    - **音源**：您的预设名称，例如 `Morning radio`

{% details "在早晨启动预设的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start a preset in the morning"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: media_player.volume_set
      target:
        entity_id: media_player.kitchen
      data:
        volume_level: 0.2
    - action: media_player.select_source
      target:
        entity_id: media_player.kitchen
      data:
        source: "Morning radio"
{% endexample %}

{% enddetails %}

### 自动化：电视开启时重置音量

如果您的电视通过 Bluesound 播放器播放声音，音量可能仍然是您上次播放音乐时的高音量。当电视开启时，此自动化会将播放器设置为舒适的音量。

- **触发器**：媒体播放器已开启
  - **目标**：客厅电视 (`media_player.living_room_tv`)
- **动作**：设置媒体播放器音量
  - **目标**：客厅 (`media_player.living_room`)
  - **级别**：0.3

{% details "电视开启时重置音量的 YAML 示例" %}

{% example %}
automation: |
  alias: "Reset the volume when the TV turns on"
  triggers:
    - trigger: media_player.turned_on
      target:
        entity_id: media_player.living_room_tv
  actions:
    - action: media_player.volume_set
      target:
        entity_id: media_player.living_room
      data:
        volume_level: 0.3
{% endexample %}

{% enddetails %}

## 数据更新

该集成会向每个播放器询问变更，播放器会在发生变化时立即作出回应。这样，播放、音量和分组的变更几乎会立即显示在 Home Assistant 中。该集成每 15 分钟{% term polling polls %}每个播放器的预设和输入。

如果无法连接到某个播放器，该集成会将其标记为不可用，并每 3 分钟重试一次。

## 已知限制

- 该集成仅通过 IPv4 连接播放器。手动添加播放器时，请使用其 IPv4 地址。仅以 IPv6 地址发现的播放器不会提供设置。
- 当播放器属于某个分组且不是领导者时，它会显示为空闲，并且不会显示正在播放的内容。它仅提供音量、静音和分组控制。要查看正在播放的内容并控制播放，请改用分组领导者。
- 当播放器正在为其音乐库建立索引时，播放控制和音源选择不可用。
- 当播放器的音量在 BluOS 中被固定时，音量控制不可用。
- 媒体浏览器显示的是 Home Assistant 的音频源，而不是 BluOS 的音乐库或流媒体服务。

## 故障排除

### 症状：播放器未被发现

#### 描述

Home Assistant 使用 mDNS 查找播放器。如果 mDNS 无法到达 Home Assistant，例如由于播放器位于不同的网络或 VLAN 上，则不会发现该播放器。

#### 解决方法

1. 确保来自播放器的 mDNS 流量能到达 Home Assistant。例如，将两者放在同一网络上，或开启路由器的 mDNS 代理或反射器，以在您的网络之间转发 mDNS。
2. 如果无法做到，请使用其 IP 地址手动添加播放器。

### 症状："Failed to connect" 或播放器不可用

#### 描述

Home Assistant 无法通过其 IP 地址和端口连接到播放器。当播放器断电或失去网络连接、更改了 IP 地址，或者 Home Assistant 与播放器之间的端口 `11000` 被阻止时，会发生这种情况。

#### 解决方法

1. 确保播放器已接通电源并连接到您的网络。
2. 如果您手动添加了播放器，请检查其 IP 地址是否已更改。请在路由器中为播放器设置固定 IP 地址，使其地址保持不变。
3. 确保可以从 Home Assistant 访问播放器上的端口 `11000`。

## 移除集成

该集成遵循标准集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
