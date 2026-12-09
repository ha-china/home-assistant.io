---
description: 有关如何将 Matter 与 Home Assistant 集成的说明。
featured: true
ha_release: '2022.12'
ha_domain: matter
related:
  - docs: /connectivity/matter/
    title: 关于 Matter
  - docs: /connectivity/thread/
    title: 关于 Thread
  - docs: /integrations/homekit_controller/
    title: HomeKit
  - docs: /integrations/homekit_controller/#adding-a-homekit-device-through-thread
    title: 通过 Thread 添加 Apple HomeKit 设备
  - docs: /docs/configuration/troubleshooting/#debug-logs-and-diagnostics
    title: 调试日志和诊断
---

**Matter** {% term integration %}（集成）允许您控制本地 Wi-Fi 或 {% term Thread %} 网络上的 Matter 设备。

本页面介绍 **Matter** 集成。要了解更多关于 Matter 的信息，请参阅 [Matter](/home-assistant/connectivity/matter/)。

为了与 Matter 设备通信，Home Assistant 集成会以应用（app，以前称为加载项/add-on）的形式运行自己的“Matter 控制器”。这个 Matter Server 应用将控制器软件作为独立进程运行，并连接您的 Matter 网络（技术上称为 Fabric）和 Home Assistant。Home Assistant Matter 集成通过 WebSocket 连接连接到该服务器。

## 支持的安装类型

建议在 Home Assistant OS 上运行 Matter 应用（以前称为 Matter 加载项）。这是目前唯一受支持的选项。其他安装类型不受支持，风险自负。

