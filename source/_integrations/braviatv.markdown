---
description: 有关如何将 Sony Bravia TV 集成到 Home Assistant 的说明。
ha_release: 0.23
ha_domain: braviatv
---

**Sony Bravia TV** {% term integration %} 集成允许您从 Home Assistant 控制 [Sony Bravia TV](https://www.sony.com/)。您可以打开和关闭电视、调节音量、切换输入源、打开应用、切换电视频道，以及发送遥控器命令，例如从仪表盘或 {% term automation %} 自动化中进行操作。

## 支持的设备

以下设备已知可被该集成支持：

- 几乎所有 [2013 年及更新的 Sony Bravia TV 型号](https://info.tvsideview.sony.net/en_ww/home_device.html#bravia)

## 不支持的设备

以下设备不受该集成支持：

- 2013 年之前的 Sony Bravia TV 型号。您可以改用 [HDMI-CEC](/home-assistant/integrations/hdmi_cec/)、[Broadlink](/home-assistant/integrations/broadlink/) 或 [Kodi](/home-assistant/integrations/kodi/) 集成来控制这些电视。

## 前提条件

该集成通过您的本地网络连接到电视。在添加集成之前，请在电视上允许远程控制，并选择 Home Assistant 的身份验证方式。

1. 打开电视，并将其连接到与 Home Assistant 相同的网络。
2. 在电视上，进入 **Settings** > **Network** > **Remote device settings**，并启用 **Control remotely**。
3. 选择以下两种身份验证方式之一：
   - **Pre-shared key (PSK)**（预共享密钥）：您在电视上定义的密钥。推荐使用此方式，因为它更可靠、更稳定。要进行设置，请进入 **Settings** > **Network** > **Home Network Setup** > **IP Control**，将 **Authentication** 设置为 **Normal and Pre-Shared Key** 或 **Pre-Shared Key**，然后输入您选择的密钥。
   - **PIN code**（PIN 码）：在设置过程中，电视会在屏幕上显示 PIN 码。此方式无需在电视上进行额外设置。

菜单标题可能因型号而略有不同。如有需要，请参阅您型号的[用户手册](https://www.sony.com/electronics/support/manuals)。有关身份验证方式的更多信息，请参阅 Sony 文档中的 [IP Control Authentication](https://pro-bravia.sony.net/develop/integrate/ip-control/index.html#ip-control-authentication)。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "电视的主机名或 IP 地址。例如，`192.168.1.100`。"
Use PSK authentication:
    description: "启用此选项以使用预共享密钥（PSK）而非 PIN 码进行身份验证。"
Use SSL connection:
    description: "仅当您的电视支持 SSL 连接时才启用此选项。"
PIN code:
    description: "电视上显示的 PIN 码。仅当您使用 PIN 码身份验证时，Home Assistant 才会要求输入。如果电视未显示 PIN 码，请参阅[故障排除](#troubleshooting)。"
PSK:
    description: "您在电视上定义的预共享密钥。仅当您使用 PSK 身份验证时，Home Assistant 才会要求输入。"
{% endconfiguration_basic %}

## 支持的功能

**Sony Bravia TV** 集成提供以下实体。

### 媒体播放器

媒体播放器 {% term entity %} 实体显示电视是开启还是关闭、当前输入源、音量级别以及正在播放的电视频道。您可以用它来：

- 打开和关闭电视。
- 设置音量、逐步调节音量，以及静音或取消静音。
- 选择输入源，例如 HDMI 输入。
- 播放、暂停和停止播放。
- 跳到下一个或上一个曲目。观看电视时，这会切换到下一个或上一个频道。
- 打开应用或切换到电视频道。详情请参阅[在自动化中打开应用和频道](#opening-apps-and-channels-in-automations)。
- 浏览已安装的应用和电视频道。详情请参阅[媒体浏览器](#media-browser)。

#### 媒体浏览器

使用媒体浏览器，您可以查看所有已安装应用和电视频道的列表并启动它们。您可以从 Home Assistant 侧边菜单的 **Media** 部分访问媒体浏览器，或通过媒体播放器卡片上的 **Browse media** 按钮访问。

#### 在自动化中打开应用和频道

要从自动化或脚本中打开应用或切换到电视频道，请使用 [**Play specified media**](/home-assistant/actions/media_player.play_media/) 动作，并选择您的 Bravia TV 媒体播放器作为目标。

电视会根据媒体内容 ID 选择最匹配的应用或频道。匹配可以使用频道号、精确的应用或频道名称、应用或频道名称的一部分，或 URI 字符串。

### 遥控器

遥控器 {% term entity %} 实体让您可以打开和关闭电视，并向其发送遥控器命令，就像按下电视遥控器上的按钮一样。使用 [**Send remote command**](/home-assistant/actions/remote.send_command/) 动作来发送命令。

#### 从自动化发送遥控器命令

要从自动化或脚本发送 Bravia 遥控器命令：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下，选择 Bravia TV 遥控器。
6. 从该目标显示的动作中，选择 **Send remote command**。
7. 输入要发送的命令。
8. 选择 **Save**。

可用命令取决于您的电视型号。要查看您的电视支持哪些命令，可以发送一个不受支持的命令（例如 `Test`），然后查看 {% my logs title="**Settings** > **System** > **Logs**" %}。日志消息会列出所有可用命令。您也可以在 {% term diagnostics %} 诊断数据中找到它们，可从设备页面的 {% my integration domain="braviatv" title="**Settings** > **Devices & services** > **Sony Bravia TV**" %} 下载。

一些常用命令包括：

- Up
- Down
- Left
- Right
- Confirm
- Return
- Home
- Exit
- Rewind
- Forward
- ActionMenu
- SyncMenu
- Num0
- Num1
- Num2
- Num3
- Num4
- Num5
- Num6
- Num7
- Num8
- Num9

### 按钮

- **Restart**
  - **Description**：重启电视。
- **Terminate apps**
  - **Description**：关闭电视上正在运行的所有应用。

## 与 Google Cast 一起使用

**Sony Bravia TV** {% term integration %} 集成提供设备的电源状态、当前输入源和音量信息。它使您能够控制播放、运行应用以及发送遥控器命令。由于 Bravia REST API 的限制，它不提供应用中当前播放内容的信息（应用名称、媒体标题、时长、播放/暂停状态等）。反过来，[Google Cast](/home-assistant/integrations/cast/) 集成不提供设备电源状态的可靠信息（例如在主屏幕上），并且无法控制不支持 [MediaSession](https://developer.android.com/reference/android/media/session/MediaSession) 的 Android 应用中的播放。不过，它可以显示受支持应用中正在播放内容的完整信息。

如果您的电视运行 Android 或 Google TV，您可以将 Google Cast 集成与 Sony Bravia TV 集成一起使用。为方便起见，您可以使用 [Universal Media Player](/home-assistant/integrations/universal/) 集成将两个媒体播放器合并为一个。通用媒体播放器会自动选择合适的活动媒体播放器实体。

{% details "Example YAML configuration" %}

将 `media_player.sony_tv_native` 替换为您的 Sony Bravia TV 集成媒体播放器 {% term entity %} ID。将 `media_player.sony_tv_cast` 替换为您的 Google Cast 集成媒体播放器 {% term entity %} ID。

```yaml
media_player:
  - platform: universal
    name: Sony TV
    unique_id: sony_tv_combined
    device_class: tv
    children:
      - media_player.sony_tv_native
      - media_player.sony_tv_cast
    active_child_template: >
      {% if state_attr('media_player.sony_tv_native', 'media_content_id') %}
         media_player.sony_tv_native
      {% endif %}
    attributes:
      source: media_player.sony_tv_native|source
      source_list: media_player.sony_tv_native|source_list
    browse_media_entity: media_player.sony_tv_native
    commands:
      turn_off:
        action: media_player.turn_off
        data:
          entity_id: media_player.sony_tv_native
      turn_on:
        action: media_player.turn_on
        data:
          entity_id: media_player.sony_tv_native
      select_source:
        action: media_player.select_source
        data:
          entity_id: media_player.sony_tv_native
          source: "{{ source }}"
      media_play:
        action: media_player.media_play
        target:
          entity_id: media_player.sony_tv_native
      media_pause:
        action: media_player.media_pause
        target:
          entity_id: media_player.sony_tv_native
      media_play_pause:
        action: media_player.media_play_pause
        target:
          entity_id: media_player.sony_tv_native
      media_previous_track:
        action: media_player.media_previous_track
        target:
          entity_id: media_player.sony_tv_native
      media_next_track:
        action: media_player.media_next_track
        target:
          entity_id: media_player.sony_tv_native
```

{% enddetails %}

## Sony Bravia TV 自动化示例

这些示例展示了如何从自动化中打开应用、切换频道以及发送遥控器命令。

{% include docs/paste_yaml_tip.md %}

### 自动化：在设定时间打开 YouTube

此自动化每天晚上在 Bravia TV 上打开 YouTube 应用。

- **Trigger**：Time：19:00
- **Action**：Play specified media
  - **Target**：Bravia TV 媒体播放器
  - **Media content ID**：`YouTube`
  - **Media content type**：`app`

{% details "YAML example for opening YouTube at a set time" %}

{% example %}
automation: |
  alias: "Open YouTube on the Bravia TV in the evening"
  triggers:
    - trigger: time
      at: "19:00:00"
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.bravia_tv
      data:
        media_content_id: "YouTube"
        media_content_type: app
{% endexample %}

{% enddetails %}

### 自动化：在早上切换到电视频道

此自动化在工作日早上将 Bravia TV 切换到频道 11。

- **Trigger**：Time：07:00
- **Condition**：Time：周一至周五
- **Action**：Play specified media
  - **Target**：Bravia TV 媒体播放器
  - **Media content ID**：`11`
  - **Media content type**：`channel`

{% details "YAML example for switching to a TV channel in the morning" %}

{% example %}
automation: |
  alias: "Switch the Bravia TV to channel 11 on weekday mornings"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.bravia_tv
      data:
        media_content_id: "11"
        media_content_type: channel
{% endexample %}

{% enddetails %}

### 自动化：打开主屏幕后在电视菜单中向下移动

此自动化打开 Bravia TV 主屏幕，稍作等待，然后发送 `Down` 命令。

- **Trigger**：Time：20:00
- **Action**：Send remote command
  - **Target**：Bravia TV 遥控器
  - **Command**：`Home`
- **Action**：Wait for time to pass（延迟）
  - **Duration**：`00:00:02`
- **Action**：Send remote command
  - **Target**：Bravia TV 遥控器
  - **Command**：`Down`

{% details "YAML example for moving down in the TV menu after opening the home screen" %}

{% example %}
automation: |
  alias: "Move down in the Bravia TV menu after opening home"
  triggers:
    - trigger: time
      at: "20:00:00"
  actions:
    - action: remote.send_command
      target:
        entity_id: remote.bravia_tv
      data:
        command: "Home"
    - delay: "00:00:02"
    - action: remote.send_command
      target:
        entity_id: remote.bravia_tv
      data:
        command: "Down"
{% endexample %}

{% enddetails %}

## 数据更新

**Sony Bravia TV** 集成通过本地网络 {% term polling "polling 轮询" %} 电视。当电视开启时，集成每 10 秒轮询一次。当电视处于待机状态时，集成每 2 分钟轮询一次。当电视在网络上宣告自身时（例如在您刚打开电视后），集成也会刷新数据。

## 已知限制

- Bravia REST API 不提供应用中正在播放内容的信息，例如应用名称、媒体标题、时长或播放/暂停状态。当应用运行时，媒体播放器会显示 **Smart TV** 作为媒体标题。要获取这些信息，请将该集成与 [Google Cast](#using-with-google-cast) 一起使用。
- 可用的遥控器命令取决于您的电视型号。
- 由于集成会轮询电视，电视在待机时会保持其网络接口处于活动状态。这可能使电视的待机功耗增加到约 15 W。电视上安装的某些应用也会导致相同的行为。如果这对您很重要，您可以在集成的 **System options** 中禁用轮询，并使用自动化[定义自定义轮询间隔](/home-assistant/common-tasks/general/#defining-a-custom-polling-interval)。这样，电视状态只会在该自动化运行时更新。

## 故障排除

{% details "The TV does not show a PIN code" %}

### 症状：设置过程中电视不显示 PIN 码

当您使用 PIN 码身份验证设置集成时，电视不会在屏幕上显示 PIN 码。

#### 描述

电视只会为它尚不认识的设备生成新的 PIN 码。如果您之前曾使用 PIN 码将此电视与任何 Home Assistant 实例配对，电视仍保留该注册信息，因此不会显示新的 PIN 码。

#### 解决方法

1. 在电视上，进入 **Settings** > **Network** > **Remote device settings** > **Deregister remote device**，并移除 Home Assistant 的注册。菜单标题可能因型号而略有不同。如有需要，请参阅您型号的[用户手册](https://www.sony.com/electronics/support/manuals)。
2. 重新设置集成。电视现在会显示新的 PIN 码。

{% enddetails %}

{% details "The integration logs errors and does not respond to commands" %}

### 症状：集成在日志中显示错误且不响应命令

有时，电视不响应来自 Home Assistant 的命令，并且 {% my logs title="**Settings** > **System** > **Logs**" %} 中包含以 "the Bravia API service is reloading" 或 "the Bravia API service is stuck" 结尾的消息。

#### 描述

电视上提供 Sony Bravia REST API 的系统服务（称为 **WebApiCore**）可能会自发重启或冻结。这种情况尤其发生在电视长时间未重启或正在运行高负载应用时。当电视内存不足时，Android TV 也可能停止该服务。在服务重启期间（大约需要 30 秒），API 不可用，与集成的任何交互都会在日志中产生错误。

#### 解决方法

1. 完全重启您的电视。按住遥控器上的 **Power** 按钮，然后选择 **Restart**。
2. 为防止此问题，请定期重启电视。您还可以创建一个 {% term automation %} 自动化，使用集成的 **Restart** 按钮自动重启电视，例如每晚在电视关闭时执行。
3. 如果问题频繁出现，请重置 **WebApiCore** 服务。在电视上，进入 **Settings** > **Apps** > **See all apps**，选择 **WebApiCore**，然后选择 **Clear data**。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

如果您使用 PIN 码身份验证设置了集成，移除集成后 Home Assistant 仍会保留在电视上的注册。要移除注册，请在电视上进入 **Settings** > **Network** > **Remote device settings** > **Deregister remote device**，并移除 Home Assistant 条目。如果您使用预共享密钥（PSK）设置了集成，则电视上无需进行其他清理。
