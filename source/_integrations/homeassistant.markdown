---
description: 设置 Home Assistant 核心设置、自动化触发器和通用动作。
ha_release: 0.0
ha_domain: homeassistant
related:
  - docs: /docs/configuration/basic/
    title: 基本信息
  - docs: /docs/configuration/
  - docs: /docs/configuration/customizing-entities/
---

**Home Assistant Core** {% term integration %} 集成提供了通用实现，例如通用的 `homeassistant.turn_on` 动作。

## 在 YAML 中编辑常规设置

Home Assistant Core 集成还负责常规设置。这些设置在初始引导过程中定义，但之后你可以在 {% my general title="**Settings** > **System** > **General**" %} 下进行更改。有关详细步骤，请参阅[基本设置](/home-assistant/docs/configuration/basic/)。

如果你更喜欢使用 YAML 编辑，可以在 {% term "`configuration.yaml`" %} 文件中定义常规设置。
请注意，对于某些设置，如果它们是在 YAML 中定义的，则无法从 UI 中编辑。它们将显示为灰色或不可访问。

<p class='img'>
    <img class="no-shadow" src='/home-assistant/images/docs/configuration/coordinates-defined-in-yaml.png' alt='Screenshot showing coordinates cannot be edited because they are defined in configuration.yaml file'>
    截图显示坐标无法编辑，因为它们是在 configuration.yaml 文件中定义的。
</p>

要开始使用 YAML 中的常规设置，请按照以下步骤操作：

1. 将以下信息复制到你的 {% term "`configuration.yaml`" %} 文件中。

    ```yaml
    homeassistant:
      name: Home
      latitude: 32.87336
      longitude: 117.22743
      elevation: 430
      radius: 100
      unit_system: metric
      currency: USD
      country: US
      time_zone: "America/Los_Angeles"
      allowlist_external_dirs:
        - "/usr/var/dumping-ground"
        - "/tmp"
      allowlist_external_urls:
        - "http://images.com/image1.png"
      media_dirs:
        media: "/media"
        recordings: "/mnt/recordings"
      debug: false
    ```

2. 编辑每一项以适合你的家庭。

{% configuration %}
name:
  description: Home Assistant 运行位置的名称。
  required: false
  type: string
latitude:
  description: 计算日出和日落时间所需的位置纬度。
  required: false
  type: float
longitude:
  description: 计算日出和日落时间所需的位置经度。
  required: false
  type: float
elevation:
  description: 海拔高度（米）。影响日出数据。
  required: false
  type: integer
radius:
  description: 定义你所在位置区域的半径（米）。影响位置感知。
  required: false
  type: integer
unit_system:
  description: "`metric` 表示公制，`us_customary` 表示美制。这也会设置 temperature_unit，公制为摄氏度，美制为华氏度"
  required: false
  type: string
temperature_unit:
  description: "覆盖由 unit_system 设置的温度单位。`C` 表示摄氏度，`F` 表示华氏度。"
  required: false
  type: string
time_zone:
  description: "从 [Wikipedia 的 tz 数据库时区列表](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)的 **TZ** 列中选择你的时区"
  required: false
  type: string
currency:
  description: "从 [Wikipedia 的 ISO 4217 有效代码列表](https://en.wikipedia.org/wiki/ISO_4217#Active_codes)的 **Code** 列中选择你的货币代码"
  required: false
  type: string
  default: "EUR"
external_url:
  description: "可从互联网访问 Home Assistant 的 URL。例如：`https://example.duckdns.org:8123`。请注意，此设置只能包含协议、主机名和端口；不支持使用路径。也可以通过导航到 **{% my network title="Settings > System > Network" %}** 来配置。"
  required: false
  type: string
internal_url:
  description: "可从本地网络访问 Home Assistant 的 URL。例如：`http://192.168.0.10:8123`。请注意，此设置只能包含协议、主机名和端口；不支持使用路径。也可以通过导航到 **{% my network title="Settings > System > Network" %}** 来配置。"
  required: false
  type: string
