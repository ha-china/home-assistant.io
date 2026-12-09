---
description: 在 Home Assistant 中设置 HomeKit Bridge 集成的说明。
featured: true
ha_release: 0.64
ha_domain: homekit
---

**HomeKit Bridge** {% term integration %} 集成可以让您的 Home Assistant 实体（entity）在 Apple HomeKit 中可用，
从而可以通过 Apple 的“家庭”应用和 Siri 进行控制；即使这些设备本身并不原生支持 HomeKit。

请务必先阅读下面列出的[注意事项](#considerations)，以免日后遇到麻烦。不过，如果您确实遇到了问题，请查看
[故障排除](#troubleshooting)部分。

{% tip %}
如果您想通过 Home Assistant 控制仅支持 HomeKit 的设备，
请查看 [HomeKit Device](/home-assistant/integrations/homekit_controller/) 集成，
它可以将支持 HomeKit 的设备接入 Home Assistant。
{% endtip %}

{% include integrations/config_flow.md %}

## 手动配置

如果您想对实体发布到 HomeKit 的方式进行特定更改、覆盖 HomeKit 集成用于与您的网络通信的 IP 地址，或更改
HomeKit 用于向网络通告自身的 IP 地址，则需要通过 {% term "`configuration.yaml`" %} 文件中的一个条目来配置
HomeKit 集成。

以下是其外观示例：

```yaml test
# Example configuration.yaml entry configuring HomeKit
homekit:
  - filter:
      include_domains:
        - alarm_control_panel
        - light
        - media_player
      include_entity_globs:
        - binary_sensor.*_occupancy
      include_entities:
        - binary_sensor.living_room_motion
        - valve.front_lawn
    entity_config:
      alarm_control_panel.home:
        code: 1234
      binary_sensor.living_room_motion:
        linked_battery_sensor: sensor.living_room_motion_battery
        low_battery_threshold: 31
      fan.air_purifier:
        type: air_purifier
        linked_filter_life_level_sensor: sensor.air_purifier_filter_life_level
      light.kitchen_table:
        name: Kitchen Table Light
      lock.front_door:
        code: 1234
      media_player.living_room:
        feature_list:
          - feature: on_off
          - feature: play_pause
          - feature: play_stop
          - feature: toggle_mute
      switch.bedroom_outlet:
        type: outlet
      valve.front_lawn:
        type: sprinkler
      camera.back_porch:
        support_audio: true
      sensor.some_co_sensor:
        co_threshold: 1000
      sensor.some_co2_sensor:
        co2_threshold: 1000
  - name: HASS Bridge 2
    port: 21065
    filter:
      include_domains:
        - light
```

{% configuration %}
homekit:
  description: HomeKit 配置。
  required: true
  type: map
  keys:
    port:
      description: HomeKit 扩展的端口。如果您要添加多个实例，它们的 port 值必须不同。
      required: false
      type: integer
      default: 21063
    name:
      description: 在同一本地网络上使用该集成的每个 Home Assistant 实例都必须唯一。长度在 `3` 到 `25` 个字符之间。允许使用字母数字和空格。
      required: false
      type: string
      default: '`Home Assistant Bridge`'
    ip_address:
      description: 本地网络 IP 地址。仅当 Home Assistant 的默认值不起作用时才需要。
      required: false
      type: string
    mode:
      description: HomeKit 可以通过桥接（bridge）公开实体，也可以将单个实体作为配件（accessory）公开，电视媒体播放器需要后者。（[配件模式](#accessory-mode)）
      required: false
      type: string
      default: '`bridge`'
    advertise_ip:
      description: 如果您需要覆盖用于 mDNS 通告的 IP 地址。（例如，在 Docker 中使用网络隔离，并配合处于反射器模式的 `avahi-daemon` 等 mDNS 转发器）
      required: false
      type: list
    filter:
      description: 用于筛选要包含在 HomeKit 中或从 HomeKit 中排除的实体。（[配置筛选器](#configure-filter)）
      required: false
      type: map
      keys:
        include_domains:
          description: 要包含的域（domain）。
          required: false
          type: list
        include_entity_globs:
          description: 包含所有匹配所列模式的实体（例如，`binary_sensor.*_motion`）。
          required: false
          type: list
        include_entities:
          description: 要包含的实体。
          required: false
          type: list
        exclude_domains:
          description: 要排除的域。
          required: false
          type: list
        exclude_entity_globs:
          description: 排除所有匹配所列模式的实体（例如，`sensor.*_motion`）。
          required: false
          type: list
        exclude_entities:
          description: 要排除的实体。
          required: false
          type: list
    entity_config:
      description: 针对特定实体的配置。所有下级键都是相应域的实体 ID（entity id），例如 `alarm_control_panel.alarm`。
      required: false
      type: map
      keys:
        '`ENTITY_ID`':
          description: 针对特定实体的附加选项。
          required: false
          type: map
          keys:
            name:
              description: 实体在 HomeKit 中显示的名称。HomeKit 会在首次运行时缓存该名称，因此必须[重置](#resetting-accessories)配件才能使任何更改生效。
              required: false
              type: string
            linked_battery_sensor:
              description: 用作配件电池的 `sensor` 实体的 `entity_id`。
              required: false
              type: string
            linked_doorbell_sensor:
              description: 用作 `lock` 或 `camera` 配件门铃传感器以启用门铃通知的 `binary_sensor` 或 `event` 实体的 `entity_id`。
              required: false
              type: string
            linked_filter_change_indication_binary_sensor:
              description: 用作空气净化器配件滤网需要更换指示器的 `binary_sensor` 实体的 `entity_id`。
              required: false
              type: string
            linked_filter_life_level_sensor:
              description: 用作空气净化器配件滤网寿命水平的 `sensor` 实体的 `entity_id`。
              required: false
              type: string
            linked_humidity_sensor:
              description: 用作加湿器/除湿器配件湿度传感器的 `sensor` 实体的 `entity_id`。
              required: false
              type: string
            linked_pm25_sensor:
              description: 用作空气净化器配件 PM2.5 传感器的 `sensor` 实体的 `entity_id`。设置后，`fan` 配件的 `type` 将默认为 `air_purifier`。
              required: false
              type: string
            linked_motion_sensor:
              description: 用作摄像头配件运动传感器以启用运动通知的 `binary_sensor` 或 `event` 实体的 `entity_id`。
              required: false
              type: string
            linked_obstruction_sensor:
              description: 用作车库门（cover）配件障碍物传感器以启用障碍物状态跟踪的 `binary_sensor` 实体的 `entity_id`。
              required: false
              type: string
            linked_temperature_sensor:
              description: 用作空气净化器配件温度传感器的 `sensor` 实体的 `entity_id`。
              required: false
              type: string
            linked_valve_duration:
              description: 用作阀门开关（开关类型为 `faucet`、`shower`、`sprinkler` 或 `valve`）或阀门配件默认运行时长的 `input_number` 或 `number` 实体的 `entity_id`。为 `linked_valve_duration` 配置的实体的状态、最小值、最大值和步长必须以秒为单位。
              required: false
              type: string
            linked_valve_end_time:
              description: 用于计算阀门开关（开关类型为 `faucet`、`shower`、`sprinkler` 或 `valve`）或阀门配件剩余时间的 `sensor`（时间戳）实体的 `entity_id`。结束时间必须由 Home Assistant 维护。HomeKit 不会更新此传感器的状态。最大值根据为 `linked_valve_duration` 配置的实体设置，或使用默认值 48 小时。
              required: false
              type: string
            low_battery_threshold:
              description: 配件开始报告低电量之前的最低电池电量。
              required: false
              type: integer
              default: 20
            code:
              description: 用于`布防/撤防`警报器或`上锁/解锁`门锁的代码。仅适用于 `alarm_control_panel` 或 `lock` 实体。
              required: false
              type: string
              default: '`<No code>`'
            feature_list:
              description: 仅适用于 `media_player` 实体。要为给定实体添加的功能字典列表。类似于平台模式。
              required: false
              type: list
              keys:
                feature:
                  description: 要添加到实体表示中的功能名称。有效功能包括 `on_off`、`play_pause`、`play_stop` 和 `toggle_mute`。media_player 实体必须支持该功能才有效。
                  required: true
                  type: string
            type:
              description: 仅适用于 `switch`、`fan`、`climate` 和 `valve` 实体。要在 HomeKit 中创建的配件类型。`switch` 实体的有效类型为 `faucet`、`outlet`、`shower`、`sprinkler`、`switch` 和 `valve`。`fan` 实体的有效类型为 `fan` 和 `air_purifier`。`climate` 实体的有效类型为 `heater_cooler` 和 `thermostat`。`valve` 实体的有效类型为 `faucet`、`shower`、`sprinkler` 和 `valve`。对于 `climate` 实体，如果保持未设置，则会自动选择类型。
              required: false
              type: string
              default: "`switch` for `switch` entities, `fan` for `fan` entities, chosen automatically for `climate` entities, and `valve` for `valve` entities"
            stream_count:
              description: 仅适用于 `camera` 实体。摄像头可以支持的并发流数量。
              required: false
              type: integer
              default: 3
            stream_address:
              description: 仅适用于 `camera` 实体。向 RTP 客户端推流时使用的源 IP 地址。如果您的 Home Assistant 主机有多个网络接口，可能需要选择特定的 IP。
              required: false
              type: string
              default: local IP from Home Assistant
            stream_source:
              description: 仅适用于 `camera` 实体。用作流源的 URL、文件或其他有效的 FFmpeg 输入字符串，而不是默认的摄像头源。对于不原生支持流媒体（MJPEG）的摄像头实体，此项为必填。如果在流源中未找到 `-i`，则会将其前置以构建 FFmpeg 输入。
              required: false
              type: string
              default: stream source from camera entity
            support_audio:
              description: 仅适用于 `camera` 实体。摄像头是否支持音频。除非此标志设置为 `True`，否则音频将被禁用。
              required: false
              type: boolean
              default: '`False`'
            max_width:
              description: 仅适用于 `camera` 实体。摄像头支持的最大宽度。用于生成通告的视频分辨率。
              required: false
              type: integer
              default: 1920
            max_height:
              description: 仅适用于 `camera` 实体。摄像头支持的最大高度。用于生成通告的视频分辨率。
              required: false
              type: integer
              default: 1080
            max_fps:
              description: 仅适用于 `camera` 实体。摄像头支持的最大 FPS（每秒帧数）。用于生成通告的视频分辨率。
              required: false
              type: integer
              default: 30
            audio_map:
              description: 仅适用于 `camera` 实体。用于纯音频流的 FFmpeg [流选择映射](https://ffmpeg.org/ffmpeg.html#Stream-selection)。默认选择输入流中的第一个音频流。如果您的输入流有多个音频流，则可能需要调整此项。
              required: false
              type: string
              default: '`0:a:0`'
            video_map:
              description: 仅适用于 `camera` 实体。用于纯视频流的 FFmpeg [流选择映射](https://ffmpeg.org/ffmpeg.html#Stream-selection)。默认选择输入流中的第一个视频流。如果您的输入流有多个视频流，则可能需要调整此项。
              required: false
              type: string
              default: '`0:v:0`'
            audio_packet_size:
              description: 仅适用于 `camera` 实体。用于向 HomeKit 客户端推流音频的 RTP 数据包大小。
              required: false
              type: integer
              default: 188
            video_packet_size:
              description: 仅适用于 `camera` 实体。用于向 HomeKit 客户端推流视频的 RTP 数据包大小。
              required: false
              type: integer
              default: 1316
            video_codec:
              description: 仅适用于 `camera` 实体。用于转码的 FFmpeg 视频编解码器。当视频源已经使用 `H264`（MPEG4）编码时，`copy` 选项可以降低 CPU 负载。`h264_v4l2m2m` 可在支持的硬件上使用，例如 Raspberry Pi，以将编码卸载到硬件。`h264_omx` 选项仅适用于自定义 FFmpeg 构建，并可在 Raspberry Pi 上启用 GPU 硬件加速。
              required: false
              type: string
              default: libx264
              available options: copy, libx264, h264_v4l2m2m, h264_omx, h264_qsv
            video_profile_names:
              description: 仅适用于 `camera` 实体。用于转码的 FFmpeg 视频配置文件名称，仅在 `video_codec` 不是 `copy` 时相关。某些编码器（例如 Raspberry Pi 的 `h264_v4l2m2m`）不使用标准的 `["baseline", "main", "high"]` 配置文件名称，而是期望 `["0", "2", "4"]`。如有需要，可使用此选项覆盖默认名称。
              required: false
              type: list
              default: ["baseline", "main", "high"]
            audio_codec:
              description: 仅适用于 `camera` 实体。用于转码的 FFmpeg 音频编解码器。当音频源已经使用 `libopus` 编码时，`copy` 选项可以降低 CPU 负载。
              required: false
              type: string
              default: libopus
              available options: copy, libopus
            co_threshold:
              description: 仅适用于 `device_class` 为 `carbon_monoxide` 的 `sensor` 实体。用作 HomeKit 向用户发出警告/通知的阈值。
              required: false
              type: integer
              default: 25
            co2_threshold:
              description: 仅适用于 `device_class` 为 `carbon_dioxide` 或 `entity_id` 中包含 `co2` 的 `sensor` 实体。用作 HomeKit 向用户发出警告/通知的阈值。
              required: false
              type: integer
              default: 1000
    devices:
      description: 为所有匹配的设备 ID 包含设备触发器。建议改为在 UI 中通过选项进行配置。
      required: false
      type: list                
{% endconfiguration %}

## 设置
要在 Home Assistant 中启用 HomeKit Bridge 集成，请在您的配置文件中添加以下内容：

```yaml
# Example for HomeKit setup
homekit:
```

Home Assistant 启动后，实体（entity）（取决于过滤器）如果[受支持](#supported-integrations)，就会暴露给 HomeKit。要添加它们：

1. 打开 Home Assistant 前端。如以下示例所示，将显示一个新卡片，其中包含配对二维码和 `pin code`。注意：如果未显示 PIN 码，请检查 Home Assistant 界面左下角的“通知”（铃铛图标）。
2. 打开 Apple 的 `Home` 应用。
3. 点击 `Add Accessory`，然后扫描二维码，或选择 `Don't Have a Code or Can't Scan?` 并选择 `Home Assistant Bridge`。
4. 点击 `Add Anyway`，确认您正在添加一个 `Uncertified Accessory`。
5. 输入 `PIN` 码（如果已扫描二维码，则跳过此步骤）。
6. 按照设置流程点击 `Next`，最后点击右上角的 `Done`。
7. 现在 `Home Assistant Bridge` 和配件应已列在 `Home` 应用中。

设置完成后，您应该能够通过 Apple 的 Home 和 Siri 控制 Home Assistant 的集成。

<p class='img'>
  <img src='/home-assistant/images/screenshots/homekit_pairing_example.png' />
</p>

## 迁移 Home Assistant 安装

如果您在迁移到新的 Home Assistant 设备或安装时希望保留 HomeKit 配对，除了复制配置文件外，还需要复制配置目录中的 `.storage/homekit.*` 文件。请注意，根据您的操作系统，该文件夹通常默认是隐藏的。

在复制之前，请确保先完全停止旧的和新的 Home Assistant 实例，否则将无法正常工作。

## 注意事项

### 配件 ID

目前，此集成使用 `entity_id` 为 `HomeKit` 生成唯一的 `accessory id (aid)`。`aid` 用于标识设备并保存为其所做的所有配置。但是，这意味着如果您决定更改一个没有 `unique_id` 的 `entity_id`，则在 `Home` 应用中为此配件所做的所有配置都将丢失。

### 设备数量限制

HomeKit Accessory Protocol 规范仅允许每个桥接最多 150 个唯一配件（`aid`）。在配置过滤器时请注意这一点。如果您计划超过 150 个设备的限制，可以创建多个桥接。如果您需要通过 `entity_config` 为某些实体进行特定配置，请确保将它们添加到通过 `YAML` 配置的桥接中。

### 多个 HomeKit 实例

如果您通过 UI 创建 HomeKit 集成（例如，**设置** > **设备与服务**），则必须**仅**通过 UI 进行配置。虽然 UI 目前提供的配置选项有限，但任何尝试通过 {% term "`configuration.yaml`" %} 文件配置在 UI 中创建的 HomeKit 实例，都会导致在另一个端口上运行另一个 HomeKit 实例。

建议仅在 UI 中编辑在 UI 中创建的 HomeKit 实例，同样，仅在 YAML 中编辑在 YAML 中创建的 HomeKit 实例。

### 恒温配件类型

气候（climate）实体以两种配件类型之一暴露给 HomeKit。提供两种或更多风速或可关闭摆动模式的空调和热泵会被列为 Heater Cooler（暖风冷风）配件类型。这将模式、目标温度、制热和制冷阈值、风速和摆动放在一个磁贴上，与设备的工作方式相匹配。其他所有设备（例如中央恒温器）则作为 Thermostat（恒温器）配件暴露。控制目标湿度的气候实体始终保持为 Thermostat，因为 Heater Cooler 配件无法控制湿度。

此选择是在实体首次添加到 HomeKit 时自动做出的。在此功能引入之前已暴露的实体会保留其 Thermostat 配件，您可以随时将它们切换为 Heater Cooler 配件。

您也可以随时自行选择配件类型。对于在 UI 中创建的桥接，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，在 HomeKit 桥接上选择 **Configure**，并在 climate 步骤中为每个气候实体选择 **Thermostat** 或 **Heater Cooler**。对于在 YAML 中设置的桥接，请在 `entity_config` 中将实体的 `type` 设置为 `heater_cooler` 或 `thermostat`：

```yaml
# Example configuration.yaml entry
homekit:
  entity_config:
    climate.living_room:
      type: heater_cooler
```

配件会保留其标识符（由实体 ID 派生），因此在配件类型更改时，其房间分配和名称都会保留。任何引用旧控件的 Home 应用场景或自动化可能需要针对新磁贴重新创建。

### 配件模式

在将摄像头、基于活动的遥控器（支持活动的 `remote`）、锁或电视媒体播放器（设备类为 `tv` 或 `receiver` 的 `media_player`）暴露给 HomeKit 时，必须将 `mode` 设置为 `accessory`，并且应设置相关的 `include` 过滤器以仅包含单个实体。

要在 UI 中快速添加所有配件模式实体：

1. 通过 UI 创建一个新桥接（例如，**{% my config_flow_start title="Settings > Devices & services" domain=page.ha_domain %}**）。
2. 选择 `media_player`、`remote`、`lock` 和 `camera` 域。
3. 正常完成流程。
4. 将为每个尚未拥有条目的、必须以配件模式运行的实体创建额外的 HomeKit 条目。
5. 如果您已经为非配件模式实体创建了另一个 HomeKit 桥接，则可以安全地移除新桥接。
6. [配对每个桥接或配件](#setup)。

要以配件模式添加单个实体：

1. 通过 UI 创建一个新桥接（例如，**{% my config_flow_start title="Settings > Devices & services" domain=page.ha_domain %}**）
2. 在配对桥接之前，访问该桥接的选项。
3. 将模式更改为 `accessory`
4. 选择实体。
5. 完成选项流程
6. [配对该配件](#setup)。

### HomeKit Secure Video

摄像头可以在检测到移动时录制到 HomeKit Secure Video。这需要：

- 一个家庭中枢（home hub）和 iCloud+ 计划。
- 摄像头处于[配件模式](#accessory-mode)。
- 摄像头的一个移动传感器。当它属于同一设备时，或通过 `linked_motion_sensor` 时，会自动关联。

要开启此功能，请前往 **设置** > **设备与服务**，在摄像头的 HomeKit 条目上选择 **Configure**，并将 **Camera mode** 设置为 **HomeKit Secure Video (H.264 recording)**。然后在 Home 应用中为摄像头开启录制。

每次录制都会运行 FFmpeg，将视频编码为家庭中枢选择的格式。这需要性能较好的 CPU。如果摄像头设置为原生 H.264（`video_codec: copy`），则流会按原样录制。此时摄像头必须发送关键帧间隔为 4 秒或更短的 H.264。每次录制都会打开自己的摄像头连接。没有预缓冲时，录制的第一部分会等待摄像头的下一个关键帧。使用转码时，这可能超过家庭中枢的等待时间，因此请尽可能使用原生 H.264。

没有预缓冲，因此移动事件的前几秒不会出现在录制中。在 Home 应用中关闭摄像头也会停止实时视频和快照。

录制内容通过随机 TCP 端口发送到家庭中枢，该端口在每次启动时都会更改。Docker 端口映射无法转发它，因此请使用主机网络。另请参阅[防火墙](#firewall)。

## 配置过滤器

默认情况下，除[隐藏实体](/home-assistant/docs/configuration/customizing-entities/#hidden-entities)和分类实体（config、diagnostic 和 system 实体）之外的所有实体都会被包含。要限制哪些实体暴露给 `HomeKit`，您可以使用 `filter` 参数。请记住，只有[受支持的集成](#supported-integrations)才能被添加。

```yaml
# Example filter to include specified domains and exclude specified entities
homekit:
  filter:
    include_domains:
      - alarm_control_panel
      - light
    include_entity_globs:
      - binary_sensor.*_occupancy
    exclude_entities:
      - light.kitchen_light
```

{% include common-tasks/filters.md %}

隐藏实体和分类实体（config、diagnostic 和 system 实体）不会被包含，除非它们被 `include_entity_globs` 或 `include_entities` 显式匹配，或在包含模式下在 UI 中被选中。

## Docker 网络隔离

即使在启用了网络隔离的临时 Docker 容器中（例如，不使用主机网络），也可以使用 `advertise_ip` 选项来运行此集成。

您可能需要在 Home Assistant 的[网络配置](/home-assistant/integrations/network)中设置其使用的默认网络接口。

要使用 `advertise_ip`，请将该选项添加到您的 `homekit` 配置中：

```yaml
homekit:
  advertise_ip: "STATIC_IP_OF_YOUR_DOCKER_HOST"
```

重启您的 Home Assistant 实例。此功能需要在 Docker 主机上运行 mDNS 转发器，例如以反射器模式运行的 `avahi-daemon`。

## 防火墙

如果您的 Home Assistant 系统上配置了防火墙，请确保打开以下端口：

- UDP：5353
- TCP：21063（或集成设置中配置/使用的 `port`）。
- TCP：启用 [HomeKit Secure Video](#homekit-secure-video) 时每个摄像头一个随机端口。它在每次启动时都会更改，因此请允许来自家庭中枢的所有 TCP 端口。

## 受支持的集成

目前支持以下集成：

| 集成                                                          | 类型名称               | 描述                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| alarm_control_panel                                           | SecuritySystem         | 所有安防系统。                                                                                                                                                                                                                                                                                                                                                                                                                        |
| automation / button / input_boolean / input_button / lawn_mower / remote / scene / script / vacuum | Switch                 | 全部表示为开关。                                                                                                                                                                                                                                                                                                                                                                                                                 |
| input_select / select                                         | Switch                 | 表示为一个电源插排，每个选项对应一个按钮。                                                                                                                                                                                                                                                                                                                                                                                   |
| binary_sensor                                                 | Sensor                 | 支持 `co2`、`door`、`garage_door`、`gas`、`moisture`、`motion`、`occupancy`、`opening`、`smoke` 和 `window` 设备类。其他情况默认使用 `occupancy` 设备类。                                                                                                                                                                                                                                            |
| camera                                                        | Camera                 | 所有摄像头设备。配件模式下的摄像头可以录制到 [HomeKit Secure Video](#homekit-secure-video)。                                                                                                                                                                                                                                                                                                                     |
| climate                                                       | Thermostat             | 所有气候设备。                                                                                                                                                                                                                                                                                                                                                                                                                         |
| cover                                                         | GarageDoorOpener       | 所有支持 `open` 和 `close` 且 `device_class` 为 `garage` 或 `gate` 的卷帘（cover）。                                                                                                                                                                                                                                                                                                                                              |
| cover                                                         | WindowCovering         | 所有支持 `set_cover_position` 的卷帘。                                                                                                                                                                                                                                                                                                                                                                                                |
| cover                                                         | Door                   | 所有支持 `set_cover_position` 且 `device_class` 为 `door` 的卷帘。                                                                                                                                                                                                                                                                                                                                                        |
| cover                                                         | WindowCovering         | 所有通过值映射支持 `open_cover` 和 `close_cover` 的卷帘。（`open` -> `>=50`；`close` -> `<50`）                                                                                                                                                                                                                                                                                                                           |
| cover                                                         | WindowCovering         | 所有通过值映射支持 `open_cover`、`stop_cover` 和 `close_cover` 的卷帘。（`open` -> `>70`；`close` -> `<30`；`stop` -> 介于两者之间的任何值）                                                                                                                                                                                                                                                                            |
| device_tracker / person                                       | Sensor                 | 支持 `occupancy` 设备类。                                                                                                                                                                                                                                                                                                                                                                                                        |
| fan                                                           | Fan / AirPurifier      | 支持 `on / off`、`direction` 和 `oscillating`。默认表示为风扇，但可以通过 `entity_config` 中的 `type` 更改。当存在关联的 PM2.5 传感器时，默认为空气净化器。                                                                                                                                                                                                                                                                                                                                                                                       |
| fan                                                           | Fan / AirPurifier      | 所有通过值映射支持 `speed` 和 `speed_list` 的风扇：假定 `speed_list` 包含按升序排列的值。HomeKit 的数值范围映射到 `speed_list` 中相应的条目。`speed_list` 的第一个条目应等同于 `off`，以匹配 HomeKit 的风扇速度概念。（示例：`speed_list` = [`off`, `low`, `high`]；`off` -> `<= 33`；`low` -> 介于 `33` 和 `66` 之间；`high` -> `> 66`）。对于表示为空气净化器的风扇同样适用（见上文）。 |
| humidifier                                                    | HumidifierDehumidifier | 加湿器和除湿器设备。                                                                                                                                                                                                                                                                                                                                                                                                         |
| light                                                         | Light                  | 支持 `on / off`、`brightness` 和 `rgb_color`。                                                                                                                                                                                                                                                                                                                                                                                        |
| lock                                                          | DoorLock               | 支持 `lock / unlock`。门铃事件/传感器可以通过 `linked_doorbell_sensor` 关联。                                                                                                                                                                                                                                                                                                                                                                                                             |
| media_player                                                  | MediaPlayer            | 表示为一系列开关，根据实体的 `supported_features` 和 `entity_config` 中指定的 `mode` 列表，控制 `on / off`、`play / pause`、`play / stop` 或 `mute`。                                                                                                                                                                                                                                         |
| media_player                                                  | TelevisionMediaPlayer  | 所有 `device_class` 为 `tv` 的媒体播放器。在 HomeKit 中表示为电视和遥控器配件，根据实体的 `supported_features` 控制 `on / off`、`play / pause`、`select source` 或 `volume increase / decrease`。需要 iOS 12.2/macOS 10.14.4 或更高版本。                                                                                                                                       |
| media_player                                                  | ReceiverMediaPlayer    | 所有 `device_class` 为 `receiver` 的媒体播放器。在 HomeKit 中表示为接收器和遥控器配件，根据实体的 `supported_features` 控制 `on / off`、`play / pause`、`select source` 或 `volume increase / decrease`。需要 iOS 12.2/macOS 10.14.4 或更高版本。                                                                                                                                   |
| sensor                                                        | TemperatureSensor      | 所有 `unit_of_measurement` 为 `°C` 或 `°F` 且 `device_class` 为 `temperature` 的传感器。                                                                                                                                                                                                                                                                                                                                 |
| sensor                                                        | HumiditySensor         | 所有 `unit_of_measurement` 为 `%` 且 `device_class` 为 `humidity` 的传感器。                                                                                                                                                                                                                                                                                                                                             |
| sensor                                                        | AirQualitySensor       | 所有 `entity_id` 中包含 `gas`/`pm10`/`pm25`，或 `device_class` 为 `gas`/`pm10`/`pm25`/`nitrogen_dioxide`/`ozone`/`sulphur_dioxide`/`volatile_organic_compounds` 的传感器。VOC 映射使用世界卫生组织（WHO）发布的欧洲 IAQ 指南。                                                                                                                                         |
| sensor                                                        | CarbonMonoxideSensor   | 所有 `device_class` 为 `carbon_monoxide` 的传感器                                                                                                                                                                                                                                                                                                                                                                                           |
| sensor                                                        | CarbonDioxideSensor    | 所有 `entity_id` 中包含 `co2`，或 `device_class` 为 `carbon_dioxide` 的传感器                                                                                                                                                                                                                                                                                                                                                    |
| 传感器                                                        | LightSensor            | 所有 `unit_of_measurement` 为 `lm` 或 `lx`，或 `device_class` 为 `illuminance` 的传感器                                                                                                                                                                                                                                                                                                                                   |
| 开关                                                        | Switch                 | 默认表示为开关，但可以通过 `entity_config` 中的 `type` 进行更改。阀门开关（类型为 `faucet`、`shower`、`sprinkler` 或 `valve`）可以通过 `linked_valve_duration` 和 `linked_valve_end_time` 进行关联。                                                                                                                                                                                                                                                                                                                                                |
| water_heater                                                  | WaterHeater            | 所有 `water_heater` 设备。                                                                                                                                                                                                                                                                                                                                                                                                                  |
| device_automation                                             | DeviceTriggerAccessory | 所有支持触发器的设备。                                                                                                                                                                                                                                                                                                                                                                                                           |
| 阀门                                                         | Valve                  | 默认表示为通用阀门，但可以通过 `entity_config` 中的 `type` 进行更改。阀门实体（类型为 `faucet`、`shower`、`sprinkler` 或 `valve`）可以通过 `linked_valve_duration` 和 `linked_valve_end_time` 进行关联。                                                                                                                                                                                                                                                                             |

# 设备触发器

支持触发器的设备可以通过在 **{% my integrations title="Settings > Devices & services" %}** 中访问桥接器的选项来添加到桥接器中。

桥接的设备触发器在无状态可编程开关上表示为单次按下按钮。这允许在设备触发器触发时运行 HomeKit 自动化。由于 Apple Home 应用目前只显示按钮的编号而不显示名称，用户可能会发现在 `Eve for HomeKit` 应用中更容易识别按钮的名称。

## iOS 遥控小组件

以 `TelevisionMediaPlayer` 和 `ReceiverMediaPlayer` 暴露的实体可以在控制中心的 Apple 遥控器小组件中进行控制。播放、暂停、音量增大和音量减小应根据实体的 `supported_features` 开箱即用。但是，如果您的电视可以通过 `media_player` 实体之外的其他方式控制（例如，向红外发射器执行操作），则可以构建自动化来利用这些事件。

当在控制中心遥控小组件中按下某个按键时，将触发 `homekit_tv_remote_key_pressed` 事件。按键名称将在事件数据的 `key_name` 字段中提供。示例：

```yaml
automation:
  triggers:
    - trigger: event
      event_type: homekit_tv_remote_key_pressed
      event_data:
        key_name: arrow_right

  # Send the arrow right key via a Broadlink IR blaster
  actions:
    - action: remote.send_command
      target:
        entity_id: remote.living_room_ir_blaster
      data:
        command: b64:YOUR_IR_CODE
```

## 事件

HomeKit 集成会发出 `homekit_state_change` 事件。这些事件可用于自动化中，以了解实体的状态何时从 HomeKit 发生更改。

```yaml
# Example for handling a HomeKit event
automation:
  triggers:
    - trigger: event
      event_type: homekit_state_change
      event_data:
        entity_id: cover.garage_door
        action: open_cover
  actions:
    - action: persistent_notification.create
      data:
        message: "The garage door got opened via HomeKit"
```

{% include integrations/actions.md %}

## 故障排除

### 所有或部分设备间歇性无响应

HomeKit 很大程度上依赖您的家庭中枢来跟踪蓝牙设备。此外，每个家庭中枢都必须跟踪您桥接的每个 HomeKit 配件。如果您有很多配件，尤其是摄像头或蓝牙设备，**请考虑在较旧的家庭中枢上禁用 HomeKit**。

#### 以下测试是在 Home Assistant 2021.6（HAP-python 3.5.0）和 iOS/tvOS 14.6 上进行的

以下家庭中枢在测试 400 个配件时表现出色：

- HomePod
- HomePod Mini
- Apple TV 4k Gen 2（使用以太网而非 Wi-Fi 时效果最佳）

以下家庭中枢在测试 300 个配件时表现出色：

- Apple TV 4k Gen 1（使用以太网而非 Wi-Fi 时效果最佳）

以下家庭中枢被报告在配件较多时会出现问题：

- Apple TV HD
- 各种 iPad 型号

### 通过 YAML 创建时的重置

 1. 在 **{% my integrations %}** 面板中删除 `HomeKit` 集成。
 2. **重启** Home Assistant。
 3. 配置将自动从 YAML 重新导入。
 4. [配对桥接器或配件](#setup)。

### 通过 **集成** 面板创建时的重置

 1. 在 **集成** 面板中删除 `HomeKit` 集成。
 2. 在 **集成** 面板中重新创建 `HomeKit` 集成。
 3. [配对桥接器或配件](#setup)。

### 配对期间的错误

如果您在配对期间遇到任何问题，请确保将以下内容添加到您的 {% term "`configuration.yaml`" %} 中，以尝试确定问题所在。

```yaml
logger:
  default: warning
  logs:
    homeassistant.components.homekit: debug
    pyhap: debug
```

按照上述说明进行重置。

### 最小配置

如果在尝试（[配对期间的错误](#errors-during-pairing)）中的步骤后配对仍然失败，可能是由某个特定实体引起的。尝试使用如下最小配置进行重置：

```yaml
homekit:
  filter:
    include_entities:
      - demo.demo
```

#### PIN 码未显示为持久状态

您可能已经配对了 `Home Assistant Bridge`。如果没有，请按照上述说明进行重置。

#### `Home Assistant Bridge` 未出现在家庭应用中（用于配对）

这通常与设置和网络有关。请务必检查下面的其他问题，但可能有用的方法包括：

- 检查您的路由器配置
- 尝试使用 Wi-Fi **和** 局域网
- 更改默认[端口](#port)

请记住，iOS 设备需要与 Home Assistant 设备处于同一本地网络中才能进行配对。

#### `Home Assistant Bridge` 未出现在家庭应用中（用于配对）- Docker

在您的 `docker-compose.yaml` 中设置 `network_mode: host`。如果您还有其他问题，这个 [issue](https://github.com/home-assistant/core/issues/15692) 可能会有所帮助。

您也可以尝试在反射器模式下使用 `avahi-daemon`，并配合 `advertise_ip` 选项，参见上文。

#### `Home Assistant Bridge` 未出现在家庭应用中（用于配对）- VirtualBox

将网络模式配置为 `networkbridge`。否则 Home Assistant Bridge 将不会暴露到网络中。

#### 配件未出现在家庭应用中（用于配对）- 使用 macvtap 适配器的 Libvirt QEMU/KVM 虚拟机

详情请参阅[零配置网络](/home-assistant/integrations/zeroconf/#troubleshooting)集成。

#### 配对卡住 - zeroconf 错误

配对最终失败，您可能会看到错误消息 `NonUniqueNameException`，您可能需要在 `zeroconf` 集成配置中启用 `default_interface: true`，并设置一个唯一的名称，例如 `name: MyHASS42`。
  
如果您之前已经配对过（即使未成功），您可能需要删除 `.homekit.state` 文件才能再次成功配对。参见[配对期间的错误](#errors-during-pairing)。

#### 配对卡住 - 仅在调试配置下有效

当过滤器设置为仅包含 `demo.demo` 时配对正常，但在正常配置下失败。参见[特定实体不起作用](#specific-entity-doesnt-work)

#### 配对卡住 - 无错误

1. 确保您没有尝试添加超过 150 个配件，参见[设备限制](#device-limit)。在极少数情况下，您的某个实体与 HomeKit 集成不兼容。使用[过滤器](#configure-filter)找出是哪一个。欢迎在 `home-assistant` 仓库中提交新的 issue，以便我们解决它。
2. 检查日志，并搜索 `Starting accessory Home Assistant Bridge on address`。确保 Home Assistant Bridge 连接到了正确的网络接口。如果没有，请显式设置 `homekit.ip_address` 配置变量。

### 正常使用中的问题

#### 桥接器自发解除配对

多位用户报告 iOS 12 及更早版本的设备会自发移除配对。请确保所有对家庭拥有管理员权限的 iOS 设备都运行 iOS 13 或更高版本。如果您无法将设备更新到 iOS 13，请在设备的 iCloud 设置中禁用 `Home`。

#### 我的实体没有显示

检查您的实体的域是否[受支持](#supported-integrations)。如果是，请检查您的[过滤器](#configure-filter)设置。确保拼写正确，尤其是在使用 `include_entities` 时。

#### HomeKit 在第二个 Home Assistant 实例上不起作用

要在同一本地网络上将 HomeKit 集成与多个不同的 Home Assistant 实例一起使用，您需要为其中至少一个设置自定义名称。[config/name](#name)

#### 特定实体不起作用

尽管我们尽了最大努力，但仍有一些实体尚不能与 HomeKit 集成一起使用。结果是配对完全失败，或者所有 Home Assistant 配件都停止工作。使用过滤器确定是哪个实体导致了问题。最好的方法是逐步添加更多实体进行配对尝试。如果成功，请取消配对并重复，直到找到导致问题的实体。为了帮助他人和开发者，请在此处提交新的 issue：[core/issues/new](https://github.com/home-assistant/core/issues/new)

如果您的 iCloud 账户登录了任何 iOS 12.x 设备，`device_class: tv` 或 `device_class: receiver` 的媒体播放器实体可能会触发此情况。过滤该实体或将 iOS 12.x 设备从 iCloud 注销，重启其他设备后应该可以解决此问题。

#### 所有配件都显示为无响应

有报告称路由器中的 IGMP 设置会导致 HomeKit 出现问题。这导致 Home Assistant（重新）启动几分钟后，所有 Home Assistant HomeKit 配件都停止响应。如果您遇到此问题，请仔细检查路由器的 IGMP 设置。默认的 IGMP 设置通常效果最好。

参见[特定实体不起作用](#specific-entity-doesnt-work)

#### 配件无响应 - 重启或更新后

参见[重置配件](#resetting-accessories)和[取消配对与重新配对](#unpairing-and-re-pairing)。

#### 关联的电池传感器未被识别

尝试从 HomeKit 中移除该实体，然后重新添加。如果您将此配置选项添加到 HomeKit 中已有的实体，则对该实体的配置选项所做的任何更改，在该配件从 HomeKit 中移除并重新添加之前都不会生效。参见[重置配件](#resetting-accessories)。

#### 我的媒体播放器没有显示为电视或接收器配件

`device_class: tv` 或 `device_class: receiver` 的媒体播放器实体将在运行 iOS 12.2/macOS 10.14.4 或更高版本的设备上显示为电视或接收器配件。如有需要，请尝试从 HomeKit 中移除该实体然后重新添加，尤其是当该 `media_player` 之前被暴露为一系列开关时。对现有配件所做的任何更改（包括更改支持的功能），在该配件从 HomeKit 中移除并重新添加之前都不会生效。参见[重置配件](#resetting-accessories)。

[通用媒体播放器](/home-assistant/integrations/universal/#harmony-remote-example)有一个示例，展示如何使用它来包装现有实体，使其能够在 HomeKit 中用作电视配件。

#### 无法控制电视媒体播放器的音量？

音量和播放/暂停控件将显示在遥控应用或控制中心中。如果您的电视支持通过 Home Assistant 控制音量，您可以在屏幕上选中遥控器时，使用设备侧面的音量按钮来控制音量。

#### 摄像头视频无法串流

确保 [`ffmpeg`](/home-assistant/integrations/ffmpeg) 集成配置正确。验证您的视频流可以直接使用 `ffplay <stream_source>` 或 [VLC Media Player](https://www.videolan.org/) 播放。如果您更改了摄像头的实体配置，可能需要[重置配件](#resetting-accessories)。

#### 摄像头串流不稳定或缓慢

如果您的摄像头支持原生 H.264 流，Home Assistant 可以避免转换视频流，这是一项开销很大的操作。要在通过 YAML 配置时启用原生 H.264 串流，请将 `video_codec` 更改为 `copy`。要在通过 UI 设置 HomeKit 时允许原生 H.264 串流，请在 UI 中转到 **设置** > **设备与服务**，点击您的 HomeKit Bridge 的 **选项**，然后在 `支持原生 H.264 流的摄像头` 屏幕上勾选您的摄像头对应的复选框。

#### 多个摄像头视频流

可以使用 `stream_count` 配置选项配置多个视频流。

#### 摄像头音频无法串流

确保摄像头的实体配置中 `support_audio` 为 `True`。

#### 摄像头移动通知

可以通过 `linked_motion_sensor` 配置设置关联移动传感器，以启用移动通知。

#### 门铃按钮通知

可以通过 `linked_doorbell_sensor` 配置设置关联门铃传感器，以启用移动通知。

#### 摄像头较多时 HomeKit 卡顿或设备响应缓慢

HomeKit 摄像头快照在拍摄快照期间会占用 HomeKit 连接。为避免此问题，请在[配件模式](#mode)下为每个摄像头创建一个单独的 `HomeKit` 实例。

#### 重置配件

您可以使用[重置配件](/home-assistant/actions/homekit.reset_accessory/)动作（action）配合一个或多个实体 ID 来重置配置可能已更改的配件。这在将媒体播放器的设备类别更改为 `tv`、关联电池，或 Home Assistant 为现有实体添加新的 HomeKit 功能支持时非常有用。

在较早版本的 Home Assistant 上，您可以通过从 HomeKit 中移除该实体（通过[过滤器](#configure-filter)）然后重新添加配件来重置配件。

无论采用哪种策略，配件的行为都将如同首次设置一样，因此您需要恢复名称、分组、房间、场景和/或自动化设置。

#### 取消配对与重新配对

HomeKit 集成会记住每个已配对设备的公钥。有时，由于配对失败，设备配对的公钥可能会丢失。如果一个或多个设备将配件显示为不可用，则可能需要取消配对并重新配对设备，以确保集成拥有每个已配对客户端的公钥。[取消配对配件或桥接器](/home-assistant/actions/homekit.unpair/)动作将强制移除所有配对，并允许与配件重新配对。从 UI 设置 HomeKit 时，这避免了有时耗时的删除并创建新实例的过程。

配件的行为将如同首次设置一样，因此您需要恢复名称、分组、房间、场景和/或自动化设置。

#### 空气质量传感器实体

HomeKit 提供五个值来表示空气质量：优（Excellent）、良（Good）、一般（Fair）、较差（Inferior）和差（Poor）。对于 Home Assistant 中的 PM2.5 传感器实体，使用原始密度值（µg/m3）根据 [2024 年美国 AQI](https://www.epa.gov/system/files/documents/2024-02/pm-naaqs-air-quality-index-fact-sheet.pdf) 标准确定对应的值。映射如下：

| HomeKit   | 美国 AQI                                 | PM2.5 µg/m³   |
|-----------|------------------------------------------|---------------|
| Excellent | Good (0-50)                              | 0.0 到 9.0    |
| Good      | Moderate (51-100)                        | 9.1 到 35.4   |
| Fair      | Unhealthy for Sensitive Groups (101-150) | 35.5 到 55.4  |
| Inferior  | Unhealthy (151-200)                      | 55.5 到 125.4 |
| Poor      | Very Unhealthy (201+)                    | 125.5+        |

臭氧和二氧化硫传感器实体使用 8 小时臭氧和 1 小时二氧化硫的美国 AQI 断点进行映射。该值首先转换为 ppb。臭氧传感器可以以 `ppb`、`ppm` 或 `µg/m³` 为单位报告。二氧化硫传感器可以以 `ppb` 或 `µg/m³` 为单位报告。没有单位或单位未在此列出的传感器，假定为以 `µg/m³` 报告。映射如下：

| HomeKit   | 美国 AQI                                 | 臭氧 ppb | 二氧化硫 ppb |
|-----------|------------------------------------------|-----------|---------------------|
| Excellent | Good (0-50)                              | 0 到 54   | 0 到 35             |
| Good      | Moderate (51-100)                        | 55 到 70  | 36 到 75            |
| Fair      | Unhealthy for Sensitive Groups (101-150) | 71 到 85  | 76 到 185           |
| Inferior  | Unhealthy (151-200)                      | 86 到 105 | 186 到 304          |
| Poor      | Very Unhealthy (201+)                    | 106+      | 305+                |
