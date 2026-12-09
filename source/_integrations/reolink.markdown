---
description: 将 Reolink 设备（NVR/摄像头）集成到 Home Assistant 的说明。
ha_release: 2023.1
ha_domain: reolink
related:
  - docs: /dashboards/picture-glance/#creating-a-card-to-control-the-camera
    title: 从仪表盘控制摄像头
  - url: https://reolink.com/
    title: Reolink 产品页面
works_with:
  - local
---

**Reolink** {% term integration %} 允许您控制 [Reolink](https://reolink.com/) 的 NVR 或摄像头。Reolink 摄像头以本地存储著称，无需云订阅或账户。Reolink 摄像头可以在您的网络中完全本地运行，将隐私放在首位。当阻止 Reolink 设备访问互联网时，Home Assistant 集成以及 Reolink 应用/客户端仍将照常工作。Reolink 摄像头以实惠的价格提供出色的日间和夜间视频清晰度。摄像头中的 SD 卡提供本地录制，而可选的 Reolink NVR/Hub 可在室内提供大容量录制空间。正如本文档中的实体列表所示，Reolink 摄像头具有高度可配置性，并与 Home Assistant 紧密集成。

此集成已获得 Reolink 官方授权，由 @StarkillerOG 担任主要开发者，并在 Reolink 官方资源的支持下构建。

## 前提条件

全新安装的 Reolink 摄像头需要连接到网络并进行初始化。在初始化过程中，需要设置摄像头的凭据。详细说明请参阅[初始设置](#initial-setup)部分。

- 在 Reolink 设备上，需要一个具有管理员权限的用户账户才能使此集成正常运行。
- 用于 Reolink 设备的密码只能包含字符 `a-z, A-Z, 0-9 or @$*~_-+=!?.,:;'()[]`。其他特殊字符会导致此集成所使用的视频流出现编码问题，因此不允许使用。如果密码中使用了不兼容的特殊字符，集成会提示您更改密码。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "Reolink 设备的主机名或 IP 地址。例如：'192.168.1.25'。您可以在路由器中找到它，或在 Reolink 应用中的 **Settings** > **Device**（顶部图标）> **Networkinformation** > **IP-address** 下找到。通常，Reolink 设备会被自动发现，您无需提供此项。"
Username:
  description: "用于登录 Reolink 设备本身的用户名。不是 Reolink 云账户。"
Password:
  description: "用于登录 Reolink 设备本身的密码。不是 Reolink 云账户。"
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Protocol:
  description: 在 <abbr title="real-time streaming protocol">RTSP</abbr>、<abbr title="real-time messaging protocol">RTMP</abbr> 或 <abbr title="flash video">FLV</abbr> 流媒体协议之间切换。<abbr title="real-time streaming protocol">RTSP</abbr> 支持 4K 流（h265 编码），而 <abbr title="real-time messaging protocol">RTMP</abbr> 和 <abbr title="flash video">FLV</abbr> 不支持。<abbr title="flash video">FLV</abbr> 对摄像头的要求最低。
{% endconfiguration_basic %}

## 本文档中实体名称旁的星号（*）

如果下方列出的实体名称旁有星号（*），则表示该实体默认处于禁用状态。要使用此类实体，您必须先[启用该实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

## 数据更新：本文档中实体名称旁的加号（+）

如果下方列出的实体名称旁有加号（+），则表示该实体支持推送更新。这些实体的状态变化几乎是即时的。
作为冗余，所有实体的状态也会被轮询。对于连接到 NVR/Hub 的摄像头，轮询间隔为每个摄像头 10 秒，总计最少 60 秒。对于直接连接的摄像头，轮询间隔为 60 秒。对于没有加号（+）的实体，轮询是唯一的更新方式。因此，设备的状态变化可能需要一些时间才能反映到 Home Assistant 中。
一个例外是固件更新实体，它每 24 小时轮询一次。
另一个例外是电池供电的摄像头，大多数 {% term entities %} 仍会每 60 秒进行一次 {% term polling polls %}。但是，会导致摄像头从睡眠中唤醒的实体只会在以下事件期间被轮询：

- 摄像头自行唤醒（PIR 事件）且距上次更新超过 1 小时。
- 摄像头超过 6 小时未唤醒。
- 所有电池供电的摄像头同时未唤醒超过 12 小时。

可以通过对摄像头的单个 Reolink 实体（例如移动侦测二进制传感器）调用 `homeassistant.update_entity` 动作来执行所有实体的完整更新，这将唤醒连接到同一 hub/NVR 的所有电池供电摄像头。

## 支持的功能

### 摄像头流

此集成会创建若干摄像头实体，每种流类型对应一个具有不同分辨率的实体：

- Fluent（低分辨率）
- Balanced*（中等分辨率）
- Clear*（高分辨率，资源消耗大）
- Snapshots Fluent*（低分辨率）
- Snapshots Clear*（高分辨率）

Fluent 流摄像头实体默认启用；其他流默认禁用。
Snapshots 流提供一系列图像快照，以极低的帧率为代价实现极低的延迟；当 RTMP/RTSP/FLV 视频流延迟过大时可以使用它。
双镜头摄像头为第二个镜头提供额外的流。

#### 双向音频

如果摄像头型号支持双向音频（[请参阅 Reolink.com 上该摄像头型号的规格](#tested-models)），您可以在 Home Assistant 中摄像头实体的实时视图中通过摄像头讲话。

双向音频有以下要求：

- 在 {% my labs title="**Settings** > **System** > **Labs**" %} 中启用了 **Two-way audio** 预览功能。更多信息请参阅 [Home Assistant Labs](/home-assistant/integrations/labs/)。
- 集成的 **Protocol** 选项设置为 <abbr title="real-time streaming protocol">RTSP</abbr>。
- Home Assistant 需通过 HTTPS 打开，因为浏览器只允许通过安全连接访问麦克风。

### 二进制传感器

根据摄像头支持的功能（[请参阅 Reolink.com 上该摄像头型号的规格](#tested-models)），会添加以下二进制传感器：

- 移动侦测++
- 访客++（门铃按键）
- AI 人体侦测++
- AI 车辆侦测++
- AI 自行车侦测+
- AI 宠物侦测++
- AI 动物侦测++
- AI 人脸侦测++
- AI 包裹侦测++
- AI 婴儿啼哭侦测+（声音侦测）
- AI 越线人体+（最多 3 条线）
- AI 越线车辆+（最多 3 条线）
- AI 越线动物+（最多 3 条线）
- AI 区域入侵人体+（最多 3 个区域）
- AI 区域入侵车辆+（最多 3 个区域）
- AI 区域入侵动物+（最多 3 个区域）
- AI 区域逗留人体+（最多 3 个区域）
- AI 区域逗留车辆+（最多 3 个区域）
- AI 区域逗留动物+（最多 3 个区域）
- AI 物品遗留+（最多 3 个区域）
- AI 物品拿走+（最多 3 个区域）
- 防破坏+
- IO 输入+
- 睡眠状态+

\++ 这些传感器按以下方式（按顺序）接收事件：TCP 推送、Webhook 推送（直接连接的电池供电摄像头）、ONVIF 推送、ONVIF 长轮询或快速轮询（每 5 秒一次）。
接收事件的延迟以 TCP 推送为最佳，以快速轮询为最差；系统将使用检测到可用的最快方式，而不会使用较慢的方式。
作为冗余，这些传感器会与其他所有实体的更新一起每 60 秒轮询一次。
为确保获得最佳延迟，或者如果未收到移动/AI 事件，请参阅[移动/AI 事件不工作或延迟](#motionai-events-not-working-or-delayed)部分。

对于 **crossline**、**intrusion**、**linger**、**item forgotten** 和 **item taken** 实体，您需要先在 Reolink 应用中配置线/区域（**Settings** > **Detection alarm** > **Smart event detection**）。在 Reolink 应用中，您最多可以添加 3 个区域/线，并且对于每个区域/线，您可以启用/禁用人体/车辆/动物侦测。在 Reolink 应用中做出更改后的 60 秒内，相应的实体会自动出现在 Home Assistant 中。

**Tamper** 实体仅在启用 **Tamper alarm** 时才会激活。

### 数字（number）实体

根据摄像头支持的功能（[请参阅 Reolink.com 上该摄像头型号的规格](#tested-models)），会添加以下数字实体：

- 光学变焦控制+
- 对焦控制+
- 泛光灯开启亮度*+
- 泛光灯事件亮度*+
- 红外灯亮度
- 泛光灯事件开启时长*
- 泛光灯事件闪烁时长*
- 音量（摄像头）
- 对讲音量（摄像头）
- 门铃音量（摄像头）
- 报警音量（Home Hub）
- 消息音量（Home Hub）
- Chime 音量
- Chime 静音时长
- 音频降噪*
- 守位返回时间
- 移动侦测灵敏度
- PIR 灵敏度
- PIR 间隔*
- AI 人脸灵敏度
- AI 人体灵敏度
- AI 车辆灵敏度
- AI 自行车灵敏度
- AI 包裹灵敏度
- AI 宠物灵敏度
- AI 动物灵敏度
- AI 越线灵敏度+（最多 3 条线）
- AI 区域入侵灵敏度+（最多 3 个区域）
- AI 区域逗留灵敏度+（最多 3 个区域）
- AI 物品遗留灵敏度+（最多 3 个区域）
- AI 物品拿走灵敏度+（最多 3 个区域）
- AI 人脸延迟*
- AI 人体延迟*
- AI 车辆延迟*
- AI 自行车延迟*
- AI 包裹延迟*
- AI 宠物延迟*
- AI 动物延迟*
- AI 区域入侵延迟+（最多 3 个区域）
- AI 区域逗留延迟+（最多 3 个区域）
- AI 物品遗留延迟+（最多 3 个区域）
- AI 物品拿走延迟+（最多 3 个区域）
- 婴儿啼哭灵敏度
- 自动快速回复时长
- 自动追踪左边界
- 自动追踪右边界
- 自动追踪消失时间
- 自动追踪停止时间
- 日夜切换阈值*
- 图像亮度*+（默认 128）
- 图像对比度*+（默认 128）
- 图像饱和度*+（默认 128）
- 图像锐度*+（默认 128）
- 图像色调*+（默认 128）
- 预录制时长*
- 预录制停止电池电量*

**Floodlight turn on brightness** 控制泛光灯在由摄像头内部开启时（参见 **Floodlight mode** 选择实体）或使用 **Floodlight** 灯实体开启时的亮度。
**Floodlight event brightness** 控制泛光灯在因摄像头侦测到事件（例如人或车辆）而开启时的亮度，参见 **Floodlight event mode** 实体。

如果 **Floodlight event mode** 不处于 `on` 状态，**Floodlight event on time** 将处于 `unknown` 状态。
如果 **Floodlight event mode** 不处于 `flash` 状态，**Floodlight event flash time** 将处于 `unknown` 状态。

当摄像头未移动且在 **Guard return time** 秒内未侦测到人/宠物/动物/车辆，并且 **Guard return** 开关为开启状态时，摄像头将移回守位。

当 Reolink 门铃被按下时，将在 **Auto quick reply time** 秒后播放 **Auto quick reply message** 选择实体中的快速回复消息，除非 **Auto quick reply message** 设置为关闭。

如果 **Auto tracking** 开关实体已启用，并且物体从视野中消失或在 **Auto track disappear time**/**Auto track stop time** 内停止移动，摄像头将返回其原始位置。

**Day night switch threshold** 决定摄像头在何种光照水平下从 **Color** 切换到 **Black & white**。此值仅在 **Day night mode** 选择实体为 **Auto** 时生效。

### 按钮（button）实体

根据摄像头支持的功能（[请参阅 Reolink.com 上该摄像头型号的规格](#tested-models)），会添加以下按钮实体：

- <abbr title="pan, tilt, and zoom">PTZ</abbr> 停止
- PTZ 左转
- PTZ 右转
- PTZ 上转
- PTZ 下转
- PTZ 左上*
- PTZ 左下*
- PTZ 右上*
- PTZ 右下*
- PTZ 校准
- PTZ 变焦放大*
- PTZ 变焦缩小*
- PTZ 连续旋转*
- 守位前往
- 守位设置当前位置
- 预警笛
- 重启*
- 同步时间*

**PTZ left**、**right**、**up**、**down**、**left up**、**left down**、**right up**、**right down**、**zoom in** 和 **zoom out** 将使摄像头在相应方向上持续移动，直到调用 **PTZ stop** 或达到硬件限位。
**PTZ continuous rotation** 将使摄像头持续旋转，直到调用 **PTZ stop** 或再次调用 **PTZ continuous rotation**。

**Guard set current position** 会将当前位置设置为新的守位。

一些 Reolink <abbr title="pan, tilt, and zoom">PTZ</abbr> 摄像头可以以不同速度移动。对于这些摄像头，[PTZ move](/home-assistant/actions/reolink.ptz_move/) 动作可与 **PTZ left**、**right**、**up**、**down**、**zoom in** 或 **zoom out** 按钮实体配合使用，以指定速度。如果在为动作选择目标时未显示这些按钮实体，则该摄像头不支持自定义 <abbr title="pan, tilt, and zoom">PTZ</abbr> 速度。

### 选择（select）实体

根据摄像头支持的功能（[请参阅 Reolink.com 上该摄像头型号的规格](#tested-models)），会添加以下选择实体：

- 泛光灯模式（Off、Auto、Auto PIR、On at night、Schedule、Adaptive、Auto adaptive）
- 泛光灯事件模式（Off、On、Flash）
- 日夜模式+（Auto、Color、Black&White）
- <abbr title="pan, tilt, and zoom">PTZ</abbr> 预置位
- 播放快速回复消息
- 自动快速回复消息
- 自动追踪方式（Digital、Digital first、Pan/Tilt first）
- 门铃 LED（Stay off、Auto、Auto & always on at night）
- HDR*（Off、On、Auto）
- Binning 模式*（Off、On、Auto）
- 图像曝光模式*（Auto、Low noise、Anti-smearing、Manual）
- 抗频闪*（Off、Other、50 Hz、60 Hz）
- Clear 帧率*
- Fluent 帧率*
- Clear 码率*
- Fluent 码率*
- Chime 移动侦测铃声
- Chime 人体铃声
- Chime 宠物铃声
- Chime 车辆铃声
- Chime 访客铃声
- Hub 报警铃声
- Hub 访客铃声
- Hub 场景模式（Off、Disarmed、Home、Away）
- 电池供电工作模式（Power saving、Detection priority、Optimal surveillance、AI extended recording、Custom、Always on pre-recording、Always on continuous recording）
- 外接供电工作模式（Alarm recording、Continuous recording、Custom）
- 录制打包时长
- 预录制帧率*
- 录制后时长
- Clear 编码*（h264、h265）
- Fluent 编码*（h264、h265）

**PTZ preset** 预置位可以在 Reolink 应用/Windows/Web 客户端中设置，预置位的名称会在集成启动时加载到 Home Assistant 中。添加新的预置位后，请重启 Reolink 集成。

**Play quick reply messages**/**Auto quick reply messages** 可以在 Reolink 手机应用中录制，并同时提供一个名称。新增或更新的快速回复消息会在集成启动时加载到 Home Assistant 中。添加新的快速回复消息后，请重启 Reolink 集成。

**Hub scene modes** 可以在 Reolink 应用/客户端中设置。场景名称会在集成启动时加载到 Home Assistant 中。添加新的自定义场景后，请重启 Reolink 集成。

要在 Reolink Chime 上播放铃声，请使用 [Play chime](/home-assistant/actions/reolink.play_chime/) 动作。

### 警笛（siren）实体
如果摄像头或主机（hub）支持警笛，将会创建一个警笛实体。
使用警笛开启动作时，警笛会持续鸣响，直到调用警笛关闭动作。

在某些摄像头型号上，从关闭命令发出到声音停止之间可能有最多 5 秒的延迟。警笛开启动作支持设置音量和持续时间（在这种情况下无需调用关闭动作）。

### 开关实体

根据摄像头支持的功能（[参见 Reolink.com 上摄像头型号的规格说明](#tested-models)），将添加以下开关实体：

- 夜间模式红外灯
- 录制音频
- 事件时警笛
- 事件前警笛
- 防拆报警*
- 自动跟踪
- 自动对焦
- 布防返回
- PTZ 巡航（开始/停止）
- 门铃按键音
- 录制
- 手动录制+
- 预录制
- 监控规则
- 隐私模式+
- 隐私遮蔽
- 推送通知
- 事件时主机铃声
- 事件时邮件
- FTP 上传
- 启用 PIR*
- PIR 减少误报*
- 门铃 LED
- 启用有线门铃*

当**隐私模式**开启时，几乎所有其他实体都将不可用，因为摄像头会关闭 API 和视频流。当**隐私模式**关闭时，所有实体将重新变为可用。在创建自动化时请考虑这一点；在使用其他实体更改摄像头设置之前，请确保**隐私模式**处于关闭状态。

只有当在 Reolink 应用/客户端中的**设置**（齿轮图标）> **显示** > **隐私遮蔽**下配置了隐私遮蔽时，才会添加**隐私遮蔽**开关。添加隐私遮蔽后，需要重新加载 Home Assistant 中的 Reolink 集成，**隐私遮蔽**开关才会显示。

当**夜间模式红外灯**实体设置为关闭时，红外 LED 始终关闭。当**夜间模式红外灯**实体设置为开启时，摄像头处于夜视模式时红外 LED 将点亮。更多信息请参阅**日夜模式**选择实体。

对于 NVR，在 NVR 设备下将提供**录制**、**推送**、**事件时主机铃声**、**邮件**和 **FTP** 的全局开关，同时在摄像头设备下 NVR 的每个通道也有各自的开关。只有当全局开关和该通道开关都启用时，相应功能才会在给定通道上生效（与 Reolink 应用/客户端中的情况相同）。

只有在满足以下条件时，才会向手机提供**推送**通知：
- Home Assistant 中的**推送通知**开关为开启。
- 对于 NVR，全局开关和通道开关均为开启。
- 该手机 Reolink 应用中的推送通知为开启。

Reolink 应用中的推送通知独立于 Home Assistant 的设置，也独立于连接到同一摄像头的其他手机上的设置。Reolink 这样做是为了让您可以独立地按手机关闭推送通知。

**PTZ 巡航**位置首先需要使用 Reolink [应用](https://support.reolink.com/hc/en-us/articles/360008746833/)/[Windows 客户端](https://support.reolink.com/hc/en-us/articles/900003738126/)/网页客户端进行配置。如果没有配置位置，将不会添加 PTZ 巡航实体。首次添加巡航位置时，需要重启 Reolink 集成。

**手动录制**开关将在 10 分钟后自动关闭。因此，一旦手动录制开关被关闭或已过 10 分钟，录制就会结束。

轮询**启用有线门铃**开关的状态可能会使有线门铃发出轻微的咔嗒声，具体取决于门铃型号。因此该开关的状态只轮询一次（集成启动后约 1 分钟）。只有当您选择启用此开关时，启动时才可能出现咔嗒声。

**事件前警笛**开关仅在**事件时警笛**开关开启时才生效。

### 灯实体

根据摄像头支持的功能（[参见 Reolink.com 上摄像头型号的规格说明](#tested-models)），将添加以下灯实体：

- 泛光灯+
- 状态 LED

当**泛光灯**实体为开启时始终开启；为关闭时，则根据摄像头内部的泛光灯模式（关闭、自动、计划）进行控制，请参阅**泛光灯模式**选择实体。

### 传感器实体

根据摄像头支持的功能（[参见 Reolink.com 上摄像头型号的规格说明](#tested-models)），将添加以下传感器实体：

- 人员类型+（男人、女人）
- 动物类型+（狗、猫）
- 车辆类型+（轿车、SUV、皮卡、摩托车）
- PTZ 水平位置+
- PTZ 垂直位置+
- 日夜状态+（彩色、黑白、泛光灯彩色）
- Wi-Fi 信号*
- CPU 使用率*
- 硬盘/SD 存储空间*
- 电池电量百分比+
- 电池温度*+
- 电池状态*+（放电中、充电中、充电完成）

### 时间实体

根据摄像头支持的功能（[参见 Reolink.com 上摄像头型号的规格说明](#tested-models)），将添加以下时间实体：

- 泛光灯计划开始*+
- 泛光灯计划结束*+

**泛光灯计划开始**和**泛光灯计划结束**用于设置在**泛光灯模式**选择实体设置为**计划**时泛光灯点亮的时间窗口。由于摄像头仅在此模式下存储计划，因此设置任一时间也会将泛光灯切换为**计划**模式。如果配置的时间窗口覆盖当前时间，泛光灯将立即点亮。时间以 24 小时制 `HH:MM` 格式输入，并使用摄像头自身的时钟和时区进行计算（Home Assistant 不会进行转换）。支持跨午夜的时间窗口，例如开始时间为 `22:00`、结束时间为 `06:00`。

### 更新实体

提供一个更新实体，每 24 小时检查一次固件更新。
更新检查同时通过摄像头 API 和直接从 [Reolink 下载中心](https://reolink.com/download-center/)进行。
因此，即使 Reolink 应用/Windows 客户端/网页客户端不一定能发现该更新，Home Assistant 中的更新实体也可以从 [Reolink 下载中心](https://reolink.com/download-center/)查找并安装固件更新。

### 用于回放录像的媒体浏览器

如果摄像头支持录制到 SD 卡或 NVR/主机（[参见 Reolink.com 上摄像头型号的规格说明](#tested-models)），Reolink 集成将提供一个媒体浏览器，通过它可以访问摄像头的录像。
在侧边栏中，选择“媒体”>“Reolink”，然后选择您想查看录像的**摄像头**。可选地，选择您想要高还是低**分辨率**的视频流，并选择录像**日期**。这里将显示当天所有可用的视频文件。
在 Home Assistant 中可以查看最多 1 个月前的录像。

{% include integrations/actions.md %}

## 兼容 Home Assistant 认证设备

{% include integrations/device_list.html brand="reolink" %}

Elite Floodlight WiFi 需要市电供电。通过 USB 供电时无法集成。

## 已测试的型号

### 已测试的直连型号

以下型号已经过测试，确认可以通过直连方式与 Home Assistant 配合使用：

- C1 Pro*
- C2 Pro*
- [CX410](https://reolink.com/product/cx410/)
- [CX810](https://reolink.com/product/cx810/)
- [E1 Pro](https://reolink.com/product/e1-pro/)
- [E1 Zoom](https://reolink.com/product/e1-zoom/)
- [E1 Outdoor](https://reolink.com/product/e1-outdoor/)
- [E1 Outdoor PoE](https://reolink.com/product/e1-outdoor-poe/)
- [E1 Outdoor Pro](https://reolink.com/product/e1-outdoor-pro/)
- [E331](https://reolink.com/product/e331/)
- [FE-P](https://reolink.com/product/fe-p/)（视频流仅支持“鱼眼”或“五合一”视图，不支持“双全景”、“四分”、“圆柱”、“去鱼眼”或“半球”视图）
- [FE-W](https://reolink.com/product/fe-w/)（视频流仅支持“鱼眼”或“五合一”视图，不支持“双全景”、“四分”、“圆柱”、“去鱼眼”或“半球”视图）
- [Lumus Pro](https://reolink.com/product/lumus-pro/)
- RLC-410*
- [RLC-410W](https://reolink.com/product/rlc-410w/)
- RLC-411*
- RLC-420*
- RLC-423*
- [RLC-510A](https://reolink.com/product/rlc-510a/)
- RLC-511*
- RLC-511W*
- [RLC-511WA](https://reolink.com/product/rlc-511wa/)*
- RLC-520*
- [RLC-520A](https://reolink.com/product/rlc-520a/)
- RLC-522*
- [RLC-810A](https://reolink.com/product/rlc-810a/)
- [RLC-810WA](https://reolink.com/product/rlc-810wa/)
- [RLC-811A](https://reolink.com/product/rlc-811a/)
- [RLC-81MA](https://reolink.com/product/rlc-81ma/)
- [RLC-81PA](https://reolink.com/product/rlc-81pa/)
- [RLC-820A](https://reolink.com/product/rlc-820a/)
- [RLC-822A](https://reolink.com/product/rlc-822a/)
- [RLC-823A](https://reolink.com/product/rlc-823a/)
- [RLC-830A](https://reolink.com/product/rlc-830a/)
- [RLC-833A](https://reolink.com/product/rlc-833a/)
- [RLC-840A](https://reolink.com/product/rlc-840a/)
- [RLC-843A](https://reolink.com/product/rlc-843a/)
- [RLC-1212A](https://reolink.com/product/rlc-1212a/)
- [RLC-1240A](https://reolink.com/product/rlc-1240a/)
- [RLN8-410 NVR](https://reolink.com/product/rln8-410/)
- [RLN16-410 NVR](https://reolink.com/product/rln16-410/)
- [RLN36 NVR](https://reolink.com/product/rln36/)
- [RLN12W NVR](https://reolink.com/product/rln12w/)
- [NVS8 NVR](https://reolink.com/product/nvs8/)（RLN8 的零售版）
- [NVS16 NVR](https://reolink.com/product/nvs16/)（RLN16 的零售版）
- [RP-PCB8MZ](https://reolink.com/product/rp-pcb8mz/)
- [Reolink Chime](https://reolink.com/product/reolink-chime/)（连接到门铃或 Home Hub 时）
- [Reolink Duo WiFi](https://reolink.com/product/reolink-duo-wifi-v1/)
- [Reolink Duo 2 WiFi](https://reolink.com/product/reolink-duo-wifi/)
- [Reolink Duo 3V PoE](https://reolink.com/product/reolink-duo-3v-poe/)
- Reolink Duo Floodlight（[PoE](https://reolink.com/product/reolink-duo-floodlight-poe/) 和 [Wi-Fi](https://reolink.com/product/reolink-duo-floodlight-wifi/)）
- [Reolink Elite WiFi](https://reolink.com/product/elite-wifi/)
- [Reolink Floodlight PoE 和 Wi-Fi*](https://reolink.com/product/reolink-floodlight/)
- [Reolink Home Hub](https://reolink.com/product/reolink-home-hub/)
- [Reolink Home Hub Mini](https://reolink.com/product/home-hub-mini/)
- [Reolink Home Hub Pro](https://reolink.com/product/reolink-home-hub-pro/)
- [Reolink Lumus](https://reolink.com/product/reolink-lumus/)
- Reolink Video Doorbell（[PoE 黑色](https://reolink.com/product/reolink-video-doorbell/)、[PoE 白色](https://reolink.com/product/reolink-video-doorbell/)）

以下电池供电型号已经过测试，确认可以通过直连方式与 Home Assistant 配合使用：

- [Reolink Battery Video Doorbell (2nd Gen)](https://reolink.com/product/reolink-video-doorbell-2nd-gen/)

*这些型号已停产，不再销售，但它们将继续与 Home Assistant 配合使用。

### 已测试的电池供电型号

电池供电的 Reolink 摄像头可以借助 Reolink Home Hub 或 NVR 与 Home Assistant 配合使用。Home Hub/NVR 将充当电池供电摄像头与 Home Assistant 之间的桥梁，以节省电池寿命。电池供电摄像头的所有功能都将可用，与常规供电摄像头一样。

某些电池供电型号也可以在没有 Home Hub 或 NVR 的情况下直接连接到 Home Assistant。这些型号列在[已测试的直连型号](#tested-directly-connected-models)下。直连的电池摄像头使用 webhook 将其移动/AI 事件推送到 Home Assistant，相关要求请参阅[移动/AI 事件不工作或延迟](#motionai-events-not-working-or-delayed)。

在 Home Assistant 中查看摄像头视频流会使电池摄像头在查看期间保持唤醒，从而消耗电池寿命。因此，请确保不要在经常被查看的仪表盘（如壁挂面板仪表盘）上使用摄像头视频流。您可以通过确认“睡眠状态”实体在电池摄像头未被主动使用时会变为“睡眠中”来检查其是否正常工作。

以下主机/NVR 已经过测试，确认可以在 Home Assistant 中与电池供电型号配合使用：

- [Reolink Home Hub](https://reolink.com/product/reolink-home-hub/)
- [Reolink Home Hub Mini](https://reolink.com/product/home-hub-mini/)
- [Reolink Home Hub Pro](https://reolink.com/product/reolink-home-hub-pro/)
- [RLN8-410 NVR](https://reolink.com/product/rln8-410/)（仅限硬件版本 N7MB01、N3MB01、N2MB02 或 H3MB18。硬件版本 H3MB02 和 H3MB16 自 2022 年以来未获得固件更新）
- [RLN16-410 NVR](https://reolink.com/product/rln16-410/)（仅限硬件版本 N6MB01 或 H3MB18。硬件版本 H3MB02 自 2022 年以来未获得固件更新）
- [RLN36 NVR](https://reolink.com/product/rln36/)
- [NVS8 NVR](https://reolink.com/product/nvs8/)（RLN8 的零售版）
- [NVS16 NVR](https://reolink.com/product/nvs16/)（RLN16 的零售版）

以下电池供电型号已经过测试，确认可以通过 Reolink Home Hub/NVR 配合使用：

- [Argus 3 Pro](https://reolink.com/product/argus-3-pro/)
- [Argus 4 Pro](https://reolink.com/product/argus-4-pro/)
- [Argus Eco](https://reolink.com/product/argus-eco/)
- [Argus Eco Ultra](https://reolink.com/product/argus-eco-ultra/)
- [Argus PT](https://reolink.com/product/argus-pt/)
- [Reolink Altas](https://reolink.com/product/reolink-altas/)
- [Reolink Altas PT Ultra](https://reolink.com/product/altas-pt-ultra/)
- [Reolink Video Doorbell (Battery)](https://reolink.com/product/reolink-doorbell-battery/)

Reolink 提供了[这份更大的电池摄像头型号列表](https://support.reolink.com/hc/en-us/articles/32379509281561-Reolink-Home-Hub-Compatibility/)，这些型号与 Home Hub 兼容，应可与 Home Assistant 配合使用。

### 仅支持通过 NVR/Home Hub 使用的型号

以下型号不支持直连。
但是，这些摄像头可以通过 NVR 或 Home Hub 与此集成配合使用，其中 NVR/Home Hub 连接到 Home Assistant。

- B400*
- B500*
- B500W*
- B800*
- B800W*
- B1200*
- D400*
- D500*
- D800*
- D1200*
- E1

*这些型号仅作为包含 NVR 的套装销售。

### 不兼容的型号
Reolink LTE 摄像头不适用于此集成。

- Reolink Go Plus
- Reolink Go PT Plus
- Reolink Go PT Ultra
- Reolink Go Ranger PT
- Reolink Go Ultra
- Reolink TrackMix LTE
- Reolink TrackMix LTE Plus

## 初始设置

### 1. 初始化并配置摄像头凭据。

全新的 Reolink 摄像头首先需要连接到网络并进行初始化。初始化期间，需要设置摄像头的凭据。
有几种方法可以实现这一点：

#### 通过应用/客户端连接 Reolink

推荐的方法是使用 [Reolink 移动应用、Windows 或 Mac 客户端](https://reolink.com/software-and-manual/)，并按照屏幕上的说明操作。

#### 通过 Web 浏览器连接 Reolink

当您的摄像头有 LAN 端口时（大多数 Wi-Fi 摄像头也有 LAN 端口）：

   1. 首先使用 LAN 线缆将摄像头连接到您的网络。
   2. 找到摄像头的 IP 地址（例如在路由器中查看），然后在 Web 浏览器中访问该 IP 地址。
   3. 按照屏幕上的说明先设置凭据（在 Home Assistant 中使用相同的凭据）。
   4. 如果它是 Wi-Fi 摄像头：
      - 转到 **设置**（齿轮图标）> **网络**，填写您的 Wi-Fi SSID 和密码。
        - 如果您同时有 2.4 GHz 和 5 GHz 网络，请查看摄像头的用户指南，了解支持哪种工作频率。
      - 之后您可以断开 LAN 线缆，摄像头将自动切换到 Wi-Fi 连接。

#### 二维码

您也可以使用自制的二维码连接 Wi-Fi 摄像头。连接后，按照 **Web 浏览器** 下的说明操作。
使用 ISO-8859-1 字符编码（不是 UTF-8）创建包含以下 XML 字符串的二维码：

    <QR><S>ssid</S><P>password</P><C>last4</C></QR>

使用您 Wi-Fi 网络的 `ssid` 和 `password`。
`last4` 是摄像头本身（底部）印制的二维码的最后 4 位数字。
通常，这些数字直接印在二维码下方。或者，您可以扫描二维码并获取最后 4 位数字。

然后，将摄像头对准二维码并通电。初始化、读取二维码并连接到您的 Wi-Fi 大约需要一分钟。

### 2. 在 Home Assistant 中添加集成

使用您在步骤 1 中设置的凭据，在 Home Assistant 中设置 Reolink 集成。

## 移除集成

### 移除直接连接的摄像头/NVR/Home Hub

移除直接连接的摄像头/NVR/Home Hub 可以通过按照以下步骤移除集成来完成：

{% include integrations/remove_device_service_steps.md %}

这也会从 Home Assistant 中移除所有连接到 NVR/Home Hub 的摄像头/响铃器。

### 从 NVR/Home Hub 移除摄像头

从 NVR/Home Hub 移除摄像头可以通过按照以下步骤删除设备来完成：

1. 如果摄像头直接连接到 NVR（PoE），请先物理断开摄像头与 NVR 之间的以太网线缆。
2. 然后按照 [NVR 说明](https://support.reolink.com/hc/en-us/articles/900003769346-How-to-delete-offline-camera-information-on-Channel-Management-Page-via-Reolink-NVR-New-UI-/) 或 [Home Hub 说明](https://support.reolink.com/hc/en-us/articles/33883674141977-How-to-Change-Camera-Order-Remove-Device-from-Reolink-Home-Hub/) 从 NVR/Home Hub 移除摄像头。
3. 转到 {% my integrations title="**Settings** > **Devices & services**" %} 并选择集成卡片。
4. 从集成条目列表中，选择您要从中移除摄像头的 NVR/Home Hub 集成实例下方的 **x 个设备**。
5. 从设备列表中选择您要移除的摄像头
6. 在 **设备信息** 下方，选择三点 {% icon "mdi:dots-vertical" %} 菜单。然后选择 **删除**。

### 移除响铃器

从门铃移除响铃器可以通过按照以下步骤删除响铃器来完成：

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %} 并选择集成卡片。
2. 从集成条目列表中，选择您要从中移除响铃器的门铃/NVR/Home Hub 集成实例下方的 **x 个设备**。
3. 从设备列表中选择您要移除的响铃器
4. 在 **设备信息** 下方，选择三点 {% icon "mdi:dots-vertical" %} 菜单。然后选择 **删除**。

这也会在 Reolink 应用/客户端中解除响铃器与门铃的配对。因此，按下门铃时响铃器将不再响铃。

## 示例

### 在仪表盘中显示摄像头

在仪表盘中显示摄像头的一种方法是使用图片概览卡片。
例如，您可以在卡片上放置箭头按钮来[控制摄像头](/home-assistant/dashboards/picture-glance/#creating-a-card-to-control-the-camera)。

### 发送富通知

当有人按响 Reolink 门铃，或 Reolink 摄像头检测到运动、人员等事件时，您可以在手机上接收富通知。

<p class='img'>
  <img src='/home-assistant/images/integrations/reolink/rich_notification__small_notification.jpg' alt='Screenshot: Small phone notification'>
  <img src='/home-assistant/images/integrations/reolink/rich_notification__big_notification.jpg' alt='Screenshot: Expanded phone notification'>
</p>

{% details "Rich notification tutorial" icon="mdi:cursor-hand" %}

先决条件：

- 此 [Reolink 集成](#configuration)
- [Android 或 iOS 伴侣应用](https://companion.home-assistant.io/docs/getting_started#setting-up)
- [Home Assistant 的远程访问](/home-assistant/docs/configuration/remote/)。虽然您可以在没有远程访问的情况下接收文本通知，但要在通知中看到摄像头图像（富通知），手机需要能够访问 Home Assistant。当手机与 Home Assistant 位于同一网络时，即使没有远程访问，富通知也始终有效。

1. 要接收此类富通知，我们将要在 Home Assistant 中创建一个自动化。在 Home Assistant 中转到 {% my automations title="**Settings** > **Automations & scenes**" %} 并选择 **创建自动化** > **创建新自动化**。

![Settings button](/home-assistant/images/integrations/reolink/rich_notification__settings.png)
![Automations & scenes button](/home-assistant/images/integrations/reolink/rich_notification__automations_and_scenes.png)
![Create automation button](/home-assistant/images/integrations/reolink/rich_notification__create_automation.png)

<p class='img'>
  <img src='/home-assistant/images/integrations/reolink/rich_notification__new_automation.png' alt='Screenshot: new automation'>
</p>

2. 在 **当** 下，选择：**添加触发器** > **实体** > **状态**。

![Add trigger](/home-assistant/images/integrations/reolink/rich_notification__add_trigger.png)
![Entity](/home-assistant/images/integrations/reolink/rich_notification__entity.png)
![State](/home-assistant/images/integrations/reolink/rich_notification__state.png)

<p class='img'>
  <img src='/home-assistant/images/integrations/reolink/rich_notification__new_trigger.png' alt='Screenshot: new trigger'>
</p>

  然后在 **实体** 下，从下拉列表中选择与您要接收富通知的摄像头事件对应的二进制传感器。对于 Reolink 集成，选项包括：

    - binary_sensor.*camera name*_motion
    - binary_sensor.*camera name*_person
    - binary_sensor.*camera name*_vehicle
    - binary_sensor.*camera name*_pet
    - binary_sensor.*camera name*_animal
    - binary_sensor.*camera name*_visitor（门铃按下）
    - binary_sensor.*camera name*_package

<p class='img'>
  <img src='/home-assistant/images/integrations/reolink/rich_notification__entity_select.png' alt='Screenshot: Entity select'>
</p>

  请注意，这些实体名称将翻译为您配置 Home Assistant 时使用的语言。您可以键入以搜索所有实体。如果您想为多个摄像头事件（如人员检测和车辆检测）发送相同消息，可以添加多个触发器。您也可以为每个事件创建具有不同消息的多个自动化。在本例中，我们选择了用于门铃按下的访客检测：

3. 在 **到** 下选择检测到事件时的状态：对于 visitor 选择 **开启**，对于其他传感器选择 **检测到**：

<p class='img'>
  <img src='/home-assistant/images/integrations/reolink/rich_notification__state_select.png' alt='Screenshot: State select'>
</p>

4. 在 **并且如果** 下，您可以**可选地**限制通知需要发送的时机。

- 例如，仅在您不在家时。如果您在应用设置期间允许位置跟踪，伴侣应用将基于您手机的 GPS 提供 device_tracker 实体。我们将以此为例，但您可以根据需要添加任意数量的条件：

  选择 **+ 添加条件** > **实体** > **状态**。然后在 **实体** 下选择您手机的 device_tracker 实体，并在 **状态** 下选择 **在家**。

<p class='img'>
  <img src='/home-assistant/images/integrations/reolink/rich_notification__device_tracker_condition.png' alt='Screenshot: Device tracker condition'>
</p>

- 如果您想使用冷却时间来限制发送的通知数量，可以使用以下模板条件：

  再次选择 **添加条件** > **其他条件** > **模板**。然后，在 **值模板** 下，键入以下内容：

```yaml
{{as_timestamp(now()) - as_timestamp(state_attr('automation.reolink_push', 'last_triggered'), 0) > 30}}
```

  `automation.reolink_push` 是此自动化的名称，将在步骤 7 中设置，`30` 是冷却时间（以秒为单位）。

<p class='img'>
  <img src='/home-assistant/images/integrations/reolink/rich_notification__cooldown_time_condition.png' alt='Screenshot: cooldown time condition'>
</p>

5. 在 **则执行** 下，选择 **添加动作** > **摄像头** > **拍摄快照**。

![Add action button](/home-assistant/images/integrations/reolink/rich_notification__add_action.png)
![Camera button](/home-assistant/images/integrations/reolink/rich_notification__camera.png)
![Take snapshot button](/home-assistant/images/integrations/reolink/rich_notification__take_snapshot.png)

  在 **目标** 下，选择 **选择实体** 并选择您要将图像添加到通知中的摄像头。

![Choose entity button](/home-assistant/images/integrations/reolink/rich_notification__chose_entity.png)
![Select Fluent camera](/home-assistant/images/integrations/reolink/rich_notification__select_fluent_camera.png)

  在 **文件名** 下，填写 `/media/reolink_snapshot/last_snapshot_doorbell.jpg`。第一部分 `/media/` 绝对必要，以便您的手机在收到通知时能够访问保存的图像。文件夹和文件名的其余部分可以随意更改，只要您在步骤 6 中填写相同的文件名即可。

<p class='img'>
  <img src='/home-assistant/images/integrations/reolink/rich_notification__screenshot_take_snapshot.png' alt='Screenshot: take snapshot'>
</p>

6. 通过在下方选择 **添加动作** > **通知** > **通过 mobile_app_<phone name> 发送通知** 来添加另一个动作。

![Add action button](/home-assistant/images/integrations/reolink/rich_notification__add_action.png)
![Notifications button](/home-assistant/images/integrations/reolink/rich_notification__notifications.png)
![Send a notification via mobile app](/home-assistant/images/integrations/reolink/rich_notification__send_to_mobile_button.png)

  在 **消息** 下，键入您希望在通知中接收的文本。例如，“有人按了门铃”。
  如果您想为通知设置标题，请选择 **标题** 选项。例如，如果您有多台摄像头向您发送通知，请选择摄像头名称：`Doorbell`。
  选择 **数据** 选项并填写 `image: /media/local/reolink_snapshot/last_snapshot_doorbell.jpg`。请注意，步骤 5 的文件名中的 `/media/` 现在需要更改为 `/media/local/`。文件名的其余部分需要与步骤 5 中相同。

<p class='img'>
  <img src='/home-assistant/images/integrations/reolink/rich_notification__send_to_mobile.png' alt='Screenshot: send notification'>
</p>

  您可以进一步个性化通知，甚至控制当您在手机上点击通知时会发生什么，[在此处了解更多信息](https://companion.home-assistant.io/docs/notifications/notifications-basic/)。

7. 选择 **保存**，为您的自动化命名，例如 `doorbell notification`，然后再次选择 **保存**。

![Save](/home-assistant/images/integrations/reolink/rich_notification__save.png)

  一切就绪，按响您的门铃，然后在手机上查看通知。请记住，需要满足 **并且如果** 下的条件，否则您将不会收到通知。

{% enddetails %}

### 自动化创意

- 一旦摄像头检测到人员、车辆或动物，就打开摄像头附近的（户外）灯光，以提高夜间图像清晰度。
- 当您到家时（例如基于地理围栏）关闭通知和录制，并在您离家时重新开启。
- 将富通知自动暂停一段时间

{% details "Auto-pause rich notifications tutorial" icon="mdi:cursor-hand" %}

**目标**：本教程结束时，您将在仪表盘上拥有一个带有不同时间选项的下拉菜单，用于暂停通知。时间结束后，通知将再次激活。效果如下：

![Overview of end result](/home-assistant/images/integrations/reolink/auto_pause__overview.png)

1. 首先，从 **设置** > **设备与服务** > **辅助元素** > **+ 创建辅助元素** > **下拉菜单** 创建下拉菜单。 
   - 决定您想要多少个时间延迟选项。 
   - 将它们全部添加到下拉菜单中，如下所示。 
   - 您的第一个条目需要是“通知已激活”（或类似措辞），用于表示通知已开启。 
   - 您可以根据需要定义任意数量的时间选项。并且您可以定义任何时间间隔，例如 22 分钟、2 小时。

    ![Dropdown](/home-assistant/images/integrations/reolink/auto_pause__dropdown.png)

2. 接下来，同样从 **辅助元素** 菜单创建一个 **计时器**。 
   - 将持续时间保留为全零。选中 **恢复状态和时间** 复选框。

     ![Timer](/home-assistant/images/integrations/reolink/auto_pause__timer.png)

3. 现在您将创建一个新的自动化脚本。 
   - 对于 **当**，选择 **+ 添加触发器** > **实体** > **状态**，并为实体选择您的下拉框，在 **从** 中选择您的“通知已激活”或您为顶部项选择的任何内容。

   ![Automation When dropdown](/home-assistant/images/integrations/reolink/auto_pause__automation_when.png)

4. 使用 **+ 添加触发器** > **实体** > **状态** 添加另一个触发器，并为实体选择您的计时器，在 **到** 中选择“空闲”。 
   - 现在选择此触发器的三点 {% icon "mdi:dots-vertical" %} 菜单，然后按 **编辑 ID**。在 **触发器 ID** 中键入“TIMER DONE”。

    ![Automation When timer](/home-assistant/images/integrations/reolink/auto_pause__automation_when_timer.png)

5. **并且如果** 部分没有任何内容。在 **则执行** 部分，选择 **添加动作** > **块** > **选择**。 
   - 您将拥有与下拉框中时间数量一样多的选项，外加一个用于重置下拉框的选项。 
   - 首先，我们创建重置下拉框的选项。这需要是第一个选项。 
   - 在 **选项 1** 下，选择 **+ 添加条件** > **其他条件** > **由...触发**。 
   - 现在勾选“TIMER DONE”前面的复选框。

    ![Automation Triggered by](/home-assistant/images/integrations/reolink/auto_pause__automation_triggered_by.png)

6. 在此 **选项 1** 下添加一个动作，选择 **选择** 作为您的动作，然后选择 **第一个**。 
   - 然后输入您的下拉框作为实体。 
   - 当计时器结束时，这会将您的下拉框更改回第一个条目。 
   - 这将允许您的通知自动化再次运行。

    ![Automation Select first](/home-assistant/images/integrations/reolink/auto_pause__automation_select_first.png)

7. 现在我们来编写用于暂停通知的第一个选项。 
   - 在 **选项 2** 下，选择 **+ 添加条件** > **实体** > **状态**。 
   - 您的下拉框放入 **实体**，对于 **状态** 选择您的第一个时间延迟。

   ![Automation Choose](/home-assistant/images/integrations/reolink/auto_pause__automation_choose.png)

8. 对于 **+ 添加动作**，选择 **辅助元素** > **计时器** > **启动**，并输入您的计时器实体。 
   - 勾选持续时间框，并输入您用于第一个时间延迟的时间延迟。格式为 HH:MM:SS

    ![Automation Start timer](/home-assistant/images/integrations/reolink/auto_pause__automation_start_timer.png)

9. 这里只剩下根据您的下拉框中的条目数量来复制选项 2。 
   - 对于每个新选项，您唯一需要做的更改是为下拉框选择正确的状态（时间量），然后更改计时器中的时间量。 
   - 您可以通过点击选项最右侧的三点 {% icon "mdi:dots-vertical" %} 菜单轻松复制。

10. 最后，您需要应用此新功能。 
    - 进入您的富通知自动化，或者任何您希望拥有暂停控制的自动化，并添加一个条件。 
    - 下面是一个示例。在 **并且如果** 中按 **+ 添加条件** > **实体** > **状态**，选择下拉框作为实体，并选择第一个条目“通知已激活”作为状态。

    ![Condition](/home-assistant/images/integrations/reolink/auto_pause__condition.png)

11. 将下拉框和计时器添加到您的仪表盘，一切就绪。 
    - 以下是它运行（保持通知暂停）时的样子。 
    - 您可以通过选择计时器，然后选择完成来提前结束它。这会结束计时器，使其进入空闲状态，自动化会将下拉框重置为激活状态。

    ![Result when running](/home-assistant/images/integrations/reolink/auto_pause__result_when_running.png)

{% enddetails %}

- 当有人按下门铃时，在全屋的扬声器（Echo Dot/Google Home/智能中枢）上播放铃声。
- 当门铃被按下时，暂停电视并在电视上显示通知徽标（仅当电视已开启时）。
- 仅在不在家时（地理围栏）播放 Reolink 门铃的快速回复消息
- 如果一台摄像头/运动传感器检测到事件，则唤醒并开始附近其他电池摄像头录制。
- 当一台摄像头检测到人员、车辆或动物时，打开附近其他摄像头的聚光灯或警笛。
- 如果摄像头检测到人员/车辆/动物，则使用 PTZ 预置位将其他 PTZ 摄像头指向该方向。
- 使用 PTZ 预置位和快照服务在不同方向制作延时摄影。
- 根据日落/日出时间或（户外）灯光的状态切换日夜模式（彩色/红外黑白），而不是依赖内置光线传感器。
- 根据时间和/或您是否在家（地理围栏）更改摄像头音量
- 当检测到人员/车辆/动物时，提高摄像头的帧率和最大比特率，并在无检测 1 分钟后再次降低。这可以节省存储空间，因此您可以在 24/7 录制时录制更长时间，而不会影响事件期间的图像清晰度。
- 如果摄像头检测到人员，则按顺序并带有一定时间延迟打开靠近窗户的室内灯光，使其看起来像有人在家。
- 当有人按门铃时，在墙面面板、平板电脑或 Google Home 显示屏上全屏显示摄像头视频流。
- 根据日落/日出切换摄像头的 HDR 模式
- 创建一个输入布尔值辅助元素，以便轻松禁用所有摄像头的通知，并在 1 小时后自动再次启用通知。

## 已知限制
- Reolink Home Assistant 集成中不提供文本转语音。
- 4K 摄像头视频流采用 H265 编码，浏览器（如 Chrome、Firefox、Edge 或 Safari）对播放 H265 编码的支持仍然非常有限，因此 4K 清晰视频流可能无法在所有浏览器中或所有手机的 Home Assistant Companion 应用中播放。默认情况下，Home Assistant 中仅启用较低分辨率的 Fluent 摄像头实体。此 Fluent 视频流采用 H264 编码，可在任何浏览器或手机上播放。

## 故障排除

### 无法设置该集成

- 较新的 Reolink 设备可以设置为**账户设备**，而不是**本地设备**。账户设备绑定到 Reolink 云账户，不允许使用用户名和密码进行本地登录，因此 Home Assistant 无法连接到它。在 Reolink 应用中，账户设备会在设备名称旁标有个人资料图标 {% icon "mdi:account" %}（请参阅 [Reolink 关于 Reolink 应用中图标的文章](https://support.reolink.com/articles/22170873096729-Introduction-to-the-Icons-on-Reolink-App/)）。你也可以使用 Reolink 应用设备列表左上角的选择器，在**所有设备**、**本地设备**和**账户设备**之间切换，以查看你的设备列在哪个类别下。如果收到设备被配置为账户设备的错误，请在 Reolink 应用中将设备切换为**本地设备**：打开设备并转到**设备设置** > **高级** > **恢复**。之后，该设备会在账户设备列表中显示**访问错误**；点击它并选择**删除**。然后使用 **+** 图标（通过二维码、UID 或 LAN）再次添加设备，并通过创建密码完成初始设置，使其作为本地设备添加。有关更多信息，请参阅 [Reolink 关于本地设备和账户设备的文章](https://support.reolink.com/articles/61043321354265-Introduction-to-Reolink-Local-Device-and-Account-Device/)。
- 在 Home Assistant 设备和 Reolink 设备之间使用 VLAN 或其他网络限制是可行的，但如果配置不当，也已知会导致问题。确保未阻止 HTTP（端口 80）、HTTPS（端口 443）、RTMP（端口 1935）、RTSP（端口 554）、ONVIF（端口 8000）和 TCP（端口 9000）通信。对于直接连接 Reolink 电池摄像头，Home Assistant 设备和电池摄像头之间的所有 UDP 端口都需要不受限制。遇到问题时，请先测试将 Reolink 设备移到与 Home Assistant 设备相同的 VLAN，并解除它们之间的所有限制，是否能解决问题。
- 较旧的固件版本不会公开集成正常运行所需的必要信息。在设置集成之前，确保摄像头已更新到[最新固件](https://reolink.com/download-center/)。请注意，Reolink 应用/Windows/Web 客户端中的自动更新和检查更新功能通常不会显示最新的可用固件版本。因此，请在线查看 [Reolink 下载中心](https://reolink.com/download-center/) 中的版本。
- 直接连接或通过 Home Hub 或 NVR 连接电池摄像头时，请确保摄像头在设置期间在线。处于睡眠状态且无法唤醒、电池耗尽或超出 Wi-Fi 范围的电池摄像头无法被 Home Assistant 访问。请检查你是否可以在 [Reolink 移动应用、Windows 或 Mac 客户端](https://reolink.com/software-and-manual/)中打开摄像头的实时视图，必要时为电池充电，或将摄像头移近 Wi-Fi 接入点。

以下步骤不适用于直接连接的电池摄像头，因为这些摄像头没有 HTTP(S) Web 服务器。

- 在浏览器中通过摄像头的 IP 地址 `https://<your-camera-ip>` 测试能否访问摄像头。如果无法访问，请在 [Reolink 移动应用、Windows 或 Mac 客户端](https://reolink.com/software-and-manual/)中确保至少启用一个 HTTP/HTTPS 端口，路径为**设置** > **顶部摄像头型号框** > **网络信息** > **高级**（移动端）或**设置** > **网络** > **高级** > **端口设置**（PC）。请参阅 Reolink 网站上的[附加说明](https://support.reolink.com/hc/en-us/articles/900000621783-How-to-Set-up-Reolink-Ports-Settings/)。
- 在某些较旧的摄像头型号上，需要启用 RTMP 端口，HTTP(S) 端口才能正常工作。如果在一个 HTTP/HTTPS 端口已启用的情况下收到 `Cannot connect to host` 错误，请确保此端口也已启用。
- 如果启用 HTTP/HTTPS 端口后，集成和浏览器仍无法连接到摄像头，请尝试在摄像头上创建新用户；这在某些情况下可以解决问题。

### 实体间歇性变为不可用

- 请注意，当隐私模式开启时，几乎所有实体（包括移动/AI 侦测和摄像头视频流）都会变为不可用。检查**隐私模式**实体的历史记录，以查看这是否导致问题。
- 建议在路由器中为 Reolink 摄像头/NVR 设置静态 IP 地址，以防止 IP 地址变化时出现（临时）连接问题。
- 不要在 Reolink 设备本身设置静态 IP，而是将**连接类型**保留为 **DHCP**，路径为**设置** > **网络** > **网络信息** > **设置**。如果你在 Reolink 设备本身将其设置为**静态**，已知会在网络中产生不正确的 DHCP 请求。不正确的 DHCP 请求会导致 Home Assistant 为摄像头使用错误的 IP 地址，从而引发连接问题。该问题源自 Reolink 固件，即使你在 Reolink 设备中设置了静态 IP 地址，它仍会继续发送 DHCP 请求。
- Reolink 摄像头支持的并发连接数量有限。因此，同时使用 Frigate、Blue Iris 或 Scrypted 等第三方软件，或同时使用 ONVIF 集成，可能导致摄像头断开连接。这会导致 Home Assistant 中 Reolink 实体短暂不可用。尤其是当连接来自运行 Home Assistant 的同一设备（IP）时，Reolink 摄像头可能会混淆，从而放弃一个连接而选择来自同一主机 IP 的另一个连接。如果你遇到实体断开连接/不可用，请先暂时关闭其他连接（如 Frigate），以诊断这是否是问题所在。如果确实是问题所在，你可以尝试将第三方软件移到不同的主机（IP 地址），因为已知这通常能解决问题。你也可以尝试在 Home Assistant 和/或第三方软件中将协议切换为 FLV，因为已知这对摄像头的资源占用更低。
- 如果 Reolink 实体短时间变为不可用，摄像头可能因请求过多而过载，导致短暂连接中断。要解决此问题，首先检查集成是否使用推送方法（`TCP push`、`Webhook push` 或 `ONVIF push`），而不是 `ONVIF long polling`（资源占用高）或 `Fast polling`（资源占用非常高），请参阅[移动/AI 事件不工作或延迟](#motionai-events-not-working-or-delayed)部分。此外，尝试切换到 <abbr title="flash video">FLV</abbr> 流传输协议，它对摄像头的资源占用最低，请参阅[选项](#options)部分。

### 电池电量消耗过快

Reolink Home Assistant 集成理应仅每 6 小时唤醒电池摄像头几秒钟，或在电池摄像头自行唤醒时执行数据更新（每小时最多一次）。这不应显著影响电池续航。你可以使用**睡眠状态**实体检查运行是否正确。但是，有几个因素会显著影响电池续航：

- 确保在 {% my integrations title="**Settings** > **Devices & services**" %} > Reolink 集成卡片 > **x 个设备** > 选择电池摄像头 > 选择摄像头视频流（对所有已启用的视频流执行此操作）> 齿轮图标 {% icon "mdi:cog-outline" %} 下，为所有电池摄像头实体关闭**预加载摄像头视频流**选项。预加载摄像头视频流会保持一个活动视频流处于打开状态，使摄像头保持唤醒。这会消耗电池。
- 确保**手动录制**开关已关闭。此开关开启时，摄像头会保持唤醒并录制。过度使用此实体会消耗电池。
- 使用 Reolink 电池摄像头实体的**自动化**可能会唤醒摄像头。更改设置或请求快照会将电池摄像头唤醒 10-30 秒。当自动化非常频繁地触发时，可能会导致电池过度消耗。
- 某些可用于在仪表盘中查看摄像头的**自定义卡片**已知会使电池摄像头持续唤醒，从而消耗其电池。
- 查看包含 Reolink 电池摄像头图片实体卡片的**仪表盘**会唤醒该摄像头，以显示最新快照和/或视频流。因此，建议将图片实体卡片放在单独的仪表盘/标签页中，仅在确实想要查看电池摄像头视频流时访问。

### 启动缓慢

- 如果你使用 NVR 或 Home Hub，请检查是否有摄像头当前离线或无法访问。例如，这可能发生在电池完全耗尽的电池摄像头、网络线缆未插好或损坏的 PoE 摄像头、网络凭据过时或电源未插好的 Wi-Fi 摄像头，或 IP 地址已更改的摄像头上。为加快启动速度，请使摄像头重新在线，或在 Reolink 应用中将其从 NVR 或 Home Hub 移除（对于 NVR，可使用鼠标和屏幕）。
- 如果你的 Home Assistant 设备和 Reolink 设备被 VLAN 或其他网络限制隔开，请遵循前面**无法设置该集成**部分中的指导。相同的网络限制也可能导致启动缓慢问题。

### 视频流或录像无法播放

- 大多数 Reolink 摄像头使用 h265 编码进行高分辨率录像和清晰视频流，以节省存储空间和带宽。并非所有浏览器或应用都支持播放此 h265 编码。因此，高分辨率录像和/或清晰视频流可能无法在你访问 Home Assistant 的所有设备上正常工作。要查看 Reolink 摄像头使用的是 h264 还是 h265 编码，请[下载诊断文本文件](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)，并在文本文件中找到 `"encoding main": "h265"` 或 `"encoding main": "h264"`。低分辨率录像和 Fluent 视频流始终使用 h264 编码，因此不会受此问题影响。

### 移动/AI 事件不工作或延迟

二进制移动/AI 事件传感器使用以下方法之一接收事件：`TCP push`、`Webhook push`、`ONVIF push`、`ONVIF long polling` 或 `Fast polling`。
推送方法会使二进制移动/AI 事件传感器的状态变化比 ONVIF long polling 略快。
此外，推送方法对摄像头的负担比 ONVIF long polling 或 fast polling 更小，因此可减少连接问题。

- **TCP 推送**用于大多数非电池供电的设备，以及通过 Reolink Home Hub 或 NVR 连接的电池摄像头。TCP 推送没有任何特殊要求。
- **Webhook 推送**用于直接连接到 Home Assistant（不是通过 Home Hub 或 NVR）的电池摄像头。电池摄像头不会保持连接打开以节省电池续航，因此它们会将移动/AI 事件推送到 Home Assistant 的 webhook。webhook 地址基于在 {% my network title="network settings" %} 中配置的（本地）**Home Assistant URL**。支持 HTTP 和 HTTPS 地址。
- **ONVIF 推送**、**ONVIF 长轮询**和**快速轮询**用作不支持 TCP 推送的设备的回退方案。

电池摄像头仅支持 `Webhook push`；它们不支持用于移动/AI 事件的 ONVIF 或轮询。因此，只有当以下条件满足时，直接连接到 Home Assistant 的电池摄像头的移动/AI 事件才会被接收：

- 电池摄像头运行的固件版本支持 webhook。确保摄像头已更新到[最新固件](https://reolink.com/download-center/)。对于[直接连接测试型号](#tested-directly-connected-models)下列出的所有电池摄像头，都有支持 webhook 推送的固件版本可用。如果固件不支持 webhook，Home Assistant 日志中会显示警告 `does not support webhooks, no motion/AI push updates`。在这种情况下，通过 Reolink Home Hub 或 NVR 连接电池摄像头是接收移动/AI 事件的替代方案。
- 在 {% my network title="network settings" %} 中的 **Home Assistant URL** 下配置了可访问 Home Assistant 的（本地）地址。
- 电池摄像头能够通过该地址访问 Home Assistant。Reolink 设备与 Home Assistant 之间的网络限制（如 VLAN 或防火墙）必须允许此流量。

ONVIF 推送具有以下网络配置要求：

- Reolink 产品无法将 ONVIF 移动事件推送到 HTTPS 地址（SSL）。
因此，请确保在 {% my network title="network settings" %} 中的 **Home Assistant URL** 下配置了可访问 Home Assistant 的（本地）HTTP 地址。
例如，有效地址可以是 `http://192.168.1.10:8123`，其中 `192.168.1.10` 是 Home Assistant 设备的 IP。

- Reolink 设备必须能够通过该地址访问 Home Assistant。Reolink 设备与 Home Assistant 之间的网络限制（如 VLAN 或防火墙）必须允许此流量。

- 由于需要 HTTP 地址，ONVIF 推送与全局 SSL 证书不兼容。
因此，请确保未配置全局 SSL 证书：在 {% my network title="**Settings** > **System** > **Network**" %} > **HTTP 服务器**下，将 **SSL 证书路径**和 **SSL 密钥路径**留空。有关更多信息，请参阅 [HTTP 服务器设置](/home-assistant/integrations/http/#http-server-settings)。
仍然可以为外部连接强制使用 SSL 证书，例如使用 [NGINX 加载项](https://github.com/home-assistant/addons/tree/master/nginx_proxy)或 [NGINX Proxy Manager 加载项](https://github.com/hassio-addons/addon-nginx-proxy-manager)，而不是全局强制使用 SSL 证书。

要查看 Reolink 集成当前使用的是 `TCP push`、`Webhook push`、`ONVIF push`、`ONVIF long polling` 还是 `Fast polling`，请[下载诊断文本文件](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)，并在 txt 文件中找到 `"event connection": "TCP push"\"Webhook push"\"ONVIF push"\"ONVIF long polling"\"Fast polling"`。