customize:
  description: "[自定义](#editing-entity-settings-in-yaml)实体。"
  required: false
  type: string
customize_domain:
  description: "[自定义](#editing-entity-settings-in-yaml)某个域中的所有实体。"
  required: false
  type: string
customize_glob:
  description: "[自定义](#editing-entity-settings-in-yaml)匹配某个模式的实体。"
  required: false
  type: string
allowlist_external_dirs:
  description: "在默认值之外，允许集成读取或写入的额外文件夹。默认情况下，配置目录中的 `www` 文件夹以及 `media_dirs` 下列出的每个文件夹都已被允许，你无需在此处重复它们。只需添加这些默认值之外的目录。"
  required: false
  type: list
allowlist_external_urls:
  description: 可以获取的外部 URL 列表。URL 可以匹配特定资源（例如 `http://10.10.10.12/images/image1.jpg`），也可以是允许访问其中资源的相对路径（例如 `http://10.10.10.12/images` 将允许访问该路径下的任何内容）
  required: false
  type: list
media_dirs:
  description: 本地媒体源及其在磁盘上的路径的映射。
  required: false
  type: map
language:
  description: "Home Assistant 使用的默认语言。例如，这可能会影响语音助手使用的语言。语言应指定为 RFC 5646 语言标签，并且必须是 Home Assistant 已翻译的语言。"
  required: false
  type: string
  default: "en"
country:
  description: "Home Assistant 运行所在的国家/地区。例如，这可能会影响无线电设置以符合当地法规。国家/地区应指定为 ISO 3166.1 alpha-2 代码。从 [Wikipedia 的 ISO 31661 alpha-2 官方分配代码列表](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements)的 **Code** 列中选择你的国家/地区"
  required: false
  type: string
