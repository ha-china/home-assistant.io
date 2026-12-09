---
description: 有关如何将 Yoto 播放器与 Home Assistant 集成的说明。
ha_release: 2026.6
ha_domain: yoto
---

**Yoto** {% term integration %} 让您可以从 Home Assistant 控制 [Yoto](https://yotoplay.com) 音频播放器。您可以播放和暂停卡片、调节音量、跳过曲目、在曲目内快进快退、查看当前正在播放的内容，以及浏览您的卡片库以启动特定的卡片、章节或曲目。您还可以监控每个播放器的电池电量、正在播放的内容来源，以及其当前的日间或夜间模式。

该集成通过 OAuth2 与官方 Yoto 云通信，并通过 MQTT 接收播放更新，因此在播放器上发生的变化（包括播放器上线或离线）几乎会立即显示在 Home Assistant 中。

将播放器连接后，您可以将它们融入日常例程。例如，您可以在睡前启动一张舒缓的卡片，或在所有人离开家时自动暂停播放。您还可以在播放器电量不足时收到通知。

## 支持的设备

以下 Yoto 播放器已知受支持：

- Yoto Player（第 2 代）
- Yoto Player（第 3 代）
- Yoto Player（第 4 代）
- Yoto Mini
- Yoto Mini（第 4 代）

## 前提条件

要使用该集成，您需要一个 Yoto 账户，并且在 Yoto 应用中至少关联了一台播放器。

{% include integrations/config_flow.md %}

在设置过程中，Home Assistant 会打开 Yoto 授权页面，以便您授予访问权限。批准后，Home Assistant 会为家庭中的每台 Yoto 播放器创建一个 {% term device %}，每个设备都包含其媒体播放器、传感器和其他 {% term entity entities %}。

## 支持的功能

### 媒体播放器

该集成为每台 Yoto 播放器提供一个媒体播放器实体。每个实体支持：

- 播放、暂停和停止
- 跳到上一首或下一首曲目
- 在当前曲目内定位到某个位置
- 直接设置音量，或按播放器使用的 16 级硬件音量逐级调节
- 显示当前播放的曲目名称、卡片名称和作者，并将卡片封面作为媒体插图显示
- 浏览您的 Yoto 卡片库并开始播放卡片、章节或曲目

Yoto 播放器无法远程开机或唤醒。当播放器离线时，其媒体播放器、传感器和二进制传感器会显示为不可用。日间和夜间模式设置仍然可用，因为它们来自 Yoto 云而非播放器本身。

要浏览您的 Yoto 卡片库，请打开 Yoto 播放器的 {% term "more info dialog" %}，然后选择浏览媒体按钮。在那里，您可以选择一张卡片、章节或曲目来开始播放。

要从脚本或自动化中开始播放，请调用 [`media_player.play_media`](/home-assistant/integrations/media_player/#action-media_playerplay_media) 动作，并使用 `media_content_type: music` 和一个 `yoto://` URI：

- `yoto://card/<card_id>` 播放该卡片，并遵循其自身的续播设置。
- `yoto://card/<card_id>/<chapter_key>` 从第一章开始播放该章节。
- `yoto://card/<card_id>/<chapter_key>/<track_key>` 从头开始播放该曲目。

URI 区分大小写。在媒体浏览器中选择卡片时，对应的 URI 就是传递给 `media_content_id` 的值。

```yaml
action: media_player.play_media
target:
  entity_id: media_player.yoto_player
data:
  media_content_type: "music"
  media_content_id: "yoto://card/abc123/01/02"
```

### 时间

Yoto 播放器可以在日间显示和夜间显示之间切换。设置每种模式的开始时间：

- **日间模式开始时间**：播放器切换到日间模式的时间。
- **夜间模式开始时间**：播放器切换到夜间模式的时间。

### 数字

设置每种模式的显示亮度和音量限制：

- **日间模式亮度**：日间模式下的显示亮度，范围为 0% 到 100%。当日间模式使用自动亮度时不可用。
- **夜间模式亮度**：夜间模式下的显示亮度，范围为 0% 到 100%。当夜间模式使用自动亮度时不可用。
- **日间模式最大音量**：日间模式下播放器可达到的最高音量，范围为 0 到 16。
- **夜间模式最大音量**：夜间模式下播放器可达到的最高音量，范围为 0 到 16。

### 选择

设置播放器在每种模式下的氛围灯颜色，可从固定调色板中选择。适用于带有氛围灯的播放器：

- **日间模式颜色**：日间模式下的氛围灯颜色。
- **夜间模式颜色**：夜间模式下的氛围灯颜色。

### 开关

打开或关闭以下播放器设置：

- **蓝牙配对**：启用蓝牙，以便您可以配对音频设备。
- **耳机最大音量**：限制连接耳机时的音量。
- **日间模式自动亮度**：在日间模式下自动调节显示亮度（仅适用于带有光线传感器的播放器）。关闭此选项会将亮度设置为 100%。
- **夜间模式自动亮度**：在夜间模式下自动调节显示亮度（仅适用于带有光线传感器的播放器）。关闭此选项会将亮度设置为 100%。

### 二进制传感器

每台 Yoto 播放器还提供多个二进制传感器：

- **充电中**：播放器电池是否正在充电。
- **耳机**：是否有耳机连接到播放器。
- **蓝牙音频**：是否有蓝牙音频设备连接到播放器。

### 传感器

每台 Yoto 播放器还提供多个传感器：

- **电池**：播放器的电池电量。
- **内容来源**：播放器正在从何处播放，例如实体卡片、应用或流媒体内容。
- **日间模式**：播放器当前的模式（日间或夜间）。

## 示例

以下是在自动化中使用 Yoto 播放器的几种方式。

### 通过床头按钮播放卡片

将无线按钮与播放器配对，以便按需启动卡片，例如按一下床边的按钮就播放睡前故事。最简单的设置方法是在自动化编辑器中：将您的按钮添加为触发器，然后添加播放卡片的动作。具体的触发器取决于您的按钮。下面的示例使用一个提供事件实体的按钮。通过在媒体浏览器中浏览您自己的卡片库并复制所需卡片的 `media_content_id`，将卡片 ID 替换为您自己卡片库中的 ID。

```yaml
automation:
  - alias: "Play the bedtime card from the bedside button"
    triggers:
      - trigger: state
        entity_id: event.bedside_button
    actions:
      - action: media_player.play_media
        target:
          entity_id: media_player.yoto_player
        data:
          media_content_type: "music"
          media_content_id: "yoto://card/abc123"
```

### 在周末设置更晚的唤醒时间

每台播放器都有一个 **日间模式开始时间** 时间实体，用于控制其切换到日间模式的时间。此自动化会更改该时间，使播放器在周末更晚亮起。在午夜刚过时，它会在周六和周日将日间模式开始时间设置为上午 8:00，在其他日子恢复为上午 7:00。

```yaml
automation:
  - alias: "Later wake-up on weekends"
    triggers:
      - trigger: time
        at: "00:01:00"
    actions:
      - if:
          - condition: time
            weekday:
              - sat
              - sun
        then:
          - action: time.set_value
            target:
              entity_id: time.yoto_player_day_mode_start
            data:
              time: "08:00:00"
        else:
          - action: time.set_value
            target:
              entity_id: time.yoto_player_day_mode_start
            data:
              time: "07:00:00"
```

### 电量不足时通知

当播放器的电量低于 20% 时，此自动化会向您的手机发送通知。

```yaml
automation:
  - alias: "Notify when the Yoto battery is low"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.yoto_player_battery
        below: 20
    actions:
      - action: notify.mobile_app_phone
        data:
          message: "The Yoto player battery is below 20%."
```

## 数据更新

该集成通过三种方式更新每台 Yoto 播放器的数据：

- 媒体播放器和播放状态通过 MQTT 实时推送，因此播放、暂停、音量和曲目更改会立即显示在 Home Assistant 中。播放器上线或离线也以相同方式推送，因此其媒体播放器、传感器和二进制传感器会立即切换为可用或不可用。
- 传感器值每分钟刷新一次，此时集成会向每台播放器请求状态快照。
- 配置（例如日间和夜间模式设置）通过 {% term polling %} 每 5 分钟从 Yoto 云刷新一次。新关联的播放器也会在此期间被添加。

## 已知限制

- 无法从 Home Assistant 开启或关闭 Yoto 播放器。

## 故障排除

### 媒体播放器和传感器显示为不可用

为了节省电量，Yoto 播放器会在一段时间不活动后自动关机。关机期间，它会与 Yoto 云断开连接，因此其媒体播放器、传感器和二进制传感器在 Home Assistant 中显示为不可用。日间和夜间模式设置仍然可用。要让其他功能恢复，请按播放器上的按钮或插入卡片来唤醒播放器，或将其接通电源以保持唤醒状态。

### Home Assistant 要求您重新登录

对您 Yoto 账户的访问权限可能会过期或被撤销，例如当您更改了 Yoto 密码时。发生这种情况时，Home Assistant 会启动重新认证流程并显示通知。按照提示重新登录以恢复连接。

### 播放控制无响应

Yoto 播放器无法远程开机，因此在播放器关机或断开连接时，播放操作不会生效。请按播放器上的按钮或插入卡片来唤醒播放器，然后重试。

## 使用您自己的客户端 ID 进行开发和测试

仅当您需要使用自己的 OAuth 应用程序（例如在开发或测试该集成时）时，才需要执行以下步骤。

{% details "Set up your own client ID" icon="mdi:account-key" %}

要使用您自己的开发凭据设置该集成，请在 [Yoto 开发者仪表盘](https://dashboard.yoto.dev/) 中创建一个 **Confidential Client** 应用程序，并使用以下设置：

1. 在 **Allowed Callback URLs** 下，输入 `https://my.home-assistant.io/redirect/oauth`。
2. 在 **Scopes** 下，选择：
   - `offline_access`
   - `family:view`
   - `family:devices:view`
   - `family:devices:control`
   - `family:devices:manage`
   - `family:library:view`
   - `user:content:view`
   - `user:icons:manage`
3. 复制 **Client ID** 和 **Client secret**，并在开始集成设置之前将它们添加为[应用程序凭据](/home-assistant/integrations/application_credentials/)。

更多详情，请参阅 [Yoto Developers 文档](https://yoto.dev/get-started/start-here/)。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

移除集成后，如果您不再需要，还可以删除在 Yoto 开发者门户上创建的开发者应用程序。
