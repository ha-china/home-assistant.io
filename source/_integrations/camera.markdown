---
description: 有关如何在 Home Assistant 中集成摄像头的说明。
ha_release: 0.7
ha_domain: camera
---

**摄像头（Camera）**{% term integration %}允许您在 Home Assistant 中使用 IP 摄像头。

{% include integrations/building_block_integration.md %}

## 视频流

如果您的摄像头支持，并且已设置[`stream`](/home-assistant/integrations/stream)集成，您将能够在前端以及受支持的媒体播放器上播放摄像头的视频流。

`Preload stream` 选项会在 Home Assistant 启动时开启摄像头画面，并持续保持视频流活跃。这可以降低在前端打开视频流时的延迟，以及使用 `play_stream` 动作或 Google Home 集成时的延迟。不过，它会占用您机器上更多的资源，因此如果您计划使用此功能，建议检查 CPU 使用率。

<p class='img'>
  <img src='/home-assistant/images/integrations/camera/preload-stream.png' alt='Screenshot showing Preload Stream option in Home Assistant front end.'>
  示例显示摄像头对话框中的 Preload Stream 选项。
</p>

### 观看实时视频流

要观看摄像头的实时视频流，请选择该摄像头，例如在您的仪表盘上。摄像头对话框会打开并播放视频流。

- 在较大的屏幕上，对话框的宽度会根据图片在您屏幕上的显示效果而定。
- 在小屏幕（如手机）上，对话框从底部打开并使用屏幕的整个高度。图片位于中间，周围有黑边，您可以放大整个区域。
- 对话框打开时，您设备的屏幕会保持常亮。某些浏览器不允许这样做，例如在您未使用 HTTPS 或省电模式开启时。

#### 使用播放器控件

当您将鼠标移到图片上或点击图片时，控件会显示出来，并在 3 秒后再次隐藏。