如果您在容器中运行 Home Assistant，可以运行 [Matter 服务器](https://github.com/matter-js/matterjs-server) 的 Docker 镜像。您的主机设置所需的要求和说明在该 GitHub 页面上有描述。

## Matter 摄像头

Home Assistant 支持使用 Matter 1.5 或更高版本的摄像头。摄像头支持需要 Matter Server 应用 9.3.0 或更新版本。如果您在容器中运行 Matter 服务器，请使用 [Matter Server](https://github.com/matter-js/matterjs-server) 1.5.0 或更新版本。

添加 Matter 摄像头后，您可以观看其实时视频、拍摄快照，并在仪表盘和自动化中使用该摄像头，就像 Home Assistant 中的其他摄像头一样。实时视频通过 <abbr title="Web Real-Time Communication">WebRTC</abbr> 在您的浏览器和摄像头之间直接传输。当摄像头开启了隐私模式时，摄像头实体会显示为关闭状态。

如果您的摄像头支持双向音频，您还可以通过它进行通话。具体步骤请参阅[通过 Matter 摄像头通话](#talking-through-a-matter-camera)。

## 将 Matter 设备添加到 Home Assistant

每个 Matter 网络都称为一个 fabric。每个控制 Matter 设备的家庭自动化控制器都有自己的“fabric”。您可以将设备直接添加到 Home Assistant 实例的 fabric 中，也可以将它们从另一个 fabric（例如来自 Google 或 Apple）共享到 Home Assistant 的 fabric。下面我们将探讨所有这些选项。

下图概述了添加 Matter 设备所涉及的步骤，具体取决于您的设备是新的还是已在其他平台上使用，以及它使用的是 Wi-Fi 还是 Thread。

<object type="image/svg+xml" data="/images/integrations/matter/matter-add-device-overview.svg" width="800" style="max-width: 100%; height: auto;" aria-label="Workflow for adding a Matter device">
  <img src="/home-assistant/images/integrations/matter/matter-add-device-overview.png" alt="Workflow for adding a Matter device: prepare Home Assistant, then either share a device that is already in use, or check the logos on the device, prepare your phone, and add the device with the Android or iOS Companion app. Thread devices need a Thread border router.">
</object>

注意：下面的章节提到了第三方 Thread 边界路由器，例如 Nest Hub（第 2 代）或 HomePod Mini。这并不意味着您必须将设备添加到这些生态系统中。Home Assistant 仅使用它们来访问 Thread 无线电网络。Home Assistant Matter 控制器与您的 Matter 设备之间的通信是加密的。Thread 边界路由器只是传递数据，无法读取其内容。

### 前提条件

在尝试将 Matter 设备添加到 Home Assistant 之前，请确保已准备好所有这些组件。

#### 准备 Home Assistant

- 确保您已[安装](/home-assistant/installation/)最新版本的 Home Assistant。
- 在 Home Assistant 中，已安装 Matter 集成。
  - 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
  - 添加 **Matter** 集成。
  - 当提示**选择连接方式**时：
    - 如果您在常规设置中运行 Home Assistant OS：选择**提交**。
      - 这将安装适用于 Home Assistant 的官方 Matter Server 应用。
      - 请注意，适用于 Home Assistant 的官方 Matter Server 应用不支持 32 位平台。
    - 如果您已经在另一个 Home Assistant 应用或自定义容器中运行 Matter 服务器：
      - 取消勾选复选框，然后选择**提交**。
      - 在下一步中，提供您的 Matter 服务器的 URL。

#### 检查设备上的标志

- 在设备包装上，检查是否有 Matter 标志以及 Wi-Fi 或 {% term Thread %} 标志。
- 检查设备上是否有二维码或数字设置码。
  - 如果您重置了设备，则需要二维码*或*数字设置码才能再次{% term commission %}（调试入网）该设备！没有这些信息，将无法进行调试入网。
  - 如果二维码或数字设置码仅在随附的文档中，建议将二维码和/或数字设置码拍照作为备份，最好连同设备一起作为参考，并妥善保管。

#### 准备 Android 或 iPhone

- 准备好 Android 或 iPhone 并启用蓝牙。有关为什么需要蓝牙的信息，请参阅[调试入网期间使用的蓝牙](/home-assistant/connectivity/matter/#bluetooth-used-during-commissioning)章节：
  - **Android**：
    - 至少需要 Android 8.1 版本。建议使用 12 或更高版本。
    - 安装从 Play Store 下载的最新版本的 Home Assistant Companion 应用（完整版本）。
    - 将 Home Assistant Companion 应用的**位置**权限设置为**始终允许**。在调试入网期间，Google Matter 界面会占据前台，Companion 应用在后台运行。当位置权限设置为“仅在使用该应用时允许”时，Android 会限制后台应用访问 Wi-Fi SSID，这可能导致调试入网失败。
    - 如果您使用 {% term Thread %}：请确保您的家庭网络中存在 Thread 边界路由器设备（Nest Hub（第 2 代）或 Nest Wi-Fi Pro，或带有 Home Assistant OpenThread Border Router 应用的 Home Assistant）。
      - 如果您使用 OpenThread（用于 Connect ZBT-1、ZBT-2 或 SkyConnect）作为边界路由器，请确保您已按照 [Thread 文档](/home-assistant/integrations/thread#turning-home-assistant-into-a-thread-border-router)中的步骤操作。
  - **iPhone**
    - 需要 iOS 16 或更高版本
    - 安装最新版本的 Home Assistant Companion 应用。
    - 如果您使用 {% term Thread %}：请确保您的家庭网络中存在 Thread 边界路由器设备（HomePod Mini 或 V2、Apple TV 4K，或带有 Home Assistant OpenThread Border Router 应用的 Home Assistant）。
      - 如果您使用 OpenThread（用于 Connect ZBT-1、ZBT-2 或 SkyConnect）作为边界路由器，请确保您已按照 [Thread 文档](/home-assistant/integrations/thread#turning-home-assistant-into-a-thread-border-router)中的步骤操作。
- 确保手机靠近边界路由器和您的设备。
- 如果您要添加基于 Wi-Fi 的 Matter 设备：Matter 设备通常使用 2.4&nbsp;GHz 频率的 Wi-Fi。因此，请确保您的手机与您想要运行设备的网络处于同一个 2.4&nbsp;GHz 网络中。

### 使用 iOS Companion 应用添加新设备

本指南介绍如何添加新设备。这将使用您手机的蓝牙连接来添加设备。

1. 在手机上打开 Home Assistant 应用。
2. 前往 {% my config_matter title="**Settings** > **Connectivity** > **Matter**" %}。
3. 选择**添加设备**按钮。
4. 在对话框中，选择**不，它是新设备。**
5. 使用手机摄像头扫描 Matter 设备的二维码，或选择**更多选项...**手动输入调试入网码。
6. 选择**添加到 Home Assistant**。
   - 这将启动调试入网过程，可能需要几分钟。
7. 如果您要添加测试板或测试版设备，可能会收到关于**未认证配件**的提示。在此对话框中，选择**仍然添加**。
8. 如果有提示，请输入自定义的**配件名称**。
   - 您可以在此处输入任何您喜欢的名称。
   - 这是 iOS 的内部参考名称，不会在 Home Assistant 中显示。
   - 输入名称后，选择**继续**。
9. 过程完成后，选择**完成**。
   - 在 Home Assistant 中，会打开**设备已添加**对话框。您可以选择输入名称并为设备选择一个区域。
   - 选择**完成**，或者如果您没有做任何更改，选择**跳过并完成**。
   - 您现在将被重定向到 Home Assistant 中的设备页面。设备已可使用。

### 使用 Android Companion 应用添加新设备

本指南介绍如何添加新设备。这将使用您手机的蓝牙连接来添加设备。

1. 在手机上打开 Home Assistant 应用。
2. 通过插上电源或装入电池为设备供电。大多数设备此时会进入配对模式。
   - 对于某些设备，您需要启用配对模式（就像使用 Z-Wave 或 Zigbee 设备那样）。
   - 关于如何将设备设置为配对模式的说明，通常可以在设备文档中找到。
3. 对于某些设备，此时您的手机会显示一个弹窗，提示您**扫描二维码**。
   - 扫描二维码。
   - 当提示**选择一个应用**时，请确保选择 Home Assistant。
   - 过程完成后，选择**完成**，然后选择**添加设备**。
4. 如果您没有看到弹窗，请前往 {% my config_matter title="**Settings** > **Connectivity** > **Matter**" %}。
   - 选择**添加设备**按钮。
   - 在对话框中，选择**不，它是新设备。**
   - 使用手机摄像头扫描 Matter 设备的二维码，或选择**不使用二维码进行设置**手动输入调试入网码。
      - 这将启动调试入网过程，可能需要几分钟。
   - 如果您要添加测试板（例如运行示例应用的 ESP32）且调试入网失败，您可能需要在 Google Developer 控制台中执行一些操作，请查看您的测试设备的相关说明。
   - 过程完成后，选择**完成**。
5. 在 Home Assistant 中，会打开**设备已添加**对话框。您可以选择输入名称并为设备选择一个区域。
   - 选择**完成**，或者如果您没有做任何更改，选择**跳过并完成**。
   - 您现在将被重定向到 Home Assistant 中的设备页面。设备已可使用。

### 安装问题排查

如果您在 Android 手机上使用 Home Assistant Companion 应用添加 Matter 设备时遇到问题，请检查以下步骤。

#### 症状

尝试添加 Matter 设备时，我收到一条错误，提示 _Matter is currently unavailable_（Matter 当前不可用）。

#### 解决方法

这可能意味着 Home Assistant Companion 应用所需的 Matter 模块尚未全部下载。请尝试以下步骤：

1. 等待最多 24 小时，让 Google Play Services 下载必要的 Matter 模块。
2. 确保满足[前提条件](#prerequisites)中列出的要求。这包括满足最低系统要求：
   - **Android**：
     - 最低版本为 8.1。建议使用 12 或更高版本。
       - 使用较旧 Android 版本的用户报告了更多问题。
     - 使用常规的 Google 账户 Android 设置。不要使用其他 Android 版本。
     - 确保 Google Play Services 全部为最新版本。
   - **iPhone**：
     - 需要 iOS 16 或更高版本
3. Home Assistant Companion 应用：
   - 确保您安装的是从 Play Store 下载的（完整）版本。
   - 确保它是最新版本。
   - 如果您刚刚安装或更新了 Home Assistant Companion 应用：
     - 请等待。
     - 所需组件在后台安装可能需要一段时间。
     - 1 小时后重试，以确保安装完成。
4. 验证您的设备满足支持 Matter 的所有要求：
   - 在您的 Android 设备上，前往**设置** > **Google** > **设备和共享**。
     - 那里应该有一个**Matter 设备**条目。
5. 重新安装 Home Assistant Companion 应用。
6. 尝试（重新）安装 Google Home 应用。从技术上讲，这不是必需的，但它可能会触发 Matter 模块的另一次安装尝试。
7. 请参阅这份 [Google 故障排查指南](https://developers.home.google.com/matter/verify-services)。

## 将其他平台上的设备共享给 Home Assistant

如果您的 Matter 设备已添加到 Apple Home 或 Google Home，并且您希望同时从 Apple 或 Google Home 和 Home Assistant 控制它，请使用以下方法之一。

### 前提条件

- 已安装最新版本的 Home Assistant Companion 应用。
- 已将 Matter 设备分别集成到 Apple Home 或 Google Home
- 在 Home Assistant 中，已安装 Matter 集成。
  - 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
  - 添加 **Matter** 集成。
  - 当提示**选择连接方式**时：
    - 如果您在常规设置中运行 Home Assistant OS：选择**提交**。
      - 这将安装官方的 Matter 服务器应用。
    - 如果您在自定义容器中运行 Matter 服务器（不推荐）：
      - 取消勾选复选框，然后选择**提交**。
      - 在下一步中，提供您的 Matter 服务器的 URL。

### 从其他 Matter 控制器（如 Apple 或 Google Home）共享设备

要让 Home Assistant 控制已添加到其他 Matter 控制器（如 Google Home）的 Matter 设备，请按照以下步骤操作：

1. 在手机上打开 Home Assistant 应用。
2. 前往 {% my config_matter title="**Settings** > **Connectivity** > **Matter**" %}。
3. 选择**添加设备**按钮。
4. 在对话框中，选择**是，它已在使用中。**，然后选择它已连接到哪个控制器。例如，**Google Home**。
5. 按照对话框中给出的说明操作。
   - 故障排查：如果 Home Assistant 未能添加设备，请检查您是否已安装 Matter 集成以及最新版本的 Companion 应用。
6. 设备添加完成后，会打开**设备已添加**对话框。您可以选择输入名称并为设备选择一个区域。
   - 选择**完成**，或者如果您没有做任何更改，选择**跳过并完成**。
   - 您现在将被重定向到 Home Assistant 中的设备页面。
   - 您现在可以在 Home Assistant 以及 Google Home 中控制您的设备。

### 使用 Matter 网桥
对于某些生态系统，您可以通过 *Matter 桥接器* 将其部分非 Matter 设备添加到 Home Assistant 中。Matter 桥接器的例子有 SwitchBot&nbsp;Hub&nbsp;2、Aqara&nbsp;Hub&nbsp;M2、Ikea&nbsp;Dirigera 或 Philips Hue Bridge。使用桥接器可以让您继续通过其原生 App 控制这些设备，同时让它们在 Home Assistant 中可用。例如，Aqara Hub 使用基于云端的集成。通过 Matter 将其桥接到 Home Assistant（而不是使用其基于云端的集成），您可以使其使用本地通信。

Home Assistant 作为 Matter 控制器，仅支持对 Matter 设备的**控制**。Home Assistant 本身不是桥接器，也无法将 Home Assistant 中的现有设备转换为兼容 Matter 的设备。

#### 如何将 Matter 桥接器添加到 Home Assistant

如何将桥接器添加到 Home Assistant 取决于设备本身。请查阅该设备的文档以了解具体步骤。例如，对于 SwitchBot&nbsp;Hub&nbsp;2，您需要在应用中启用 Matter 配对模式。然后它会给您一个配对码，并指示您将实际设备设置为配对模式。之后，您就可以将该桥接器设备作为 Matter 设备添加到 Home Assistant 中。无法保证该生态系统中的所有设备都能在 Home Assistant 中使用。例如，SwitchBot Hub 2 V1.5 允许通过 Matter 使用窗帘、锁和百叶窗，但不支持灯。

#### 桥接设备的建议区域

如果您的桥接器将其设备分组到房间中（例如，在 Philips Hue 应用中），Home Assistant 会在每个桥接设备首次添加时使用该分组来为其建议一个区域。这仅在设备首次在 Home Assistant 中创建时发生，因此：

- 您已有的设备不会自动移动到某个区域。
- 之后在桥接器的应用中将设备移动到另一个房间，不会将其移动到 Home Assistant 中的其他区域。
- 桥接器稍后添加的设备只有在 Home Assistant 创建它时已经放置在桥接器的某个房间中，才会获得区域。

您之后始终可以更改或移除建议的区域；Home Assistant 绝不会覆盖您自己已分配的区域。

#### 何时不使用桥接器

在某些情况下，通过 Matter 将设备桥接到 Home Assistant 可能不会带来好处。例如，Philips Hue Bridge 目前支持 Matter，但 Matter 仅支持有限的功能集。Philips Hue 的 Home Assistant 原生集成具有丰富多样的功能，并且也是本地运行的。通过 Matter 桥接将您的 Philips Hue 设备添加到 Home Assistant 不会带来任何好处。相反，您还会失去一些功能。

<lite-youtube videoid="rEugjMk-4II" videoStartAt="4192" videotitle="Bridge a Matter device to Home Assistant"></lite-youtube>

## 跨平台共享设备

如果您已将 Matter 设备添加到 Home Assistant，并希望使其在其他平台（如 Google Home 或 Apple Home）上可用，请按照以下步骤操作。

1. 前往 {% my config_matter title="**Settings** > **Connectivity** > **Matter**" %} 并选择 **Devices**。
2. 从设备列表中，选择您想要共享的设备。
3. 选择 **Share device**，然后在对话框中再次选择 **Share device**。
   - 无需按下设备上的硬件按钮将其设置为调试模式。
4. 要将设备加入其他平台，请在其应用中扫描二维码或输入共享码。
   - 在 Home Assistant Companion 应用中，如果显示相应选项，您可以改为选择 **Add to Apple Home**（iOS）或 **Share with app**（Android，仅 `full` 版本）。这会直接添加该设备，并使用其 Home Assistant 名称。
5. 按照其应用中的说明操作。完成后，您可以在 Home Assistant 中看到该设备已被共享：
   - 在 **Share device** 按钮旁边，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Manage fabrics**。
   - 在列表中，应该会列出新平台。
   - 例如，如果您将其共享给了 Google Home，它会列出 **Google LLC**。
     ![image](/home-assistant/images/integrations/matter/matter_share-device-with-other-platform.png)

## 从 Matter 控制器中移除设备

如果您想从特定的 Matter 控制器中移除设备，请按照以下步骤操作。

1. 前往 {% my config_matter title="**Settings** > **Connectivity** > **Matter**" %} 并选择 **Devices**。
2. 从设备列表中，选择您想从控制器中移除的设备。
3. 在 **Device info** 部分，**Share device** 旁边，选择三个点 {% icon "mdi:dots-vertical" %} 菜单。然后选择 **Manage fabrics**。
4. 从列表中，移除目标控制器。
   - 如果您想移除 Apple Home，还需要移除 Apple Keychain 条目。
   ![image](/home-assistant/images/integrations/matter/matter-remove-from-network.png)
5. 如果您想从 Home Assistant 本身移除该设备，请选择三个点 {% icon "mdi:dots-vertical" %} 菜单并选择 **Delete**。

## 关于 Matter 设备信息

设备信息部分提供了设备的一些诊断信息。

1. 要查看设备详情，请前往 {% my config_matter title="**Settings** > **Connectivity** > **Matter**" %} 并选择 **Devices**。
2. 从设备列表中，选择您想查看的设备。

<p class='img'>
<img src='/home-assistant/images/integrations/matter/matter_device-info.png' alt='Matter device information'>
</p>

本节对其中一些类别提供了更多信息：

**网络类型**：显示设备所属的网络类型。例如 Thread 或 Wi-Fi。

**设备类型**：共有 4 种设备类型：

- **终端设备（End device）**：无线电始终保持开启的终端设备。通常这些设备不由电池供电。
- **休眠终端设备（Sleepy end device）**：非路由终端设备。通常处于休眠状态，偶尔唤醒以检查消息。通常由电池供电。
- **路由终端设备（Routing end device）**：无线电始终保持开启，并且可以为其他路由和非路由终端设备转发流量的终端设备。
- **桥接器（Bridge）**

**网络名称**：设备在调试时加入的网络名称。

**IP 地址**：通常会显示多个 IPv6 地址：链路本地地址、唯一本地地址和全局单播地址。在某些情况下，设备还支持 IPv4。在这种情况下，这里还会列出一个 IPv4 地址。

## Devices with several outlets

Some Matter devices, such as power strips and dual plugs, have several outlets.
Home Assistant shows each outlet as a separate [child device](/home-assistant/docs/configuration/customizing-entities/#parent-and-child-devices) when one set of labels reported by the device gives every outlet a different name, such as Top and Bottom.
When the device cannot supply distinct names for all outlets from a single set of labels, Home Assistant groups the outlets on the main device.
This feature applies to plug-in outlets on devices connected directly to Home Assistant through Matter.

When Home Assistant can link a power or energy sensor to a single outlet, the sensor appears on that outlet's child device.
Sensors that measure the whole device or several outlets together stay on the main device.

You can rename each child device and assign it to its own {% term area %}.
By default, the full entity name starts with the parent device's name.
If you assign the child device directly to an area, Home Assistant leaves out the parent device's name.

## Talking through a Matter camera

前提条件：

- 一个支持双向音频的 [Matter 摄像头](#matter-cameras)。
- Home Assistant 通过 HTTPS 打开。浏览器仅允许通过安全连接访问麦克风。

要通过摄像头通话：

1. 前往 {% my labs title="**Settings** > **System** > **Labs**" %} 并开启 **Two-way audio** 预览功能。
2. 打开摄像头的实时画面并选择 **Start talking**。
3. 如果您的浏览器请求麦克风访问权限，请允许。
4. 要停止，请选择 **Stop talking**。

## 查看 Matter 网络拓扑图

网络拓扑图是所有 Matter 设备及其如何连接到 Home Assistant 的交互式可视化。它可以帮助您找到连接较弱的设备或离线的设备。

### 前提条件

- Home Assistant 中的管理员权限。
- Matter Server 应用 9.2.0 或更新版本。如果您自己运行 Matter 服务器，则需要 1.4.0 或更新版本。

### 查看 Matter 网络拓扑图

1. 前往 {% my config_matter title="**Settings** > **Connectivity** > **Matter**" %}。
2. 在 **My network** 下，选择 **Show map**。
   - 拓扑图将 Home Assistant 显示在中间，您的 Matter 设备围绕其周围。有关形状和线条的含义，请参阅[关于 Matter 网络拓扑图](#about-the-matter-network-map)。
   - 当您的网络发生变化时，拓扑图会自动更新。
   - 如果拓扑图显示 **No network topology data is available yet.**，则表示 Home Assistant 尚未从您的设备接收到网络详情。
   - 如果拓扑图显示 **The connected Matter server does not support network topology.**，请将 Matter Server 应用更新到 9.2.0 或更新版本。如果您自己运行 Matter 服务器，请将其更新到 1.4.0 或更新版本。
3. 要查看设备或连接的详情，请将鼠标悬停在其上或选择它。
   - 对于设备，您可以看到其角色、网络、是否在线、所在区域以及最后可见时间等详情。
   - 对于连接，您可以看到网络类型和信号强度（在每个方向可用时分别显示）。对于仅从 Thread 设备的路由表中获知的连接，您会看到其整体信号强度和 **Learned from routing table**。
4. 要打开已添加到 Home Assistant 的 Matter 设备的页面，请在拓扑图上选择它。边界路由器、Wi-Fi 接入点和未知设备没有设备页面。
5. 要查找设备，请在搜索框中输入其名称、制造商、型号或节点 ID。
6. 如果拓扑图看起来过时了，请选择 **Refresh topology** {% icon "mdi:refresh" %}。
   - 然后 Home Assistant 会从每个在线的 Matter 设备读取网络详情。这可能需要几秒钟。
   - 仅在需要时使用，因为它会向您的每台设备发送请求。

### 关于 Matter 网络拓扑图

Home Assistant 如何连接到您的 Matter 设备取决于它们使用的网络：

- **Thread 设备**通过 Thread 边界路由器连接。Thread 设备组成一个网状网络，其中路由器为其他设备转发消息。
- **Wi-Fi 设备**通过 Wi-Fi 接入点连接。
- **以太网设备**通过您的有线网络连接。拓扑图显示这些设备时没有连接线。

拓扑图上的图例显示了每种形状的含义。以下颜色是默认主题的颜色：

- <iconify-icon inline icon="mdi:square-rounded" style="color: #009ac7" title="Blue square"></iconify-icon>（蓝色方块）**Home Assistant**：拓扑图的中心。
- <iconify-icon inline icon="mdi:square-rounded" style="color: #926bc7" title="Purple square"></iconify-icon>（紫色方块）**边界路由器（Border router）**：将您的 Thread 网络连接到家庭网络的 Thread 边界路由器。
- <iconify-icon inline icon="mdi:square-rounded" style="color: #ff9800" title="Orange square"></iconify-icon>（橙色方块）**Wi-Fi 接入点**：您的 Wi-Fi 设备连接的接入点。
- <iconify-icon inline icon="mdi:circle" style="color: #00bcd4" title="Cyan circle"></iconify-icon>（青色圆形）**路由器（Router）**：可以为其他设备转发消息的 Thread 设备。领导 Thread 网络的路由器有一个额外的轮廓。
- <iconify-icon inline icon="mdi:circle" style="color: #009688" title="Teal circle"></iconify-icon>（蓝绿色圆形）**终端设备（End device）**：不为其他设备转发消息的设备。
- <iconify-icon inline icon="mdi:circle" style="color: #db4437" title="Red circle"></iconify-icon>（红色圆形）**离线**：当前无法访问的设备。
- <iconify-icon inline icon="mdi:circle" style="color: #bdbdbd" title="Gray circle"></iconify-icon>（灰色圆形）**未知设备**：您的 Matter 设备将其视为邻居、但未添加到 Home Assistant 的 Thread 设备。例如，同一 Thread 网络上其他平台的设备。某些边界路由器可能同时显示为边界路由器和未知设备。

设备之间的线条显示了它们如何连接，以及它们相互之间的可达程度：

- <iconify-icon inline icon="mdi:minus" style="color: #926bc7" title="Purple line"></iconify-icon>（紫色线条）：Thread 连接。
- <iconify-icon inline icon="mdi:minus" style="color: #ff9800" title="Orange line"></iconify-icon>（橙色线条）：Wi-Fi 连接。
- <iconify-icon inline icon="mdi:minus-thick" style="color: #9b9b9b" title="Thick line"></iconify-icon>（粗线条）：较粗的线条表示较强的信号。连接的详情将信号显示为 **Strong**、**Medium**、**Weak**，或在无测量数据显示为 **Unknown**，并在可用时显示 <abbr title="Link Quality Indicator">LQI</abbr> 或 <abbr title="Received Signal Strength Indicator">RSSI</abbr> 值。
- <iconify-icon inline icon="tabler:line-dashed" style="color: #9b9b9b" title="Dashed line"></iconify-icon>（虚线）：信号仅在一个方向上被观测到、两个方向之间存在差异，或者其中一台设备离线或未知。
- <iconify-icon inline icon="tabler:line-dotted" style="color: #9b9b9b" title="Dotted line"></iconify-icon>（点线）：该连接仅从 Thread 设备的路由表中获知。其详情显示 **Learned from routing table**。

没有任何近期信号的连接不会被绘制。没有已知路由可到达 Home Assistant 的设备将显示为没有连接线。

## Matter OTA 设备更新

Matter 协议支持 OTA（Over-the-Air，空中下载）软件更新。但 OTA 软件更新是 Matter 设备的可选功能，因此并非所有 Matter 设备都实现了该功能。Home Assistant 会为每个支持 Matter 更新的 Matter 设备创建一个更新实体。

CSA 运营着一个分布式合规账本（Distributed Compliance Ledger，DCL），为固件更新提供元数据。默认情况下，Matter 更新实体每 12 小时检查一次 DCL 以获取更新。如果您想强制进行更新检查，请使用 `homeassistant.update_entity` [动作](/home-assistant/integrations/homeassistant/)，并以更新实体作为目标。例如，Eve、Heiman、IKEA、insta 和 Nanoleaf 正在使用 DCL 提供更新。预计未来会有越来越多的固件更新通过 DCL 提供。

<p class='img'>
<img src='/home-assistant/images/integrations/matter/matter_ota_message.png' alt='Matter device OTA update message'>
Matter 设备 OTA 更新的通知
</p>

{% note %}
Home Assistant 的 Matter 更新目前不适用于位于带有（任何）Apple 边界路由器的 Thread 网络上的 Thread 设备。相反，您通常会看到 "Target node did not process the update file" 错误。Apple 边界路由器不会转发在 Home Assistant 端发现更新提供方所需的 mDNS 数据包。作为替代，Apple Home 生态系统可能会从其端提供更新（例如，对于 Eve 设备）。
{% endnote %}

{% include integrations/actions.md %}

## 基于按钮按下进行自动化

您有一个接受按钮按下作为输入的设备（例如 Tuo Smart Button、Inovelli 的 VTM31SN 调光器，或 Innovation Matters 的 Matter Pushbutton Module），现在希望基于该按钮按下触发自动化。要了解如何创建由按钮按下触发的自动化，请参阅此[教程](/home-assistant/integrations/event/#automating-on-a-button-press)。

## 使用 ESP32 开发板体验 Matter
您还没有任何兼容 Matter 的硬件，但想尝试一下，或者想创建自己的 DIY Matter 设备？我们[为您准备了一个页面](https://nabucasa.github.io/matter-example-apps/)，您可以在其中轻松地将 Matter 固件刷写到受支持的 ESP32 开发板上。我们推荐使用运行 Lighting 应用的 M5 Stamp C3 设备。

Android 用户注意：您需要按照页面底部的说明将测试设备添加到 Google 开发者控制台，否则{% term commissioning %}将会失败。iOS 用户不会遇到此问题，但在{% term commissioning %}过程中会收到提示，询问您是否信任该开发设备。

1. 确保您使用的是 Google Chrome 或 Microsoft Edge 浏览器。
2. 打开 https://nabucasa.github.io/matter-example-apps/
3. 使用 USB 数据线连接 ESP32 设备。
4. 选择您想要设置的示例旁边的单选按钮，如果是 M5 Stamp，请点击 **Lighting app for M5STAMP C3**。
5. 选择 **Connect**。
6. 在弹出的对话框中，选择正确的串行设备。这通常是类似 "cu-usbserial" 之类的名称。
7. 点击 **Install Matter Lighting app example**，让它将固件安装到设备上。这需要几分钟时间。
8. 设备刷入 Matter 固件后，再次连接设备，但这次选择 **Logs & console**。
9. 您将看到一个控制台界面，其中显示事件的实时日志。这是一个交互式 shell，您可以在其中输入命令。要查看所有命令的列表，请输入 **matter help** 并按回车键。
10. 要添加设备，我们需要二维码。在控制台中输入 `matter onboardingcodes ble`，然后将 URL 复制/粘贴到您的浏览器中。
11. 使用二维码，按照上述说明之一在手机上添加设备，例如使用 Home Assistant Companion 应用。

## 故障排除

### 下载诊断信息

当您报告 Matter 设备的问题时，通常会被要求提供诊断文件。Matter 集成在集成级别和设备级别都支持诊断。

要下载集成级别的诊断信息：

1. 转到{% my integrations title="**Settings** > **Devices & services**" %}。
2. 在 **Matter** 集成卡片上，选择三个点{% icon "mdi:dots-vertical" %}菜单，然后选择 **Download diagnostics**。

要下载设备级别的诊断信息：

1. 转到{% my integrations title="**Settings** > **Devices & services**" %}并选择 **Matter** 集成。
2. 选择您想要获取诊断信息的设备。
3. 选择三个点{% icon "mdi:dots-vertical" %}菜单，然后选择 **Download diagnostics**。

诊断文件包含设备属性、集群数据和网络信息，其中敏感数据已被隐去。有关更一般的信息，请参阅[下载诊断信息](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)。

### 一般建议

- 在 Home Assistant 中使用基于 Thread 的 Matter 设备需要 Home Assistant OS 版本 10 及以上。带有 Home Assistant Matter Server 应用的 Home Assistant OS 是在 Home Assistant 中使用 Matter 的受支持方式。将 Matter Server 作为独立的 Docker 容器运行不受支持，但我们提供了[文档](https://github.com/matter-js/matterjs-server/blob/main/docs/docker.md)，其中包括对主机和网络要求的说明。

- 要使用{% term Thread %}设备，您需要一个{% term Thread %}网络，并且在{% term Thread %}设备附近至少有一个 Thread 边界路由器。例如，Apple 用户需要 Apple TV 4K 或 HomePod Mini，而 Google 用户需要 Nest Hub（第 2 代）。使用 Home Assistant 中的 Thread 集成来诊断您的{% term Thread %}网络。

- 从简单开始，逐步深入，保持网络简单，例如添加一个 ESP32 测试设备。一旦成功，再进行下一步或添加更多设备。

- 请意识到您是早期采用者，无论是硬件方面还是软件（控制器）方面，因此您可能会遇到兼容性问题或仍然缺失的功能。报告您发现的任何问题，并在找到解决方法或测试了设备时帮助他人。

- 确保 IPv6（多播）流量可以在您的网络与 Home Assistant 主机之间自由传输。不要求拥有启用 IPv6 的互联网连接或 DHCPv6 服务器。但是，必须在 Home Assistant 上启用 IPv6 支持。转到 **{% my network title="Settings > System > Network" %}**，并确保 **IPv6** 根据您的网络设置设置为 **Automatic** 或 **static**。如果不确定，请使用 **Automatic**。

- 有关网络配置的更多详细信息，请参阅 [Matter server Docker 文档](https://github.com/matter-js/matterjs-server/blob/main/docs/docker.md)。

### 我收到消息 _You need to use the Home Assistant Companion app_

#### 症状

当您添加新设备时，您选择 **Add device**，然后选择 **No. It’s new.**。设置没有开始，而是对话框显示 **You need to use the Home Assistant Companion app on your mobile phone to add Matter devices.**

#### 原因：Home Assistant 在浏览器中打开

添加新的 Matter 设备只能在 Home Assistant Companion 应用中进行。在浏览器中不可用。

#### 解决方法

在您的手机或平板电脑上打开 Home Assistant Companion 应用，并从那里添加设备。

#### 原因：应用无法在您的手机或平板电脑上添加 Matter 设备

您在 Companion 应用中看到此消息，但您的手机、平板电脑或应用版本不满足添加 Matter 设备的要求。

#### 解决方法

确保满足[前提条件](#prerequisites)中列出的要求。这包括满足最低系统要求：

- **Android**：
  - 最低版本为 8.1。推荐版本 12 或更高。
    - 使用较旧 Android 版本的用户报告了更多问题。
  - 不支持 Android Automotive。
  - 从 Google Play 商店安装应用。没有 Google Play 服务的应用版本（例如来自 F-Droid 的版本）无法添加 Matter 设备。
  - 确保 Google Play Services 全部为最新版本。
- **iPhone 或 iPad**：
  - 最低版本为 iOS 或 iPadOS 16.4。
  - Mac 应用无法添加 Matter 设备。请改用 iPhone 或 iPad。

### 使用 Android 尝试调试（commission）时，我收到错误 "Matter is unavailable"

请参阅[安装故障排除](#troubleshooting-the-installation)下的步骤。

### Android：卡在 "Checking network connectivity"

#### 症状

您正在尝试使用 Android 手机{% term commissioning commission %} Matter 设备。在此过程中，您看到 "Checking network connectivity" 消息，并且始终无法通过该步骤。

#### 解决方法

1. 确保满足[前提条件](#prerequisites)中列出的要求。
2. 这包括满足 **Android** 的最低系统要求：

   - 最低版本为 8.1。推荐版本 12 或更高。
     - 使用较旧 Android 版本的用户报告了更多问题。
     - 使用常规的 Google 账户 Android 设置。不要使用其他 Android 版本。
     - 确保 Google Play Services 全部为最新版本。
3. 如果您要添加基于{% term Thread %}的 Matter 设备，请确保手机靠近边界路由器和您的设备。
4. 如果您要添加基于 Wi-Fi 的 Matter 设备：
   - Matter 设备通常使用 2.4&nbsp;GHz 频率进行 Wi-Fi 通信。
   - 确保您的手机与您想要运行设备的网络处于同一个 2.4&nbsp;GHz 网络。

### 错误 "this device requires a border router"

#### 症状

在尝试使用 Home Assistant Companion 应用添加 Matter 设备时，您收到错误 "this device requires a border router"。

#### 原因

要添加基于{% term Thread %}无线电协议的 Matter 设备，您需要在设备附近有一个{% term "Thread border router" %}，并且您的手机需要知道您（新创建的）Thread 网络的凭据。

#### 解决方法

设置一个{% term "Thread border router" %}，并将凭据从 Home Assistant 同步到您的 Android 设备：

1. 按照[将 Home Assistant 变成 Thread 边界路由器](/home-assistant/integrations/thread#turning-home-assistant-into-a-thread-border-router)中的步骤操作。
2. 确保按照步骤 3 中所述同步 Thread 凭据。

### 错误 "Target node did not process the update file"

#### 症状

您正在尝试通过 Home Assistant 更新 Matter over Thread 设备，并看到错误 "Target node did not process the update file"。

#### 原因

使用 Apple 的{% term "Thread border router" %}时，不支持从 Home Assistant 对 Matter 设备进行空中（OTA）更新。

#### 解决方法

- 如果您只有 Apple 的{% term "Thread border router" %}，则无法从 Home Assistant 更新设备。
  - 如果您希望能够在这些设备上使用 OTA 更新，您可以添加另一个边界路由器，例如通过[将 Home Assistant 变成 Thread 边界路由器](/home-assistant/integrations/thread#turning-home-assistant-into-a-thread-border-router)。

- 如果您混合使用 Apple 和其他{% term "Thread border routers" %}（例如 Home Assistant 的 [OpenThread 边界路由器](/home-assistant/connectivity/thread/#openthread-border-routers)），请按照以下步骤操作：
  1. 关闭所有 Apple 的{% term "Thread border routers" %}的电源。
  2. 等待至少 30 分钟。
  3. 再次尝试从 Home Assistant 更新设备。

### 无法调试（commission）设备，不断报错或随机停止工作

#### 症状

初始{% term commissioning %}不断失败，您在发现设备时遇到问题，或者设备随机变为不可用。

#### 原因

- Matter 协议依赖于（本地）IPv6 和 <abbr title="multicast Domain Name System">mDNS</abbr>（多播流量）在您的网络中自由传输。
- Matter 是为常规家庭网络设置设计的，可能无法很好地与企业网络解决方案集成，例如 <abbr title="virtual local area networks">VLANs</abbr>、多播过滤和（发生故障的）<abbr title="Internet Group Management Protocol i">IGMP</abbr> snooping。

#### 解决方法

1. 确保使用 Wi-Fi 的 Matter 设备（包括{% term "Thread border router" %}）与 Home Assistant 位于同一个 <abbr title="local area networks">VLANs</abbr>/<abbr title="virtual local area networks">VLAN</abbr> 中。
2. 确保仅使用{% term Thread %}的 Matter 设备已加入至少有一个{% term "Thread border router" %}连接到 Home Assistant 局域网的 Thread 网络。
3. 检查您的网络拓扑。
   - 例如，路由器或 Wi-Fi 接入点上用于“优化”多播流量的设置可能会损害来自 Matter 设备的（发现）流量。当您在添加或控制 Matter 设备时遇到问题时，请记住这一点。
   - 为避免问题，请尽量保持您的网络拓扑尽可能简单和扁平。
