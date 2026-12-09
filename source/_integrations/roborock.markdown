---
description: 如何将 Roborock 扫地机器人集成到 Home Assistant 的说明
ha_release: 2023.5
ha_domain: roborock
---

**Roborock** {% term integration %} 允许您将 [Roborock](https://us.roborock.com/pages/robot-vacuum-cleaner) 扫地机器人连接到 Home Assistant。Roborock 扫地机器人是智能家用清洁机器人，根据具体设备的不同，可能具备拖地功能、激光导航，以及更改清洁性能或家中位置等选项。此集成使您可以直接从 Home Assistant 控制和监控您的 Roborock 扫地机器人。

该集成还支持自动化以及与其他智能家居设备的集成。例如，您可以在扫地机器人被困时发送通知，或在媒体播放器开始播放音乐时暂停扫地机器人。

## 支持的设备

此集成与已配对到官方 Roborock 应用的设备通信。虽然它最初是为扫地机器人开发的，但它也支持 Roborock 生态系统中的其他智能家居设备。

### 扫地机器人（本地轮询，云端回退）

大多数扫地机器人使用混合通信模式。Home Assistant 使用本地通信进行命令和轮询，但在设置和回退控制方面依赖云端。

- **S、QV、Qrevo 和 Saros 系列：** 完全支持。
- **Q 系列：** 兼容性不一。虽然许多 Q 系列型号受支持，但较新的型号可能使用不同的协议，可能无法正常连接。如果您的型号不受支持，它可能通过原生 [Matter](/home-assistant/integrations/matter/) 集成提供部分本地控制。

### 非扫地机器人设备（依赖云端）

与 Roborock 应用配对的非扫地机器人产品严格通过出站 MQTT 连接进行通信。这些设备**不**支持与 Home Assistant 的本地通信，完全依赖云端：

- **Roborock 洗地机（Dyad 系列）：** 目前仅公开少量遥测和清洁传感器。
- **Roborock Zeo One（智能洗衣机/烘干机）：** 公开洗涤周期状态、剩余时间以及特定的设备实体。

## 前提条件

1. 下载适用于 iOS 或 Android 的 Roborock 应用。
2. 创建账户并登录。
3. 将您的 Roborock 设备添加到 Roborock 应用（例如，通过扫描二维码）。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email address:
    description: "用于登录 Roborock 应用的电子邮件地址。添加 Roborock 集成时，验证码将发送到此电子邮件地址。"
Roborock server Region:
    description: "您的 Roborock 账户创建时所在的区域。除非遇到问题，否则请保持设置为 **Auto**。请参阅下方的故障排除步骤。"
Verification code:
    description: "添加 Roborock 集成时发送到您电子邮件地址的验证码。"
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

可以配置此集成，以指定在地图上绘制哪些 Roborock 应用功能。

{% configuration_basic %}
Charger:
  description: 在地图上显示充电座。
Cleaned area:
  description: 在地图上显示已清洁的区域。
Go-to path:
  description: 在地图上显示前往路径。
Ignored obstacles:
  description: 在地图上显示已忽略的障碍物。
Ignored obstacles with photo:
  description: 在地图上显示带照片的已忽略障碍物。
Mop path:
  description: 在地图上显示拖地路径。
No carpet zones:
  description: 在地图上显示禁用地毯区域。
No-go zones:
  description: 在地图上显示禁区
No mopping zones:
  description: 在地图上显示禁拖区域。
Obstacles:
  description: 在地图上显示障碍物。
Obstacles with photo:
  description: 在地图上显示带照片的障碍物。
Path:
  description: 在地图上显示路径。
Predicted path:
  description: 在地图上显示预测路径。
Vacuum position:
  description: 在地图上显示扫地机器人位置。
Virtual walls:
  description: 在地图上显示虚拟墙。
Zones:
  description: 在地图上显示区域。
Show background:
  description: 在地图后面显示蓝色背景，而不是透明背景。
Show walls:
  description: 在地图上显示墙壁。
Show rooms:
  description: 在地图上显示房间。
{% endconfiguration_basic %}

## 数据更新

此集成同时使用本地和云端 {% term polling %}，并通过 MQTT 接收云端推送事件。在可能的情况下优先使用本地通信。地图数据和例程始终通过云端获取，Dyad 和 Zeo 设备仅支持云端。

此集成将使用云端 API 自动发现您的 Roborock 设备，并在支持的情况下获取与它们进行本地通信所需的信息。请确保您的 Home Assistant 实例能够与设备的本地 IP 通信。我们建议为您的 Roborock 扫地机器人设置静态 IP，以帮助避免将来出现问题。该设备通过端口 58867 通信。根据您的防火墙设置，您可能需要允许 Home Assistant 在该端口上与您的扫地机器人通信。


## 支持的功能

Roborock 设备具有多种功能，其中一些功能在某些设备上受支持，而在其他设备上则不受支持。只有您的设备支持的实体才会添加到您的集成中。

### 扫地机器人设备

#### Vacuum

Vacuum（吸尘器）实体能够控制扫地机器人可以执行的大多数操作，例如开始清洁、返回充电座或设置风速。

#### Image

- **Map**
  - **Description**：显示您的 Roborock 扫地机器人清洁区域的实时地图。

#### Select

- **Mop mode**
  - **Description**：描述如何拖地。在某些固件上，它被称为“拖地路线”。

- **Mop intensity**
  - **Description**：您希望扫地机器人拖地的力度。

- **Selected map**
  - **Description**：选择加载到扫地机器人上的地图。

- **Cleaning cycles**
  - **Description**：设置扫地机器人清洁每个区域的次数（1 次或 2 次）。
  - **Availability**：适用于 Q7 系列扫地机器人。

- **Empty mode**
  - **Description**：您可以设置“集尘模式”设置，包括 Max、Light、Balanced 和 Smart。
  - **Availability**：适用于配备自动集尘充电座的扫地机器人。

#### Binary sensor

- **Charging**
  - **Description**：指示扫地机器人当前是否正在充电。

- **Cleaning**
  - **Description**：指示扫地机器人当前是否正在清洁。当机器人正在主动移动时，或当机器人电量低但清洁仍在进行中并将在稍后恢复而返回充电座时，此状态为开启。

- **Mop attached**
  - **Description**：指示当前是否安装了拖布。

- **Mop drying status**
  - **Description**：仅在具有烘干功能的充电座上可用。指示拖布当前是否正在烘干。

- **Water box attached**
  - **Description**：指示当前是否安装了水箱。

- **Water shortage**
  - **Description**：指示水箱是否缺水 - 如果未检测到缺水，则为“Ok”。

- **Cleaning fluid**
  - **Description**：仅在具有清洁液功能的充电座上可用 - 指示充电座是否缺少清洁液，或清洁液容器未安装。

- **Clean water box**
  - **Description**：仅在内置清水箱的充电座上可用。指示充电座是否已无清水，或清水箱未安装。

- **Dirty water box**
  - **Description**：仅在内置污水箱的充电座上可用。指示污水箱是否已满，或污水箱未安装。


#### Sensor

- **Cleaning area**
  - **Description**：扫地机器人在当前运行中已清洁的面积。如果扫地机器人当前未在清洁，则为上次运行中清洁的面积。

- **Cleaning time**
  - **Description**：扫地机器人已清洁的时长。如果扫地机器人当前未在清洁，则为上次运行中清洁的时长。

- **Cleaning progress**
  - **Description**：仅在部分较新的设备上可用 - 当前清洁已完成的百分比。

- **Dock error**
  - **Description**：仅在非基础充电座上可用 - 扫地机器人或充电座的当前错误，如果没有错误则为“Ok”。

- **Main brush time left**
  - **Description**：距离 Roborock 建议您更换主刷还剩多少时间。

- **Mop drying remaining time**
  - **Description**：仅在非基础充电座上可用 - 距离拖布烘干完成并可以继续清洁还剩多少时间。

- **Side brush time left**
  - **Description**：距离 Roborock 建议您更换边刷还剩多少时间。

- **Filter time left**
  - **Description**：距离 Roborock 建议您更换扫地机器人的空气滤网还剩多少时间。

- **Maintenance brush time left**
  - **Description**：距离 Roborock 建议您更换充电座的维护刷还剩多少时间。

- **Strainer time left**
  - **Description**：距离 Roborock 建议您更换充电座的滤网还剩多少时间。根据您的设备，这可能指水过滤器或清洁托盘。

- **Status**
  - **Description**：扫地机器人的当前状态。这通常描述当前正在执行的操作。例如，“spot_cleaning”或“docking”。

- **Last clean begin**
  - **Description**：您的扫地机器人上次开始清洁的时间。

- **Last clean end**
  - **Description**：您的扫地机器人上次完成清洁的时间。

- **Total cleaning time**
  - **Description**：您的扫地机器人的累计清洁时长。

- **Total cleaning area**
  - **Description**：您的扫地机器人的累计清洁面积。

- **Total cleaning count**
  - **Description**：您的扫地机器人的累计清洁次数。

- **Vacuum error**
  - **Description**：您的扫地机器人的当前错误（如果存在）。

#### Time

- **Do not disturb begin**
  - **Description**：启用_勿扰模式_后，扫地机器人在此时间点之后不会运行或发出语音。

- **Do not disturb end**
  - **Description**：启用_勿扰模式_后，扫地机器人在此时间点之前不会运行或发出语音。

#### Switch

- **Child lock**
  - **Description**：这将禁用扫地机器人上的按钮。按下按钮时不会发生任何操作。

- **Status indicator light**
  - **Description**：这是扫地机器人顶部的 LED 灯。颜色会根据扫地机器人的状态而变化。

- **Do not disturb**
  - **Description**：这将在您在应用或时间实体中设置的时间段内启用_勿扰模式_。启用_勿扰模式_后，扫地机器人不会运行或发出语音。

- **Dust emptying**
  - **Description**：仅在支持自动集尘的充电座上可用。指示充电座当前是否正在清空扫地机器人的集尘盒，并允许您开始或停止集尘。

- **Mop washing**
  - **Description**：仅在具有洗拖布功能的充电座上可用。指示拖布当前是否正在清洗，并允许您开始或停止清洗。

- **Mop drying**
  - **Description**：仅在具有烘干拖布功能的充电座上可用。指示拖布当前是否正在烘干，并允许您开始或停止烘干。

#### Number

- **Volume**
  - **Description**：这允许您控制机器人的语音音量。例如，当它说“开始清洁”时。这允许您将音量设置为 0%，而应用将其限制为 20%。

#### Button

- **Resolve dock error**
  - **Availability**：在提供 **Dock error** 传感器的受支持充电座上默认启用。
  - **Description**：在解决充电座错误的原因（例如，为空的清水箱加水）后，按下此按钮以确认当前的充电座错误。然后 Home Assistant 会刷新充电座状态。如果没有报告充电座错误，按下该按钮会显示错误且不发送任何命令。中断的清洁任务是否会恢复取决于设备。该按钮仅用于确认充电座错误。

以下维护按钮允许您重置扫地机器人上的各种维护项目。按下维护按钮后无法撤销。因此，维护按钮[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，以确保不会被意外按下。

- **Reset sensor consumable**
  - **Description**：扫地机器人上的传感器预计在使用 30 小时后进行清洁。

- **Reset side brush consumable**
  - **Description**：边刷预计每 200 小时更换一次。

- **Reset main brush consumable**
  - **Description**：主刷/滚刷预计每 300 小时更换一次。

- **Reset air filter**
  - **Description**：空气滤网预计每 150 小时更换一次。

此外，一些扫地机器人允许在应用中设置例程。对于每个这样的例程，都会创建一个按钮实体，允许您触发它。

### Dyad 设备

Roborock 洗地机目前通过 MQTT 连接公开一些实体 - 目前依赖云端。

#### Sensor

- **Status**
  - **Description**：您的扫地机器人的当前状态。这通常描述当前正在执行的操作。例如，“drying”或“charging”。

- **Battery**
  - **Description**：您设备的当前电量。

- **Filter time left**
  - **Description**：距离 Roborock 建议清洁/更换您的滤网还有多长时间。

- **Brush time left**
  - **Description**：距离 Roborock 建议清洁/更换您的刷子还有多长时间。

- **Error**
  - **Description**：设备的当前错误（如果存在），否则为“None”。

- **Total cleaning time**
  - **Description**：您使用洗地机清洁的总时长。


### Zeo 实体

Roborock Zeo One 目前通过 MQTT 连接公开一些实体 - 目前依赖云端。

#### Sensor

- **State**
  - **Description**：您的洗衣机的当前状态。例如，“washing”或“rinsing”。

- **Countdown**
  - **Description**：距离机器启动的倒计时。

- **Washing left**
  - **Description**：距离您的洗衣机完成洗涤的剩余时间。

- **Error**
  - **Description**：Zeo 的当前错误（如果存在）。

{% include integrations/actions.md %}

## 移除集成
本集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}


## 常见问题

### 我可以在此集成的同时使用 Mi Home 应用吗？
不可以。此集成需要来自 Roborock 应用的信息才能完成设置，并使用 Roborock 的协议与您的设备通信。您必须已将扫地机器人同步到 Roborock 应用。

### 我可以屏蔽此设备的互联网访问吗？

不可以。当扫地机器人断开互联网连接时，它会阻止其本地 API，直到能够连接到 Roborock 服务器。不过，当通过 Matter 连接时，扫地机器人可以完全离线工作，但控制和传感器功能会受到限制。

### 支持哪些设备？
如果您能将设备添加到 Roborock 应用中，那么它就是受支持的。不过，一些较旧的扫地机器人（如 Roborock S5）必须通过 Mi Home 应用连接，并可通过 [Xiaomi Miio](/home-assistant/integrations/xiaomi_miio/) 集成在 Home Assistant 中设置。

### 你们将支持哪些功能？
我们正在努力为核心集成添加大量功能。我们已经逆向工程了超过 [100 个命令](https://python-roborock.readthedocs.io/en/latest/api_commands.html)。目前文档还非常简陋，我们正在寻找用户帮助我们使其更加完善。以下是我们计划添加到 Home Assistant Core 的一些功能。在添加这些功能的过程中，恳请您耐心等待。
- 基座控制
- 手动遥控扫地机器人
- 查看摄像头画面

### 如何清洁特定房间？

1. 前往您的 Roborock 设备的扫地机器人实体。
2. 选择齿轮图标按钮。
3. 选择**将扫地机器人房间映射到区域**。
4. 将 Roborock 房间映射到您的 Home Assistant 区域，并选择**保存**。
5. 返回扫地机器人实体，选择**按区域清扫**。
6. 选择您的区域，然后选择**清扫**。

{% note %}
Roborock 扫地机器人不支持按特定房间顺序进行清扫。
{% endnote %}

要多次清洁房间，请参阅[自动化：多次清洁房间](#automation-clean-rooms-more-than-once)。

## 已知限制

### 扫地机器人仅支持轮询

Roborock 集成每 30 秒轮询一次您的扫地机器人，扫地机器人本身不提供基于推送的更新。应用也大约每 2 秒轮询一次扫地机器人。这意味着无法实现基于推送的更新。如果您希望从扫地机器人获得基于推送的更新，可以通过 Matter 连接它，但仅支持少数实体。

### 扫地机器人需要访问云端

尽管此集成的 IoT 类别为本地轮询，但与其他基于云的集成一样，它需要访问云端才能工作。

### 区域清扫无法设置清扫次数

[使用扫地机器人清洁区域](/home-assistant/actions/vacuum.clean_area/)动作和**按区域清扫**无法让您选择扫地机器人清洁每个房间的次数。要多次清洁房间，请改为发送带有 `repeat` 选项的 `app_segment_clean` 命令。请参阅[自动化：多次清洁房间](#automation-clean-rooms-more-than-once)。

### 云端 API 的速率限制

Roborock 云端允许一定数量的请求，超过后它会决定封禁您的 IP 地址。为了应对这一点，此集成所基于的 Python 包中内置了速率限制。这是为了尽量防止您的实例对 Roborock 服务器造成过大压力，从而导致任何形式的 IP 封禁。

#### 原因

如果您的扫地机器人电量耗尽、进入休眠或关机，Home Assistant 可能会联系云端 API。如果您有一个脚本在集成不可用时自动重新加载它，那么您会频繁重新加载，这会导致触发速率限制。

Home Assistant 中诸如 [`get vacuum current position`](#action-get-vacuum-current-position) 之类的动作会使用云端 API，如果频繁使用可能会触发速率限制。

#### 症状

除非您选择忽略，否则 Home Assistant 会以**修复问题**的形式通知您，并在日志中提供有关速率限制的信息。在足够多的轮询之后，速率限制将生效并停止轮询云端，这将导致所有实体变为不可用。

有关如何修复[此问题](#the-integration-tells-me-it-cannot-reach-my-vacuum-and-is-using-the-cloud-api-and-that-this-is-not-supported-or-i-am-having-any-networking-issues)的信息

## 故障排除

### 我收到无效或没有用户协议的错误 - 但我的应用中什么也没显示

Roborock 服务器要求在使用 API 之前接受用户协议，这可能会在设置过程中阻止 Home Assistant。此外，即使您之前已经接受过，Roborock 也可能要求您重新输入用户协议。要让 Home Assistant 使用 Roborock API，您需要执行以下步骤：
1. 打开您的 Roborock 应用。
2. 打开**个人资料** > **关于我们** > **用户协议与隐私政策**。
3. 点击**撤销授权**。
4. 重新登录并接受该协议。
5. 重新加载 Roborock 集成！

### 集成告诉我无法连接到我的扫地机器人，正在使用云端 API，且这不受支持，或者我遇到了网络问题

有关[此问题](#rate-limiting-on-the-cloud-api)的原因和症状的信息

解决此问题所需的步骤取决于您的网络设置。以下是一些通用的故障排除步骤：

1. 确保您的扫地机器人可以通过端口 8883（MQTT）进行出站访问，以便与云端服务器通信。
2. 确保允许您的扫地机器人通过 TCP 58867 和 UDP 58866 直接与 Home Assistant 实例的内部 IP 地址通信。
3. 如果您使用全网范围的广告或 DNS 拦截器（如 Pi-hole、AdGuard Home 或 NextDNS），请确保将 Roborock 扫地机器人的 IP 地址完全排除在过滤之外。过于激进的广告拦截列表可能会无意中破坏本地握手协议，迫使 Home Assistant 通过云端连接到它。
4. Roborock 扫地机器人非常依赖稳定的本地握手。建议登录路由器的管理界面，为您的扫地机器人分配静态 IP / DHCP 保留，以防止在 DHCP 租约续订时连接中断。
5. 检查路由器的网页。如果设备正在失去连接，您需要专注于提高 Wi-Fi 网络的性能。
   如果您无法登录路由器的网页，可以在 Roborock 应用中，前往**设置** > **产品信息** > **Wi-Fi 名称**，您应该能看到其信号强度。

### 我的设备会随机短暂地变为不可用 - 我该如何解决这个问题？

扫地机器人会随机断开互联网连接约一分钟，然后自动重新连接。这会导致集成变为不可用，直到扫地机器人重新可访问。这不是集成的问题，而是集成在对设备的状态做出反应。

### 尽管我的账户中有设备，但集成告诉我没有找到任何设备。

某些设备尚不受支持，因为它们使用与其他设备不同的协议。请确保您使用的是最新版本的 Home Assistant。

### 当我尝试添加集成时 - 它说我的地区不正确

我们建议为您的地区使用"Auto"设置。如果因为您在多个地区拥有账户而无法使用，请尝试以下步骤：

1. 如果您曾在错误的 Roborock 服务器地区意外创建了 Roborock 账户，请使用 Roborock 应用将其删除。
2. 您账户的 Roborock 服务器地区可能并不总是与您实际所在的国家/地区相关联。在设置集成时，您可以选择要登录的 Roborock 服务器地区，有四个可用选项：US、EU、RU 或 CN，您可能需要尝试与预期不同的地区。大多数位于俄罗斯或中国以外的用户都在 US 和 EU Roborock 服务器地区。
3. 应用中显示的"Region"实际上是您的账户注册所在的国家/地区。它并不总是与集成所寻找的地区相匹配。

## Roborock 集成自动化

Roborock 集成允许直接控制您的扫地机器人，但只有连接到更广泛的 Home Assistant 生态系统时，它的真正潜力才能得到释放。

### 自动化：离家时清扫

与其将扫地机器人安排在您可能在家或正在开工作会议的固定时间运行，不如在您的警报系统布防为"离家"的那一刻自动触发全面清扫。

{% warning %}
在警报系统布防时运行扫地机器人可能会误触发运动传感器（PIR）并导致意外警报。仅当您的运动传感器对宠物免疫、位于扫地机器人的路径之外，或者您能够可靠地远程验证家庭安全（例如，通过安防摄像头）以在紧急服务出动之前确认是否真的发生入室盗窃时，才使用此自动化。
{% endwarning %}

- **触发器**：`alarm_control_panel.home_alarm` 被设置为 `"armed_away"`。
- **条件**：`vacuum.roborock_s8` 为 `"docked"`。
- **动作**：`vacuum.start` 启动扫地机器人，在所有人离家时清扫房屋。

{% details "YAML example for cleaning the house after the alarm is set to armed away" %}

```yaml
alias: "Vacuum: Clean when house is empty"
description: "Triggers a full clean when the house alarm is armed to away."
trigger:
  - trigger: state
    entity_id: alarm_control_panel.home_alarm
    to: "armed_away"
condition:
  - condition: state
    entity_id: vacuum.roborock_s8
    state: "docked"
action:
  - action: vacuum.start
    target:
      entity_id: vacuum.roborock_s8
mode: single
```

{% enddetails %}

### 自动化：烹饪后的厨房清洁

烹饪常常会在炉灶附近留下碎屑或溢出物。您可以自动化您的 Roborock，当您的智能炉灶或烤箱关闭时，让它直接前往厨房进行清理。

- **触发器**：`switch.smart_hob_power` 切换到 `"off"` 并持续一分钟。
- **条件**：`vacuum.roborock_s8` 为 `"docked"`。
- **动作**：`vacuum.clean_area` 并设置 `cleaning_area_id: kitchen`，在烹饪完成后启动扫地机器人清洁厨房。

{% details "YAML example for cleaning the kitchen after the hob is turned off for a minute" %}

```yaml
alias: "Vacuum: Clean kitchen after cooking"
description: "Sends the vacuum to the kitchen zone 1 minute after the stovetop turns off."
mode: single
trigger:
  - trigger: state
    entity_id: switch.smart_hob_power
    from: "on"
    to: "off"
    for:
      minutes: 1 minute
condition:
  - condition: state
    entity_id: vacuum.roborock_s8
    state: "docked"
action:
  - action: vacuum.clean_area
    target:
      entity_id: vacuum.roborock_s8
    data:
      cleaning_area_id: kitchen
```

{% enddetails %}

### 自动化：多次清洁房间

让扫地机器人每天 10:00 清洁某些房间三次。要查找房间的 ID 编号，请使用[获取地图](/home-assistant/actions/roborock.get_maps/)动作。

- **触发器**：时间
  - **时间**：`10:00:00`
- **动作**：向扫地机器人发送命令
  - **目标**：您的 Roborock 扫地机器人
  - **命令**：`app_segment_clean`
  - **参数**：包含一个条目的列表。以 YAML 模式输入，如示例所示。该条目有两个键：
    - `segments`：要清洁的房间的 ID 编号。
    - `repeat`：清扫次数，从 1 到 3。

{% details "YAML example for cleaning two rooms three times" %}

{% example %}
automation: |
  alias: "Vacuum: Clean rooms three times"
  triggers:
    - trigger: time
      at: "10:00:00"
  actions:
    - action: vacuum.send_command
      target:
        entity_id: vacuum.roborock_s8
      data:
        command: app_segment_clean
        params:
        # Replace these IDs with the room IDs from the Get maps action
          - segments:
              - 16
              - 17
            repeat: 3
{% endexample %}

{% enddetails %}
