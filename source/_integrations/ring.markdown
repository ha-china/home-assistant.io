---
description: 将 Ring.com 设备与 Home Assistant 集成的说明。
ha_release: 0.42
ha_domain: ring
---

**Ring** {% term integration %} 集成允许您在 Home Assistant 中控制您的 [Ring.com](https://ring.com/) 门铃、摄像头、门铃提示器和可视对讲设备。

## 您可以用这个集成做什么

Ring 集成让您可以做很多事情，例如根据日程或事件开关设备、查看实时摄像头画面，以及手动或通过自动化控制设备配置。

## 前提条件

您需要通过 Ring 应用程序配置您新购买的设备，这需要在 [Ring.com](https://ring.com/) 或通过官方应用程序创建一个 Ring 账户。
之后，您将使用您的 Ring 账户凭据登录 Home Assistant 中的 Ring 云端。

{% include integrations/config_flow.md %}

{% configuration_basic %}

Username:
  description: |
    您的 Ring 账户用户名。
Password:
  description: |
    您的 Ring 账户密码。
2fa:
  description: |
    通过您 Ring 账户设置中所选方式获取的账户验证码。

{% endconfiguration_basic %}

## 支持的设备

Home Assistant 目前支持以下设备类型：

- **门铃**：Doorbell、Doorbell 2、Doorbell 3、Doorbell 3 Plus、Doorbell 4、Doorbell Pro、Doorbell Pro 2、Doorbell Elite、Doorbell Wired、Battery Doorbell、Doorbell (2nd Gen)、Peephole Cam
- **摄像头**：Floodlight Cam、Floodlight Cam Pro、Floodlight Cam Plus、Indoor Cam、Indoor Cam (2nd Gen)、Spotlight Cam Battery、Spotlight Cam Wired、Spotlight Cam Plus、Spotlight Cam Pro、Stick Up Cam、Stick Up Battery、Stick Up Wired、Stick Up Cam (3rd Gen)
- **门铃提示器**：Chime、Chime Pro
- **可视对讲**：Intercom


## 支持的功能

### 二进制传感器

当发生移动、门铃响铃和可视对讲解锁事件时，二进制传感器会关闭和开启。

二进制传感器正在被事件实体取代，您应在 2025.4.0 版本之前将所有自动化迁移到事件实体。

### 按钮

启用 [Ring 集成](/home-assistant/integrations/ring)后，您就可以开始使用按钮平台。目前，它支持通过可视对讲开门。

### 摄像头

启用 [Ring 集成](/home-assistant/integrations/ring)后，您就可以开始使用摄像头平台。
目前，它支持门铃和摄像头。
提供两个摄像头实体：`live_view` 和 `last_recording`。
`last_recording` 默认处于禁用状态。

{% important %}
从 `last_recording` 摄像头下载和播放 Ring 视频需要 Ring Protect 套餐。
{% endimportant %}

#### 双向音频

如果您的 Ring 门铃或摄像头在 Ring 应用中支持双向通话，您可以在 Home Assistant 中通过实时查看摄像头实体进行通话。具体步骤请参阅[通过摄像头通话](/home-assistant/integrations/camera/#talking-through-a-camera)。

双向音频有以下要求：

- 在 {% my labs title="**Settings** > **System** > **Labs**" %} 中启用了**双向音频**预览功能。更多信息请参阅 [Home Assistant Labs](/home-assistant/integrations/labs/)。
- 您使用的是 `live_view` 摄像头实体。`last_recording` 摄像头实体不支持双向音频。
- Home Assistant 需通过 HTTPS 打开，因为浏览器只允许通过安全连接访问麦克风。iPhone 或 iPad 上的 Home Assistant 应用（2026.10.3 或更高版本）以及 Android 上的应用（2026.12.1 或更高版本）也支持通过 HTTP 进行双向音频。

### 事件

事件实体捕获诸如门铃响铃、移动警报和可视对讲解锁等事件。

### 传感器

启用 [Ring 集成](/home-assistant/integrations/ring)后，您就可以开始使用传感器平台。目前，它支持已订阅视频设备的电池电量、Wi-Fi 信号和最近录制时间戳。

`last_recording` 时间戳传感器[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。启用后，它会显示 Ring 创建最新可用录制的时间。在 Home Assistant 获取录制历史之前，其状态为 `unknown`。

音量传感器正在被数字实体取代，后者允许设置音量。您应在 2025.4.0 版本之前将所有使用音量传感器的自动化迁移到数字实体。

### 警报器

- 为每个支持警报器的摄像头添加一个警报器实体。注意，警报器只会开启 30 秒，然后自动关闭。
- 为门铃提示器添加一个警报器实体，用于播放测试声音。

### 开关

启用 [Ring 集成](/home-assistant/integrations/ring)后，您就可以开始使用开关平台。

- 移动侦测 - 开启和关闭摄像头的移动侦测。
- 家内门铃提示 - 开启和关闭连接到 Ring 门铃的机械或数字门铃提示器。

### 灯

启用 [Ring 集成](/home-assistant/integrations/ring)后，您就可以开始使用灯平台。这将为每个支持灯的摄像头（例如泛光灯）添加一个灯。

### 数字

启用 [Ring 集成](/home-assistant/integrations/ring)后，您就可以开始使用数字平台。
目前，它支持显示和设置门铃/门铃提示器响铃音量、可视对讲语音音量和可视对讲麦克风音量。

## 数据更新

Ring 云端 API 每 60 秒{% term polling polled %}一次以获取数据更新。当您通过 Home Assistant 进行更改（例如开启移动侦测）时，设备的状态会立即更新，而无需等待下一次{% term polling poll %}。
Ring 集成不会本地连接设备，所有通信都通过云端进行。

## 已知限制

### 最近录制

要查看最近录制实体，您需要 Ring 订阅。

### 多重警报

某些设备型号会为单次门铃响铃事件发送两个警报。
该集成将在未来版本中为此提供解决方案。

## 故障排除

### 实时事件稳定性

Home Assistant 需要出站 TCP 访问端口 5228 才能连接到 Ring 的实时事件服务。
请确保您的防火墙和网络配置允许此连接。

如果实时事件无法正常工作，请按照以下步骤操作。

#### 步骤 1

Ring 警报的问题可能是由于您的 Ring 账户上经过身份验证的设备过多。在 2023.12.0 版本之前，Home Assistant Ring 集成在每次重启时都会在 [ring.com](https://account.ring.com/account/control-center/authorized-devices) 的 `Control Center` 中的 `Authorized Client Devices` 注册一个新条目。

{% important %}
清理设备时：

1. 只删除以 `ring-doorbell:HomeAssistant` 或 `Python` 开头的条目。
2. 请勿删除您的手机或其他 Ring 应用的条目。
3. 如果设备太多而无法逐个删除，您可以使用**Remove all devices**选项，但之后您需要重新授权所有设备。

{% endimportant %}

#### 步骤 2

如果在步骤 1 之后您仍然遇到问题，请尝试为 Home Assistant Ring 集成实例生成一个新的唯一 ID。
为此，请在集成条目上选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**重新配置**选项。
在按照步骤 1 清除所有多余的 `Authorized Client Devices` 之前，请不要尝试此步骤，否则它只会使重新配置的条目失效。

#### 步骤 3

如果在步骤 1 和 2 之后警报仍然无法正常工作，请尝试切换移动警告设置：

1. 访问 [ring.com](https://ring.com) 并登录。
2. 选择您的设备。
3. 导航到**Device Settings**。
4. 找到**Motion Warning**开关。
5. 将其关闭并等待 30 秒。
6. 重新将其开启。

这已成功为许多用户恢复了警报。

## 示例

### 自动化创意

- 当您离开家时（通过地理围栏）开启室内摄像头的移动侦测，回家时关闭。
- 当门铃响铃时在设备上启动实时画面。
- 当您在花园里时调高数字门铃提示器的音量。

### 设置门铃警报

您可以在 Home Assistant 用户界面中设置自动化。

1. 在**实体触发器**下找到正确的**事件**实体。
2. 对于**从**，选择**任意状态（忽略属性变化）**设置。
3. 然后在**通知**下添加一个**发送通知**动作。

这将产生类似于以下内容的 yaml：

```yaml
alias: Doorbell alerts
description: ""
triggers:
  - trigger: state
    entity_id:
      - event.front_door_ding
    from: null
conditions: []
actions:
  - device_id: internalhadeviceid
    domain: mobile_app
    type: notify
    message: Front door ding
    title: Front door ding
mode: single
```

### 保存 Ring 门铃捕获的视频

您可以使用 [downloader](/home-assistant/integrations/downloader) 以及 [automation](/home-assistant/integrations/automation) 或 [python_script](/home-assistant/integrations/python_script) 在本地保存 Ring 门铃捕获的最新视频。
首先，通过将以下内容添加到您的 `configuration.yaml` 中，在您的配置中启用 [downloader](/home-assistant/integrations/downloader) 集成。

```yaml
downloader:
  download_dir: downloads
```

然后，您可以使用以下自动化（使用您系统中的实体），它将视频文件保存在 `<config>/downloads/<camera_name>/<camera_name>.mp4` 下：

```yaml
automation:
  alias: "Save the video when the doorbell is pushed"
  triggers:
  - trigger: state
    entity_id: event.front_doorbell_ding
    from: null
  actions:
  - delay:
    hours: 0
    minutes: 5
    seconds: 0
    milliseconds: 0
  - action: downloader.download_file
    data:
      overwrite: true
      url: "{{ state_attr('camera.front_door_last_recording', 'video_url') }}"
      subdir: "{{state_attr('camera.front_door_last_recording', 'friendly_name')}}"
      filename: "{{state_attr('camera.front_door_last_recording', 'friendly_name')}}.mp4"
```

您可以考虑对子目录和文件名进行一些修改以满足您的需求。例如，您可以为下载的文件添加日期、时间和扩展名：

```yaml
    data:
      url: "{{ state_attr('camera.front_door_last_recording', 'video_url') }}"
      subdir: "{{ state_attr('camera.front_door_last_recording', 'friendly_name') }}/{{ now().strftime('%Y.%m') }}"
      filename: "{{ now().strftime('%Y-%m-%d-at-%H-%M-%S') }}.mp4"
```

上述修改会将视频文件保存在 `<config>/downloads/<camera_name>/YYYY-MM/YYYY-MM-DD-at-HH-MM-SS.mp4` 下。您可以根据您的本地化格式更改日期。

如果您想使用 `python_script`，请先在您的 {% term "`configuration.yaml`" %} 文件中启用它：

```yaml
python_script:
```

然后，您可以使用以下 `python_script` 保存视频文件：

```python
# obtain ring doorbell camera object
# replace the camera.front_door by your camera entity
ring_cam = hass.states.get("camera.front_door_last_recording")

subdir_name = f"ring_{ring_cam.attributes.get('friendly_name')}"

# get video URL
data = {
    "url": ring_cam.attributes.get("video_url"),
    "subdir": subdir_name,
    "filename": ring_cam.attributes.get("friendly_name"),
}

# call downloader integration to save the video
hass.services.call("downloader", "download_file", data)
```

## 移除集成

此集成遵循标准集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
