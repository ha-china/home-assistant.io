---
description: 将 Coulisse B.V. 的 Motionblinds 集成到 Home Assistant 的说明。
ha_release: 2020.12
ha_domain: motion_blinds
---

**Motionblinds** {% term integration %} 集成允许您控制来自 [Coulisse B.V.](https://coulisse.com/) 的 [Motionblinds](https://motionblinds.com/)。

此外，据报道以下品牌也可以与此集成配合使用：

- [Acomax](https://www.acomax.de/)
- [AMP Motorization](https://www.ampmotorization.com/)
- [Avosdim](https://avosdim.com)
- [Bliss Automation - Alta Window Fashions](https://www.altawindowfashions.com/product/automation/bliss-automation/)
- [Bloc Blinds](https://www.blocblinds.com/)
- [Brel Home](https://www.brel-home.nl/)
- [3 Day Blinds](https://www.3dayblinds.com/)
- [Decorquip Dream](https://www.decorquip.com/post.php?dream)
- [Diaz](https://www.diaz.be/)
- [Dooya](http://www.dooya.com/)
- [Gaviota](https://www.gaviotagroup.com/en/)
- Havana Shade
- [Heicko](https://heicko.de/en/tubular-motors/controls/e-smart-home/usb-smart-home-stick-bi-direktional-1-st.html)
- [Hurricane Shutters Wholesale](https://www.hurricaneshutterswholesale.com/)
- [Inspired Shades](https://www.inspired-shades.com/)
- [iSmartWindow](https://www.autoblinds.co.nz/)
- [Kaiser Nienhaus](https://www.kaiser-nienhaus.de/)
- [Krispol](https://krispol.eu/en/drives/)
- [Linx](https://linxautomation.com.au/)
- [Madeco](https://www.madeco.fr/)
- [Martec](https://www.martec.co.nz/)
- [Motionblinds](https://motionblinds.com/)
- [Raven Rock MFG](https://www.ravenrockmfg.com/)
- [ScreenAway](https://www.screenaway.com.au/)
- [Smart Rollo (SIRO)](https://smart-rollos.de/)
- [Smartblinds](https://www.smartblinds.nl/)
- [Smart Home](https://www.smart-home.hu)
- [Ublockout](https://www.ublockout.com/)
- [Uprise Smart Shades](https://upriseshades.com/)

此集成既可以直接控制支持 WiFi 连接的窗帘，也可以控制连接到 433MHz WiFi 网桥的单向和双向窗帘。
据报道以下网桥可以与此集成配合使用：

- CM-20 Motionblinds 网桥
- CMD-01 Motionblinds 迷你网桥
- DD7002B Connector 网桥
- D1554 Connector 迷你网桥
- DD7002B Brel-Home 盒子
- D1554 Brel Home USB 插头
- Brel HUB-03
- Acomax FX-I 620 Bridge Maxi
- Linx Hub
- Linx Hub Mini
- Linx Hub USB
- SIRO Connect SI7002
- SIRO Connect SI7005
- Heicko Smart Stick 1ST
- DD7006A Smart Home 网桥
- Dreamhub Pro 191726
- Dreamhub mini 191717
- Kaiser Nienhaus Smart Stick
- Box maison connectée 005313 AvosDim

{% include integrations/config_flow.md %}

## 获取 API 密钥

设置 Home Assistant 集成所需的 16 位 API 密钥，需要先将窗帘/网桥连接到其对应品牌的官方应用程序来获取。
在该应用程序中，通常可以通过多次点击“关于”页面上的特定位置来找到该密钥。

### Motionblinds 应用程序

Motionblinds API 使用一个 16 位密钥，可以从适用于 [IOS](https://apps.apple.com/app/id1437234324) 或 [Android](https://play.google.com/store/apps/details?id=com.coulisse.motion) 的官方“Motionblinds”应用程序中获取。

打开应用程序，点击右上角的 3 个点，进入“设置”，进入“Motion APP About”，请快速点击此“Motion APP About”页面 5 次，将会弹出一个显示密钥的窗口。

向 Home Assistant 提供密钥时需要包含“-”字符。密钥的格式应类似于 `12ab345c-d67e-8f`

<p class='img'>
<img src='/home-assistant/images/integrations/motion_blinds/Motion_App__get_key_1.jpg' />
<img src='/home-assistant/images/integrations/motion_blinds/Motion_App__get_key_2.jpg' />
</p>

### Brel Home 应用程序

在 iOS 上的 Brel Home 应用程序中，进入 `me` 页面（主屏幕第 4 个标签页），在该页面底部多次点击“version x.x.x(xxxx)”灰色信息，将会弹出一个显示密钥的窗口。
在 Android 上的 Brel Home 应用程序中，进入 `me` 页面（主屏幕第 4 个标签页），在照片位置的右侧点击 5 次，将会弹出一个显示密钥的窗口。

### Bloc Blinds 应用程序

在官方 Bloc Blinds 应用程序中，进入设置（三条横线 > 齿轮图标），进入 `About` 页面，在中间的 Bloc Blinds 图标上点击五次，将会弹出一个显示密钥的窗口。

### 3 Day Blinds 应用程序

在 3 Day Blinds 应用程序中，进入主屏幕，进入设置（左上角的三条横线 > 齿轮图标），从底部选择 `About`，快速点击屏幕中央的 3 Day Blinds 图标 5 次，将会弹出一个显示密钥的窗口。

### Blindsgalore AMP 应用程序

在 Blindsgalore AMP 应用程序中，进入主屏幕，进入设置（左上角的三条横线），点击您的个人资料图片，从底部选择 `About`，快速点击屏幕中央的 AMP 图标 5 次，将会弹出一个显示密钥的窗口。

### Connector 应用程序

要获取 API 密钥（[iOS 应用程序](https://apps.apple.com/app/id1344058317)、[Android 应用程序](https://play.google.com/store/apps/details?id=com.smarthome.app.connector)），请按照以下步骤操作：

1. 在应用程序的左侧边栏中，打开**设置** {% icon "mdi:gear-outline" %}（齿轮图标）。
2. 选择 Connector 应用程序的**关于**页面。
3. 在**关于**页面上点击屏幕 5 次。
   - 这将打开一个显示 API 密钥的窗口。

### Avosdim 应用程序

在 Avosdim 移动应用程序中，进入**设置**（左上角的三条横线 > 齿轮图标），在底部选择**关于**，快速点击屏幕中央的已连接卷帘图标 5 次，将会弹出一个显示密钥的窗口。

## 收藏位置

**转到收藏位置**按钮实体允许您将窗帘移动到其收藏位置。要显示此实体，您首先需要通过遥控器或窗帘上的物理按钮，在移动应用程序中设置窗帘的收藏位置。具体操作请参考您的窗帘说明书。

**将当前位置设为收藏位置**按钮实体允许您更改收藏位置。为此，需要先通过短按窗帘上的重置按钮将窗帘置于编程模式。它将开始步进（反复上下小幅移动）。然后您就可以使用**将当前位置设为收藏位置**实体。完成后，再次短按重置按钮以退出编程模式。

## 上下分体式（TDBU）窗帘

TDBU 窗帘由两根横杆组成，分别由标记为顶部和底部的两个电机控制，中间是面料。
顶部和底部可以彼此独立移动，以覆盖窗户的不同部分。
控制这两根横杆可以通过创建的三个不同实体来完成：顶部、底部和组合。

### 顶部实体

- “上/开”会将顶部横杆移动到窗户顶部（绝对位置 100）。
- “下/关”会将顶部横杆移动到底部横杆的位置，从而使窗户被覆盖的部分尽可能小，但两根横杆将位于底部横杆的位置（而不是窗户顶部）。当两根横杆完全一起移动时，顶部横杆将不再接受“下”命令。必须先将顶部横杆向上移动，即使底部横杆已经向下移动了更远。
- “位置”是顶部横杆可以移动的相对位置，即从窗户顶部（100）到底部横杆的位置（0），请注意，如果底部横杆移动，该位置也会随之改变，因为顶部横杆允许移动的空间发生了变化。
- “绝对位置”是顶部横杆相对于窗户的位置，即 0 = 窗户底部，100 = 窗户顶部。请注意，由于底部横杆的存在，并非所有绝对位置在任何时候都是可达的。
- “宽度”是窗户被面料覆盖的百分比（顶部和底部横杆之间的空间）。

### 底部实体

- “上/开”会将底部横杆移动到顶部横杆的位置。当两根横杆完全一起移动时，底部横杆将不再接受“上”命令。必须先将底部横杆向下移动，即使顶部横杆已经向上移动了更远。
- “下/关”会将顶部横杆移动到窗户底部（绝对位置 0）。
- “位置”是底部横杆可以移动的相对位置，即从顶部横杆的位置（100）到窗户底部（0），请注意，如果顶部横杆移动，该位置也会随之改变，因为底部横杆允许移动的空间发生了变化。
- “绝对位置”是底部横杆相对于窗户的位置，即 0 = 窗户底部，100 = 窗户顶部。请注意，由于顶部横杆的存在，并非所有绝对位置在任何时候都是可达的。
- “宽度”是窗户被面料覆盖的百分比（顶部和底部横杆之间的空间）。

### 组合实体

- “上/开”会将顶部和底部横杆都移动到窗户顶部，从而尽可能少地覆盖窗户（宽度将为 0%）。
- “下/关”会将顶部横杆移动到窗户顶部，底部横杆移动到窗户底部，从而覆盖整个窗户（宽度将为 100%）。
- “位置”是底部和顶部横杆之间中心点的相对位置，中心点可以移动，基本上，就是使底部和顶部横杆覆盖的区域可以在不改变其大小的情况下移动，使顶部横杆可以到达窗户顶部，底部横杆可以到达窗户底部。
- “绝对位置”是底部和顶部横杆之间中心点相对于窗户的位置，即 0 = 窗户底部，100 = 窗户顶部。请注意，由于宽度的限制，并非所有绝对位置在任何时候都是可达的。
- “宽度”是窗户被面料覆盖的百分比（顶部和底部横杆之间的空间）。

### TDBU 注意事项

由于 Home Assistant 默认使用相对位置，场景无法与 TDBU 窗帘正常配合使用（取决于顶部和底部的当前位置，某个位置（70）将对应于相对于窗户的不同位置）。

因此，建议在 TDBU 组合实体上使用脚本或自动化，并使用 `motion_blinds.set_absolute_position` 同时指定 `absolute_position` 和 `width`。

这将确保相对于窗户达到相同的绝对位置，同时不会让底部或顶部横杆移动到不允许的 absolute_position。

当 `motion_blinds.set_absolute_position` 动作使用的值会导致底部或顶部横杆移动到会相互碰撞的位置时，将不会发生任何事情。系统会记录一条错误，说明该位置不被允许，并且 TDBU 窗帘不会移动。

因此，在 Home Assistant 中对 TDBU 窗帘使用任何动作始终是安全的。

{% include integrations/actions.md %}

## 故障排除

### 网关的范围

当网关放置得离窗帘太远时，有时窗帘确实会对来自网关的命令做出反应，但网关无法接收来自窗帘的消息。在这些情况下，窗帘的位置将无法被正确报告（在 Home Assistant 和窗帘的移动应用程序中均是如此）。这可能会给上下分体式（TDBU）窗帘带来问题，因为对于 TDBU 窗帘，会检查请求的位置以防止顶部和底部电机之间发生碰撞；因此，基于两个电机的当前位置，并非所有位置都是允许的。如果网关未能正确接收当前位置，某些命令可能会被错误地拒绝以防止碰撞。

如果您遇到问题，请尝试将网关放置得离窗帘更近一些。

### 允许 UDP 组播通信

Home Assistant 使用以下 UDP 组播地址/端口与网关进行通信：

- Motion hub 接收 UDP 组播 `238.0.0.18:32100`
- Motion hub 发送 UDP 组播 `238.0.0.18:32101`

此通信需要在您的本地网络上被允许。如果窗帘不可用，并且您看到如下错误消息：

`Timeout of 5.0 sec occurred on 5 attempts while waiting on multicast push from update request, communication between gateway and blind might be bad.`

请确保 Motion 网关和运行 Home Assistant 的设备位于同一 VLAN 上，并且您的路由器已启用/允许组播。
如果使用不同的 VLAN，请确保 238.0.0.18:32100 和 238.0.0.18:32101 端口在这些 VLAN 之间开放以进行通信（未经测试或确认可行）。

对于某些路由器，需要禁用所用无线接口上的“IGMP 侦听（IGMP snooping）”，以让 IGMP/组播消息通过。

对于 Ubiquiti 路由器/接入点，应禁用“启用组播增强（IGMPv3）”。

### 移除失效的设备

如果窗帘从网关中移除或网关被重置，其设备条目可能会保留在 Home Assistant 中。要移除该设备条目：

1. 前往 {% my integration domain="motion_blinds" title="**设置** > **设备与服务** > **Motionblinds**" %}。
2. 打开设备的信息页面。
3. 从设备信息菜单中选择**删除**。

只有不再位于网关设备列表中的窗帘才能被移除。网关本身和已连接的窗帘无法被移除。

### 绕过 UDP 组播

如果 UDP 组播在您的设置中无法工作（由于网络限制），此集成可以在本地轮询模式下使用。
前往设置 -> 集成 -> 在已设置的 Motionblinds 集成上点击“配置” --> 禁用“更新时等待组播推送”选项（默认已禁用）。

Motionblinds 集成的默认更新间隔为每 10 分钟一次。当 UDP 组播推送无法工作时，此轮询间隔可能有点长。
要增加轮询间隔：
前往设置 -> 集成 -> 在已设置的 Motionblinds 集成上点击更多选项（三个点）并选择“系统选项” -> 禁用“轮询更新”。
现在创建一个自动化，以时间模式作为触发器，并选择您期望的轮询时间。
在动作中选择**执行动作**，然后选择**更新实体**，选择一个 Motionblinds 窗帘作为实体。
您只需创建一个自动化，并且只使用一个 Motionblinds 窗帘作为实体，其余的将同时更新。

自定义轮询间隔（每分钟一次）的 YAML 自动化示例：

```yaml
alias: "Motionblinds polling automation"
triggers:
  - trigger: time_pattern
    minutes: "/1"
actions:
  - action: homeassistant.update_entity
    target:
      entity_id: cover.motion_shade
```