- 状态：在图片顶部，状态显示为**正在连接**、**实时**、**不可用**或**已断开连接**。如果视频流不是实时的，状态会保持可见。要查看视频流的连接方式，请选择该状态。详情请参阅[检查视频流连接](#checking-the-stream-connection)。
- **静音**{% icon "mdi:volume-high" %}或**取消静音**{% icon "mdi:volume-off" %}：关闭或打开摄像头的声音。仅当视频流有声音时才会显示此按钮。声音关闭时，该按钮会保持可见。
- **画中画**{% icon "mdi:picture-in-picture-bottom-right" %}：在一个小窗口中显示视频流，该窗口会保持在其他窗口之上。这也适用于只显示静态图片的摄像头。仅当您的浏览器支持画中画时才会显示此按钮。
- **全屏**{% icon "mdi:fullscreen" %}：在全屏显示视频流。
- **播放**{% icon "mdi:play" %}：如果视频流已暂停（例如因为您的浏览器没有自动启动它），请选择**播放**。

在 Android 上的 Home Assistant 应用中，应用可以在其自带的播放器中播放 HLS 视频流。此时此处描述的控件和缩放功能不可用。

#### 放大图片

要更详细地查看图片的某一部分，请放大：

- 在触摸屏上，用两根手指捏合。
- 使用鼠标或触控板时，按住 <kbd>Ctrl</kbd>（Mac 上为 <kbd>Cmd</kbd>）并滚动。在触控板上，您也可以捏合。不按 <kbd>Ctrl</kbd> 或 <kbd>Cmd</kbd> 滚动会滚动页面，播放器会显示提示。
- 双击图片中的某一点即可放大该处。

放大后，拖动图片即可移动。一个小地图会显示您正在查看图片的哪一部分。要缩小，请选择**重置缩放**{% icon "mdi:magnify-minus-outline" %}，或再次双击图片。

#### 检查视频流连接

Home Assistant 可以通过不同方式播放摄像头视频流。它会从最可靠的连接开始，一旦更快的连接就绪就切换过去。要查看当前使用的连接，请选择图片顶部的状态。**视频流连接**对话框会打开。

对话框列出了摄像头支持的连接。正在使用的连接显示**使用中**。Home Assistant 正在切换到的连接显示**正在连接**。

- **WebRTC**：延迟最低的实时视频，通常低于一秒。视频从摄像头到您的设备采用最直接的路径，当您不在家时可能需要额外的网络设置。要通过摄像头[通话](#talking-through-a-camera)需要 WebRTC。
  - 如果您使用 [Home Assistant Link](/home-assistant/integrations/cloud/)，它可以在您不在家时帮助 WebRTC 建立连接。此时 WebRTC 会显示**由 Home Assistant Link 增强**。
- **HLS**：视频以短片段的形式通过 Home Assistant 发送。它几乎适用于所有网络和设备，但会延迟几秒。在 WebRTC 连接期间或 WebRTC 不可用时使用 HLS。
- **MJPEG**：一系列静态图片，没有声音。当摄像头没有视频流或其他连接失败时使用 MJPEG。

摄像头不支持的连接会列在**此摄像头不支持**之下。

如果视频流无法播放，对话框还会显示原因。例如，摄像头不可用、与 Home Assistant 的连接丢失，或视频流无法启动，因此改为显示静态图片。

## 双向音频

{% labs %}
需要**双向音频** Labs 预览功能。请在{% my labs title="**Settings** > **System** > **Labs**" %}中启用它。
{% endlabs %}

通过双向音频，您可以在观看摄像头的实时视频流时与摄像头或门铃附近的人通话。例如，您可以通过手机应答前门的访客。Home Assistant 会将您麦克风的声音发送到摄像头的扬声器。只有在您选择**开始通话**后才会使用您的麦克风，默认情况下绝不会使用。

### 通过摄像头通话

前提条件：

- 摄像头或门铃支持双向音频。
- 摄像头的集成支持双向音频，例如 [Matter](/home-assistant/integrations/matter/)、[Reolink](/home-assistant/integrations/reolink/) 或 [Ring](/home-assistant/integrations/ring/)。某些集成有额外要求，请查看您的摄像头集成的文档。
- Home Assistant 能够使用 WebRTC 播放摄像头视频流。

  如果摄像头的集成支持 WebRTC（例如 [Matter](/home-assistant/integrations/matter/) 或 [Ring](/home-assistant/integrations/ring/)），或者已设置[`go2rtc`](/home-assistant/integrations/go2rtc/)集成，则属于这种情况。在{% term "Home Assistant Operating System" %}和{% term "Home Assistant Container" %}上，如果您的配置包含[`default_config`](/home-assistant/integrations/default_config/)，则默认会设置 `go2rtc`。如果您看到**开始通话**按钮，则说明已满足此要求。
- 您通过以下方式之一打开 Home Assistant：
  - 在浏览器或 Home Assistant 应用中，使用 HTTPS 地址。浏览器只允许通过安全连接访问麦克风。
  - 在 iPhone 或 iPad 上的 Home Assistant 应用中，版本为 2026.10.3 或更高。该应用也支持通过 HTTP 进行双向音频。
  - 在 Android 上的 Home Assistant 应用中，版本为 2026.12.1 或更高。该应用也支持通过 HTTP 进行双向音频。

要通过摄像头通话：

1. 打开摄像头的{% term "more info dialog" %}。例如，在仪表盘上选择该摄像头。
2. 在实时视频流下方，选择**开始通话**。第一次执行此操作时，您的浏览器或应用会请求使用麦克风的权限。请允许访问。

   按钮会变为**停止通话**。摄像头附近的人现在可以听到您的声音。
3. 完成后，选择**停止通话**。关闭实时视频流时，麦克风也会关闭。

## 摄像头状态

摄像头可以具有以下状态。并非所有摄像头集成都支持所有状态。每一项都显示您在 Home Assistant 界面中看到的标签，以及 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **录制中**（`recording`）：摄像头报告它正在录制视频。此状态优先于视频流。
- **视频流中**（`streaming`）：摄像头报告它正在播放实时视频，但未在录制。
- **空闲**（`idle`）：摄像头报告它既未录制也未播放视频流。不报告这两种情况的摄像头始终显示此状态，即使您正在观看其实时画面。
- **不可用**（`unavailable`）：实体当前不可用。

{% include integrations/actions.md %}

## 测试是否正常工作

测试您是否正确设置了 `camera` 平台的一种方法是使用**工具**中的**动作**。从**动作**下拉菜单中选择您的动作，在**数据**字段中输入类似下方示例的内容，然后选择**执行动作**。

```yaml
entity_id: camera.living_room_camera
```

## 故障排除

{% details "The Start talking button doesn't appear" %}

### 症状：实时视频流下方没有“开始通话”按钮

当您打开摄像头的实时视频流时，没有**开始通话**按钮。

#### 描述

只有当以下所有条件都满足时，该按钮才会出现：

- 已启用**双向音频** Labs 功能。
- 摄像头及其集成支持双向音频。
- Home Assistant 能够使用 WebRTC 播放摄像头视频流。

#### 解决方法

要让按钮出现：

1. 确保在{% my labs title="**Settings** > **System** > **Labs**" %}中已启用**双向音频**预览功能。
2. 查看您的摄像头集成的文档，确认它是否支持双向音频。
3. 确保 Home Assistant 能够使用 WebRTC 播放摄像头视频流。在{% term "Home Assistant Operating System" %}和{% term "Home Assistant Container" %}上，[go2rtc](/home-assistant/integrations/go2rtc/)集成为您的摄像头提供 WebRTC。如果您的配置包含[`default_config`](/home-assistant/integrations/default_config/)，它会自动设置。

当所有这些条件都满足时，下次打开摄像头的{% term "more info dialog" %}时，**开始通话**按钮就会出现。

{% enddetails %}

{% details "Can't select Start talking because the connection isn't secure" %}

### 症状：“您的浏览器阻止了麦克风，因为您与 Home Assistant 的连接未使用 HTTPS 进行安全保护。”

无法选择**开始通话**按钮。当您悬停或点击该按钮时，它会显示消息“您的浏览器阻止了麦克风，因为您与 Home Assistant 的连接未使用 HTTPS 进行安全保护。”

#### 描述

浏览器只允许通过安全连接访问麦克风。您使用 HTTP 地址打开了 Home Assistant。

#### 解决方法

- 使用 HTTPS 地址打开 Home Assistant，例如通过 [Home Assistant Link](/home-assistant/link/)。
- 如果您使用 iPhone 或 iPad，请将 Home Assistant 应用更新到 2026.10.3 或更高版本。此版本支持通过 HTTP 进行双向音频。
- 如果您使用 Android 设备，请将 Home Assistant 应用更新到 2026.12.1 或更高版本。此版本支持通过 HTTP 进行双向音频。

问题解决后，您就可以选择**开始通话**了。

{% enddetails %}

{% details "Can't select Start talking because the stream doesn't use WebRTC" %}

### 症状：“只有当视频流使用 WebRTC 时，才能与此摄像头通话。”

无法选择**开始通话**按钮。当您悬停或点击该按钮时，它会显示消息“只有当视频流使用 WebRTC 时，才能与此摄像头通话。”

#### 描述

双向音频需要 WebRTC 视频流。Home Assistant 使用其他流媒体方式显示实时视频流，例如因为 WebRTC 视频流未能加载。

#### 解决方法

要获得 WebRTC 视频流：

1. 关闭实时视频流并重新打开。
2. 如果消息仍然存在，请前往{% my logs title="**Settings** > **System** > **Logs**" %}，查找来自您的摄像头集成或 [go2rtc](/home-assistant/integrations/go2rtc/)集成的错误。

{% enddetails %}

{% details "Can't select Start talking because microphone access was denied" %}

### 症状：“麦克风访问被拒绝。请在浏览器设置中允许访问，以便与此摄像头通话。”

无法选择**开始通话**按钮。当您悬停或点击该按钮时，它会显示消息“麦克风访问被拒绝。请在浏览器设置中允许访问，以便与此摄像头通话。”

#### 描述

您或您的设备阻止了 Home Assistant 使用麦克风。

#### 解决方法

要允许访问麦克风：

1. 在您的浏览器或设备的设置中，允许 Home Assistant 使用麦克风。
2. 关闭实时视频流并重新打开。

问题解决后，您就可以选择**开始通话**了。

{% enddetails %}
