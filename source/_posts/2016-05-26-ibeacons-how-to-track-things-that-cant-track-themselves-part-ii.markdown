---
title: "iBeacons：如何追踪那些无法自我追踪的物品（第二部分）"
description: 一份关于如何使用 iBeacons 追踪非智能设备的分步指南。
date: 2016-05-26 12:06:12 +0100
date_formatted: "May 26, 2016"
author: Greg Dowling
author_twitter: pavoni240
categories: iBeacons Device-Tracking OwnTracks
og_image: /images/blog/2016-05-ibeacons/keys_device.png
---

_本文作者是 Home Assistant 贡献者 [Greg Dowling](https://github.com/pavoni)。_


在[第 1 部分](/home-assistant/blog/2016/04/30/ibeacons-part-1-making-presence-detection-work-better)中，我讨论了如何使用 iBeacons 改善存在检测。在第 2 部分中，我将介绍如何利用 iBeacons 追踪钥匙之类无法自我追踪的物品。

### 使用 iBeacons 追踪物品
在第一部分中，我提到 iBeacons 只会发出 *我在这里* 数据包，我们利用这一点在手机靠近固定信标（beacon）时触发更新。

但信标不一定非要固定不动。

你的手机大致知道自己所在的位置（基于移动基站、Wi-Fi 网络或 GPS）。如果手机看到 *我在这里* 消息，它就知道信标就在附近。

如果手机能记住（或告知服务器）上次看到该 iBeacon 时自己所在的位置，那么它就知道该信标当时的位置。这样带来的结果就是，你可以追踪某个 iBeacon 曾经所在的位置——即使 iBeacon 本身并不具备任何追踪技术。

因此，如果你把 iBeacon 挂在钥匙上或放在车里，就能追踪它们。

<p class='img'>
  <img  width='200' src='/home-assistant/images/blog/2016-05-ibeacons/keys_with_beacon.jpg'>
  这是我的钥匙——上面粘着一个 Estimote Nearable iBeacon。不好看但很有效！
</p>

<!--more-->

相比我在第 1 部分讨论的固定信标，设置 OwnTracks 和 HA 来追踪移动信标要更容易，因为你只需让 OwnTracks 知道你的 iBeacon，完全不需要配置 HA。

{% warning %}
OwnTracks 目前仅在 iOS 上支持移动信标。
{% endwarning %}

信标的设置方式与我们在第 1 部分讨论的相同。唯一的区别是，不要用位置名称（例如 -drive）来命名区域，而要用你想追踪的设备名称（例如 -keys）。记住开头的"-"，它能让连接更可靠。

<p class='img'>
  <img  width='200' src='/home-assistant/images/blog/2016-04-ibeacons/owntracks_beacon_setup.png'>
</p>

添加 iBeacon 后，你应该能在 OwnTracks 的区域（region）界面上看到它。如果手机能接收到该信标的数据包，OwnTracks 会把相应区域标记为红色。

因为你为该区域开启了 *共享*（Share），所以当 OwnTracks 看到该信标时，会向 HA 发送一条消息。如果 HA 之前没见过该信标，它会利用这条消息把信标添加为被追踪设备。因此，你应该会看到 HA 中出现一个名为 device_tracker.beacon_[name] 的新设备，其位置将是手机上次看到该信标时所认为的位置。

<p class='img'>
  <img  width='200' src='/home-assistant/images/blog/2016-05-ibeacons/keys_device.png'>
</p>

如果手机在仍处于信标范围内时移动，并向 HA 发送新位置，HA 就会更新该信标的位置。所以，如果你开车外出，就会看到手机和 *device_tracker.beacon_car* 一起移动。

如果你停好车去购物，*device_tracker.beacon_car* 就会停止移动。

基础追踪正常工作后，你可以使用自动化来实现一些操作，例如在车回家时打开大门

```yaml
automation:
    - alias: "Open gate"
      trigger:
        - platform: state
          entity_id: device_tracker.beacon_car
          from: "not_home"
          to: "home"
      condition:
        - condition: state
          entity_id: switch.gate
          state: "off"
      action:
          service: switch.turn_on
          target:
            entity_id: switch.gate
```

或者在你落下钥匙时提醒你

{% raw %}

```yaml
automation:
  - alias: "Forgotten keys"
    trigger:
      platform: template
      value_template: '{{ states.device_tracker.greg_gregphone.state != states.device_tracker.beacon_keys.state}}'
    condition:
      condition: template
      value_template: '{{ states.device_tracker.greg_gregphone.state != "home" }}'
    action:
      service: script.turn_on
      target:
        entity_id: script.send_key_alert

  - alias: "Forgotten keys - cancel"
    trigger:
      platform: template
      value_template: '{{ states.device_tracker.greg_gregphone.state == states.device_tracker.beacon_keys.state }}'
    condition:
      - condition: state
        entity_id: script.send_key_alert
        state: "on"
    action:
      service: script.turn_off
      target:
        entity_id: script.send_key_alert
```

{% endraw %}

```yaml
script:
  send_key_alert:
    sequence:
      - delay:
          minutes: 2
      - service: notify.notify
        data:
            message: "You forgot your keys"
            target: "device/gregs_iphone"
```


（需要延迟有两个原因：-
1. HA 更新信标和手机位置的时间略有不同——因此你不希望在两次更新之间的间隙触发自动化
2. 我发现信标（尤其是低功耗的 Estimote Nearables）可能会断开连接几秒钟，所以最好等一分钟左右再判断你是否落下了钥匙）


### 同时使用两种类型的 iBeacons
当然，你可以同时使用固定信标和移动信标。我希望开车到家时大门能自动打开——所以我在车里放了一个 iBeacon 来追踪车辆，并在车道（drive）上放了一个 iBeacon，以便我到达时触发位置更新。我最近在车道上一个防水盒里试验了一个高功率信标，它似乎能很好地检测到我到家。


### 购买信标
这并不是一份购买指南，我只是想提一下我一直在使用的 iBeacons。我认为任何 iBeacon 都应该能与 HA 和 OwnTracks 配合使用。你通常无法在当地电子产品商店买到信标——所以我只想简要介绍一下目前用过的两家供应商。

我从一家名为 Blue Sense Networks 的公司购买了不少 iBeacons。我在英国的科技初创行业工作，所以部分原因是他们是一家本地初创公司，看起来值得支持。他们的产品、支持和软件似乎都不错。我用了他们的多款信标——从简单的 USB 加密狗到远距离信标。他们的所有产品都配有可更换电池（外部供电的 USB 设备则没有电池）——而且你可以使用他们的软件配置所有想要的参数。我曾遇到一个软件问题，支持团队在周末（！）回复了我——问题在两天后通过一次软件发布得到解决。

所有信标似乎都没问题——而且远距离型号确实比其他信标的工作距离更远。

我从一家名为 [Estimote](http://estimote.com/) 的美国/波兰初创公司购买了一些其他信标，我认为他们更有名。我买了他们的一个包含 10 个 *nearables* 的开发者套装，这些设备除了作为 iBeacons 外，还会使用自己的协议发送其他数据（方向和运动）。如果你在开发自己的应用，这会很有趣，但对于 OwnTracks 和 HA 来说，它们只是普通信标。它们体积小且自带粘性——所以你可以把它们粘到东西上（比如你的钥匙）。你无法更改这些设备上的所有参数（UUID/Major/Minor 是固定的）——而且电池无法更换。我还弄坏了一个 Estimote 信标（我猜是电池没电了），那是我随身携带了几个月并摔了很多次之后发生的！另一方面，它们价格合理、体积小且防水！

我主要把它们用作 *被追踪的设备*，而不是 *位置* 信标。Estimote 也销售一些稍大、配备可更换电池的 iBeacons。当我搞不清楚如何编辑他们信标的参数时，Estimote 支持团队回复迅速且很有帮助（尽管答案是 *目前还不能*）。

较大的 Blue Sense Network 信标似乎比 Estimote 信标更善于保持连接——不过这也许是因为对于无法更换电池的 Estimote 信标，我不太愿意把功率调到最大并缩短发送数据包之间的间隔！

### 结论
正如我在[第 1 部分](/home-assistant/blog/2016/04/30/ibeacons-part-1-making-presence-detection-work-better)中所说，我发现 iBeacons 是改善存在检测的好方法。我还用它们追踪我的汽车和钥匙之类无法自我追踪的设备。

我仍在试验，所以希望能用 iBeacons 做更多事情。我希望这也能鼓励你这样做。如果你这样做了，请分享你的经验。

### 备注

请参阅[第 1 部分末尾的备注](/home-assistant/blog/2016/04/30/ibeacons-part-1-making-presence-detection-work-better/#tips)，了解文档相关信息。
