---
title: "2015 年 6 月 10 日发布说明"
description: "Polymer 1.0、恢复媒体播放器支持以及命令行开关。"
date: 2015-06-10 18:54 0000
date_formatted: "June 10, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

哇，距离上次发布已经过去将近一个月，而这次发布内容*非常丰富*。这次发布最大的部分可能是你不会注意到的一点：前端已从 Polymer 0.5 升级到全新发布的 Polymer 1.0。Polymer 已被 Google 大佬们宣布为稳定版，这将使我们能够扩展一直等待这一刻才到来的功能。

本次发布创下了参与人数纪录：8 人！[Andythigpen](https://github.com/Andythigpen)、[Jamespcole](https://github.com/Jamespcole)、[Azelphur](https://github.com/Azelphur)、[Fabaff](https://github.com/Fabaff)、[Dutchy-](https://github.com/Dutchy-)、[Fbradyirl](https://github.com/Fbradyirl)、wind-rider 和 [ettisan](https://github.com/ettisan)，非常感谢你们的贡献！

本次发布中，wind-rider 带来了一项重大改进。他抽出时间恢复了 Chromecast 支持，并开始改进媒体播放器集成。这促使其他人加入进来，最终带来了焕然一新的媒体播放器体验以及对 Music Player Daemon 的支持。

<p class='img'>
  <img src='/home-assistant/images/screenshots/media_player-card.png' />   新媒体播放器卡片的示例
</p>

{% note %}
若要更新到最新版本，请运行 <code>scripts/update</code>。请在 <a href='https://github.com/home-assistant/home-assistant/issues'>GitHub</a> 上报告任何问题。
{% endnote %}

<!--more-->

在介绍新支持的平台之前，以下是本次发布带来的其他改进：

- 前端升级到 Polymer 1.0，由 @balloob 完成
- 使用 `!include` 关键字包含其他 YAML 文件，由 @andythigpen 完成
- 为 Vera 平台添加开关支持并修复错误，由 @jamespcole 完成
- 为 HTTP 组件添加 HTTP 会话支持，由 @jamespcole 完成
- 设备跟踪器错误修复，由 @Dutchy- 完成
- 设备跟踪器平台的错误修复，由 @fbradyirl 完成
- 修复 Chromecast 支持，由 @wind-rider 完成
- 媒体播放器改进，由 @balloob 和 @wind-rider 完成
- Nest 恒温器错误修复，由 @balloob 完成
- 修复设备跟踪器陷入死锁的问题，由 @balloob 完成
- 更新文档，由 @fabaff 完成

__Music Player Daemon__
<img src='/home-assistant/images/supported_brands/mpd.png' style='border:none; box-shadow: none; float: right;' height='50' /> Fabaff 贡献了 MusicPlayerDaemon 支持。mpd 平台允许你从 Home Assistant 控制 [Music Player Daemon](http://www.musicpd.org/)。目前仅支持播放，不支持播放列表操作。

```yaml
# Example configuration.yaml entry
media_player:
  platform: mpd
  server: 127.0.0.1
  port: 6600
  location: bedroom
```

__命令行开关__
一个在打开和关闭时发出特定命令的开关平台。这很可能成为我们最受欢迎的平台，因为它允许任何人将任何可通过命令行控制的开关类型集成到 Home Assistant 中，包括调用其他脚本！

```yaml
# Example configuration.yaml entry
switch:
  platform: command_switch
  switches:
    - kitchen_light:
        oncmd: switch_command on kitchen
        offcmd: switch_command off kitchen
```

__LimitlessLED__
这个新平台可以在 Home Assistant 中控制你的 LimitlessLED 灯。这些灯也被称为 EasyBulb、AppLight、AppLamp、MiLight、LEDme、dekolight 或 iLight。

```yaml
# Example configuration.yaml entry
light:
  platform: limitlessled
  host: 192.168.1.10
  group_1_name: Living Room
  group_2_name: Bedroom
  group_3_name: Office
  group_4_name: Kitchen
```


__Bitcoin 传感器__
<img src='/home-assistant/images/supported_brands/bitcoin.png' style='border:none; box-shadow: none; float: right;' height='50' /> bitcoin 平台显示关于 [Bitcoin](https://bitcoin.org) 网络的各种详细信息。如果你有来自 [Blockchain.info](https://blockchain.info/) 的在线钱包，该传感器能够显示你的当前余额。

```yaml
# Example configuration.yaml entry
sensor:
  platform: bitcoin
  wallet: "YOUR WALLET_ID"
  password: YOUR_ACCOUNT_PASSWORD
  currency: YOUR CURRENCY
  display_options:
    - exchangerate
    - trade_volume_btc
    - miners_revenue_usd
    - btc_mined
    - trade_volume_usd
    - difficulty
    - minutes_between_blocks
    - number_of_transactions
    - hash_rate
    - timestamp
    - mined_blocks
    - blocks_size
    - total_fees_btc
    - total_btc_sent
    - estimated_btc_sent
    - total_btc
    - total_blocks
    - next_retarget
    - estimated_transaction_volume_usd
    - miners_revenue_btc
    - market_price_usd
```


__SMTP 通知平台__
<img src='/home-assistant/images/supported_brands/smtp.png' style='border:none; box-shadow: none; float: right;' height='50' /> smtp 平台允许你将来自 Home Assistant 的通知发送给电子邮件收件人。

```yaml
# Example configuration.yaml entry
notify:
  platform: mail
  server: MAIL_SERVER
  port: YOUR_SMTP_PORT
  sender: SENDER_EMAIL_ADDRESS
  starttls: 1 or 0
  username: YOUR_SMTP_USERNAME
  password: YOUR_SMTP_PASSWORD
  recipient: YOUR_RECIPIENT
```


__Syslog 通知平台__
syslog 平台允许你将来自 Home Assistant 的通知发送到本地 syslog。

```yaml
# Example configuration.yaml entry
notify:
  platform: syslog
```


__瑞士公共交通传感器__
瑞士公共交通传感器会为你提供从瑞士境内指定地点到另一地点的接下来两个出发时间。有关如何设置的更多信息，请参阅[组件页面](/home-assistant/integrations/swiss_public_transport)。


__Transmission 乌龟模式开关__
<img src='/home-assistant/images/supported_brands/transmission.png' style='border:none; box-shadow: none; float: right;' height='50' /> transmission 平台允许你在 Home Assistant 中控制你的 [Transmission](http://www.transmissionbt.com/) 客户端。该平台使你能够切换到"替代速度限制"（又称"乌龟模式"）设置。 

```yaml
# Example configuration.yaml entry
switch:
  platform: transmission
  name: Transmission
  host: 192.168.1.26
  port: 9091
  username: YOUR_USERNAME
  password: YOUR_PASSWORD
```


__Hikvision 摄像头移动侦测支持__
此开关平台允许你控制 Hikvision 摄像头上的移动侦测设置。

```yaml
# Example configuration.yaml entry
switch:
    platform: hikvisioncam
    name: Hikvision Cam 1 Motion Detection
    host: 192.168.1.26
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
```