debug:
  description: 开启额外检查，将集成中的编程错误报告到日志。面向开发人员。要从集成获取更详细的日志消息，请改用[调试日志](/home-assistant/docs/configuration/troubleshooting/#enabling-debug-logging)。
  required: false
  type: boolean
  default: false
webrtc:
  description: 用于 WebRTC 视频流传输的[自定义 STUN 和 TURN 服务器列表](#custom-stun-and-turn-servers)。
  required: false
  type: map
{% endconfiguration %}

## 在 YAML 中编辑实体设置

Home Assistant Core 集成还负责实体设置。
默认情况下，你的所有设备都将可见，并具有由其域确定的默认图标。你可以通过更改其中一些参数来自定义首页的外观和感觉。这可以通过覆盖特定实体的属性来完成。

其中大多数设置可以从 UI 中更改。有关详细步骤，请参阅[自定义实体](/home-assistant/docs/configuration/customizing-entities/)。

如果你更喜欢使用 YAML 编辑，可以在 {% term "`configuration.yaml`" %} 文件中定义常规设置。

### 可能的值

{% configuration customize %}
friendly_name:
  description: "Sets the `friendly_name` state attribute of the entity. [Templates](/home-assistant/docs/templating/) and some integrations use this attribute. The UI shows this name only for entities without a [unique ID](/home-assistant/faq/unique_id/). To rename an entity that has a unique ID, use the UI instead, as described in [Changing the attributes of an entity](/home-assistant/docs/configuration/customizing-entities/#changing-the-attributes-of-an-entity)."
  required: false
  type: string
entity_picture:
  description: 用作实体图片的 URL。
  required: false
  type: string
icon:
  description: "[Material Design Icons](https://pictogrammers.com/library/mdi/) 中的任何图标。名称前加 `mdi:` 前缀，例如 `mdi:home`。注意：较新的图标可能尚未在当前的 Home Assistant 版本中可用。"
  required: false
  type: string
assumed_state:
  description: 对于具有假定状态的开关，将显示两个按钮（关闭、打开）而不是开关。通过将 `assumed_state` 设置为 `false`，你将获得默认的开关图标。
  required: false
  type: boolean
  default: true
device_class:
  description: 设置设备的类别，更改 UI 上显示的设备状态和图标（见下文）。它不会设置 `unit_of_measurement`。
  required: false
  type: device_class
  default: None
unit_of_measurement:
  description: 定义测量单位（如有）。对于具有 `device_class` 的传感器，单位必须是[该设备类别列出的单位](/home-assistant/integrations/sensor/#list-of-available-device-classes)之一。这也会影响历史可视化中作为连续值的图形呈现。缺少 `unit_of_measurement` 的传感器显示为离散值。
  required: false
  type: string
  default: None
initial_state:
  description: 设置自动化的初始状态，`on` 或 `off`。
  required: false
  type: boolean
  default: None
{% endconfiguration %}

### 设备类别

设备类别对某些实体进行分类，并影响它们在仪表盘中的显示方式。一些设备类别按测量类型分类，例如传感器或二进制传感器。其他设备类别则分类为更具体的类型。例如，窗帘可以是百叶窗或窗帘。对于给定的平台，设备类别会影响用户界面中显示的内容。例如：加湿器有两个设备类别，加湿器和除湿器。如果设备类别设置为 `humidifier`，UI 显示 **Humidifying**。如果设置为 `dehumidifier`，则显示 **Drying**。

目前以下平台支持设备类别：

- [二进制传感器](/home-assistant/integrations/binary_sensor/#device-class)
- [按钮](/home-assistant/integrations/button/#device-class)
- [窗帘](/home-assistant/integrations/cover/#device-class)
- [事件](/home-assistant/integrations/event/#device-class)
- [加湿器](/home-assistant/integrations/humidifier/#device-class)
- [媒体播放器](/home-assistant/integrations/media_player/#device-class)
- [数字](/home-assistant/integrations/number/#device-class)
- [传感器](/home-assistant/integrations/sensor#device-class)
- [开关](/home-assistant/integrations/switch/#device-class)
- [更新](/home-assistant/integrations/update/#device-class)
- [阀门](/home-assistant/integrations/valve/#device-class)

有关支持的设备类别列表，请参阅相应平台的文档。

### 手动自定义

{% important %}
如果你在 {% term "`configuration.yaml`" %} 文件中实现了 `customize`、`customize_domain` 或 `customize_glob`，必须确保它们位于 `homeassistant:` 之内，否则将失败。
{% endimportant %}

```yaml
homeassistant:
  name: Home
  unit_system: metric
  # etc

  customize:
    # Add an entry for each entity that you want to overwrite.
    # The UI shows friendly_name only for entities without a unique ID.
    thermostat.family_room:
      entity_picture: https://example.com/images/nest.jpg
      friendly_name: Nest
    switch.wemo_switch_1:
      friendly_name: Toaster
      entity_picture: /local/toaster.jpg
    switch.wemo_switch_2:
      friendly_name: Kitchen kettle
      icon: mdi:kettle
    switch.rfxtrx_switch:
      assumed_state: false
    media_player.my_media_player:
      source_list:
        - Channel/input from my available sources
  # Customize all entities in a domain
  customize_domain:
    light:
      icon: mdi:home
    automation:
      initial_state: "on"
  # Customize entities matching a pattern
  customize_glob:
    "light.kitchen_*":
      icon: mdi:description
    "scene.month_*_colors":
      icon: mdi:other
```

## 自定义 STUN 和 TURN 服务器

可以覆盖用于发起 WebRTC 流媒体传输的默认 STUN 和 TURN 服务器列表。
每个 STUN 或 TURN 服务器可以按照下表所述进行配置。

{% configuration webrtc %}
ice_servers:
  description: STUN 和 TURN 服务器配置列表
  required: true
  type: list
  keys:
    url:
      description: STUN 或 TURN 服务器 URL。可以是单个 URL 或 URL 列表。
      required: true
      type: string
    username:
      description: 用于 TURN 服务器身份验证的用户名
      required: false
      type: string
    credential:
      description: 用于 TURN 服务器身份验证的凭据
      required: false
      type: string
{% endconfiguration %}

### WebRTC 配置示例

{% important %}
如果你在 {% term "`configuration.yaml`" %} 文件中实现了 `webrtc`，必须确保它位于 `homeassistant:` 之内，否则将失败。
{% endimportant %}

```yaml
homeassistant:
  name: Home
  unit_system: metric
  # etc

  webrtc:
    ice_servers:
    # Add an entry for each STUN or TURN server
    - url:
      - "stun:stun.example.com:19302"
      - "stun:stun2.example.com:12345"
    - url: "turn:turn.domain.com"
      username: "username"
      credential: "abc123"
```

{% include integrations/triggers_conditions_actions.md %}

## 需要重启或重新引导

某些更改只有在 Home Assistant 重启后才会生效，例如自定义集成的更新，或仅在启动时读取的设置。在 Home Assistant OS 上，某些更新还需要系统重新引导，例如 Home Assistant OS 本身的更新。

在这种情况下，管理员会在屏幕顶部看到一个栏，提示需要重启 Home Assistant，或需要重新引导系统。重新引导也会重启 Home Assistant，因此当两者都待处理时，该栏只显示重新引导。

- 选择 **Restart** 或 **Reboot** 打开重启对话框，在其中确认重启或重新引导。
- 选择 **Later** 暂时隐藏该栏。这会为所有管理员、在所有设备上隐藏它。隐藏的重启栏会在另一个集成请求重启时重新出现。隐藏的重新引导栏只会在需要新的重新引导时重新出现。
- 在 {% my config title="**Settings**" %} 下，该栏始终显示。当它显示重启时，还会列出请求重启的集成。侧边栏中的 **Settings** 项也会对此进行计数。

重启或重新引导在完成之前一直处于待处理状态，即使你选择了 **Later** 也是如此。要在自动化中对此做出反应，请使用[需要重启](/home-assistant/triggers/homeassistant.restart_required/)和[需要主机重新引导](/home-assistant/triggers/homeassistant.host_reboot_required/)触发器，以及[需要重启](/home-assistant/conditions/homeassistant.restart_required/)和[需要主机重新引导](/home-assistant/conditions/homeassistant.host_reboot_required/)条件。

## Home Assistant Core 自动化示例

你可以使用这些核心触发器来响应事件、状态变化、计划以及 Home Assistant 生命周期事件。

{% include docs/paste_yaml_tip.md %}

### 自动化：Home Assistant 启动时发送通知

如果你为了更新或维护而重启 Home Assistant，此自动化会在其再次就绪时通知你。它会在启动完成后立即向你的手机发送一条消息。

- **触发器**：Home Assistant
  - **事件**：Start
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "YAML example for notifying when Home Assistant starts" %}

{% example %}
automation: |
  alias: "Notify when Home Assistant starts"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Home Assistant has started."
{% endexample %}

{% enddetails %}

### 自动化：在 Home Assistant 关闭前保存持久状态

如果你即将重启或停止 Home Assistant，此自动化会让 Home Assistant 立即保存持久状态。这在计划维护之前可能很有用。

- **触发器**：Home Assistant
  - **事件**：Shutdown
- **动作**：Home Assistant Core 集成：保存持久状态

{% details "YAML example for saving persistent states before shutdown" %}

{% example %}
automation: |
  alias: "Save persistent states before shutdown"
  triggers:
    - trigger: homeassistant
      event: shutdown
  actions:
    - action: homeassistant.save_persistent_states
{% endexample %}

{% enddetails %}

### 自动化：门保持打开 5 分钟时发送提醒

如果门保持打开的时间超过预期，此自动化会向你的手机发送一条消息。它使用 **State changed** 触发器，等待实体在 `on` 状态下保持 5 分钟。

- **触发器**：State changed
  - **实体**：Back door sensor (`binary_sensor.back_door`)
  - **到**：`on`
  - **持续至少**：5 分钟
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "YAML example for a door-left-open reminder" %}

{% example %}
automation: |
  alias: "Remind me when the back door stays open"
  triggers:
    - trigger: state
      entity_id: binary_sensor.back_door
      to: "on"
      for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The back door has been open for 5 minutes."
{% endexample %}

{% enddetails %}
