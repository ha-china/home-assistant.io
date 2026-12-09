---
title: "iBeacons：让存在检测更好地工作（第 I 部分）"
description: 一份分步指南，介绍如何通过集成 iBeacons 大幅改进你的存在检测。
date: 2016-04-30 07:50:09 +0100
date_formatted: "April 30, 2016"
author: Greg Dowling
author_twitter: pavoni240
categories: iBeacons Presence-Detection OwnTracks
---

_本文作者是 Home Assistant 贡献者 [Greg Dowling](https://github.com/pavoni)。_

2013 年，Apple 推出了 iBeacons：一类蓝牙低功耗（LE）设备，会向附近的设备（包括大多数智能手机）广播其标识符。乍看之下，很难想象它们为何会有用。在这篇分为两部分的博客中，我将尝试解释它们为什么有用，以及如何将它们与 Home Assistant 配合使用。

我开始使用 iBeacons 的原因是为了改进存在检测（我认为大多数人也是如此），所以这就是我在 _part 1_ 中要讨论的内容。在 _part 2_ 中，我将讨论如何使用 iBeacons 跟踪那些无法跟踪自己的设备。

### 使用信标改进 OwnTracks 位置数据

当你在标准的 _major move_ 模式下使用 OwnTracks 时（这种模式对手机电池友好），它有时无法在你希望的时候更新。就我而言，我发现它经常会在回家路上发送位置更新，但当我到家时却不更新。结果是 Home Assistant 会认为我离家 500 米远，并且要过很久才会注意到我已经到家。这也意味着，本应在我到家时开灯的自动化无法很好地工作！有几次我的手机位置在凌晨 2 点更新，并为我打开了灯。幸运的是，我的妻子非常有耐心！

幸运的是，OwnTracks 支持 iBeacons，所以我可以使用它们让存在检测更可靠。当 OwnTracks 看到一个它能识别的信标时，它会发送更新。这意味着，如果你在前门放置一个信标，OwnTracks 会在你到家后几秒钟内看到它，并发送更新，说明它看到了这个 iBeacon。

<!--more-->

### 开始使用

要做到这一点，你首先需要在 Home Assistant 中设置 [MQTT] 和 [OwnTracks]，并确保 HA 能够跟踪你的手机。

[MQTT]: /integrations/mqtt/#picking-a-broker
[OwnTracks]: /integrations/owntracks

然后你必须 (A) 告诉 Home Assistant 信标位于何处，以及 (B) 告诉 OwnTracks 识别该信标。

#### A. 告诉 Home Assistant 你的信标位于何处

你通过创建一个包含信标经度和纬度的地理位置区域（zone），来告诉 Home Assistant 固定位置。你还应该为该地理位置区域命名，这个名称在你设置 OwnTracks 时也会用到。例如，这个地理位置区域指定了我车道的位置。

**示例 `configuration.yaml` 条目**

````yaml

zone:
    - name: 'Drive'
      latitude: XXX
      longitude: YYY
      radius: 100
````

半径不会被信标代码使用，但会被 GPS 位置感知代码使用。我稍后会再谈到这一点。现在只需使用 50 或 100。

创建地理位置区域后，你需要重启 HA。下一步是：

#### B. 告诉 OwnTracks 跟踪你的信标

1. 打开你手机上的 OwnTracks 应用
2. 点击屏幕底部的 `Regions` 菜单
3. 点击屏幕右上角的 `+` 符号
4. 为信标命名，例如 `-drive`（名称以 `-` 开头，原因见下文）
5. 将 Share 切换为 `On`
6. 跳过 `Circular Region` 部分
7. 输入你的信标的 `UUID`——这可能写在你的信标上——或者你可以从 iBeacon 设备随附的管理应用中复制它。它是一个很长的数字——所以如果可以复制，会更容易！
8. 输入你的 iBeacon 的 `Minor` 和 `Major` 编号——或将它们保留为 0，这会匹配所有具有该 `UUID` 的信标

<p class='img'>
  <img  width='200' border='2' src='/home-assistant/images/blog/2016-04-ibeacons/owntracks_beacon_setup.png'>
</p>

添加 iBeacon 后，你应该能在 OwnTracks 的区域屏幕上看到它。如果你的手机能看到来自该信标的数据包，OwnTracks 会将相关区域变为红色。

<p class='img'>
  <img width='200' src='/home-assistant/images/blog/2016-04-ibeacons/owntracks_red_beacon.png'>
</p>

当 OwnTracks 看到该信标（并将区域变为红色）时，它还会向 HA 发送一个 MQTT 数据包，说明你已进入该区域。

上述配置的结果将是：当你的手机看到该信标时，将 device.phone 的位置设置为 `Drive`（并将 GPS 位置设置为 XXX,YYY）。

因此，通过上述步骤，你应该能够提高跟踪手机的可靠性，并及时向 HA 发送更新。我为我的家做了这个设置，现在当我步行到家之前，灯就会亮起。如果我开车到达，它们会在到达后几秒钟内亮起，在我走到前门之前。

我还很高兴地说，我不再会在凌晨 2 点收到一个 _arrive home_ 事件并因此开灯。我希望我已经让你相信 iBeacons 值得一试！

### 混合使用信标和 GPS 位置

你可能会使用信标让你进入现有 GPS 地理位置区域的过程更可靠。默认情况下，信标或 GPS 位置都可以让你进入一个地理位置区域，而且 HA 有一些逻辑应该能让二者很好地协同工作（当你处于 iBeacon 地理位置区域时，它会忽略 GPS 更新）。

不过，你也可以在 GPS 效果不佳的场景中使用信标。

这可能是因为地理位置区域彼此太近——甚至相互重叠！例如，我的妻子在隔壁工作，而我无法通过 GPS 检测她是在家还是在办公室，因为精度不够高。不过，我可以使用两个信标来做到这一点。

要让这种类型的存​​在检测工作，你需要在 Home Assistant 中通过将地理位置区域设为 `passive` 来关闭该区域的 GPS。这一点很重要，因为否则 HA 会在数据不足的情况下尝试在两个相距很近的地理位置区域之间做出判断。这效果并不好。

被动地理位置区域只能通过 iBeacon 进入，因此 GPS 位置更新将始终选择另一个地理位置区域。

我将我的 Home 地理位置区域设置为标准区域，将我的办公室地理位置区域设置为被动区域，因此可以通过 GPS 或信标以正常方式进入 home 地理位置区域。

**示例 `configuration.yaml` 条目**

````yaml

zone:
    - name: 'Office'
      latitude: XXX
      longitude: YYY
      radius: 3
      passive: true
````

你可以使用这种技术来尝试检测某人在哪个房间。这可能让你注意到某人是在客厅还是卧室——即使一个在另一个上方（尽管信标数据包确实会穿过墙壁和地板）。

要让这一点发挥作用，你很可能需要试验信标信号强度，以尽量让信标接收范围与你想要跟踪的位置相匹配。如果你成功做到了，请告诉我（这在我家的开放式住宅中说不通）。

### 结论

存在跟踪听起来很简单——而且它是家庭自动化的重要组成部分。尝试之后就会发现，要把存在检测做对有多么困难。我发现 iBeacons 提高了了解我所在位置的可靠性和及时性，我希望我也鼓励了你尝试它们。

### 提示

你可以 [在这里](http://owntracks.org/booklet/features/beacons/) 了解更多关于配置 OwnTracks 应用和信标的信息。

关于配置 Home Assistant 使用信标的信息在 [这里](/home-assistant/integrations/owntracks)。

#### 连接与断开连接

OwnTracks 会将以 `-` 开头的区域名称视为一种提示：在单个数据包丢失后，它不应断开连接。这会提高与信标保持连接的能力。

然而，即使使用此功能，我也注意到你仍然可能会丢失连接（尽管这似乎因信标制造商和类型而异——我会在 _part 2_ 中进一步讨论这一点）。这意味着最好考虑到你可能会在 HA 中看到错误的进入/离开事件。你可以通过更改信标发送数据包的频率以及提高信号强度来改善这一点（两者都会更快耗尽信标电池）。你通常可以在 iBeacon 制造商提供的应用中更改这些参数。你也可以找到一些高功率信标（这些对我来说效果很好）。

在自动化中，你可以使用 `for:` 来避免在短暂断开连接期间触发，或使用带延迟的脚本。请继续关注 _part 2_，那里会有这方面的示例。

#### 为同一地理位置区域使用多个信标
iBeacons 有一个 `UUID`（对于同一制造商的信标，通常设置为相同的值），以及一个 `minor` 和一个 `major` 编号。如果你将两个信标设置为完全相同的详细信息，那么 OwnTracks 会认为多个信标位于同一位置。

这意味着你可以在家中放置不止一个信标——连接到其中任何一个都会被 OwnTracks 和 HA 视为 `home`。这会减少断开连接的情况。

你可以通过使用相同的 `UUID` 但不同的 `major` / `minor` 编号，并告诉 OwnTracks 不必关心某个特定区域的 `minor` / `major` 编号（将它们设为 0），来实现同样的效果。

_也请务必查看 [第 II 部分](/home-assistant/blog/2016/05/26/ibeacons-how-to-track-things-that-cant-track-themselves-part-ii/)，我在其中介绍了如何使用 iBeacons 跟踪任何物体。_
