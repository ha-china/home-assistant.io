---
title: "使用 Snapcast、Mopidy 和 Home Assistant 实现多房间音频"
date: 2016-02-18 00:10:56 -0500
author: happyleavesaoc
categories: How-To
date_formatted: "February 18, 2016"
og_image: /images/blog/2016-02-snapcast/diagram.png
---

你想在家里的每个房间听音乐，并且从一个音源进行控制吗？那么多房间音频就是为你准备的。

多房间音频可以通过在每个房间的扬声器上连接一台计算机来实现。在每台计算机上，运行着用于播放和/或控制音频的服务。采用这种 DIY 方式，计算机和扬声器的类型完全由你决定。它可以是你的台式计算机外接有源扬声器、连接到电视和功放的 HTPC、带功放或 DAC 的 Raspberry Pi，甚至是一台 Android 设备。

除了 Home Assistant 之外，你还需要两个关键软件包。第一个是 [Mopidy](https://www.mopidy.com/)，这是一个音乐服务器，可以播放本地文件，或连接到 Spotify 等流媒体音乐服务。第二个是 [Snapcast](https://github.com/badaix/snapcast/)，它可以在你的网络上实现同步音频流传输。两者都可以集成到 Home Assistant 中。每个房间的音频设备将运行一个 Snapcast 客户端实例，并可选地运行一个 Mopidy 实例。你的服务器将运行一个特殊的 Mopidy 实例以及 Snapcast 服务器。

最后，你还需要一个播放器来控制 Mopidy。任何兼容 MPD 的播放器都可以使用，并且有多个[仅支持 Mopidy 的基于 Web 的选项](https://docs.mopidy.com/en/latest/ext/web/#ext-web)可用。在 Android 上，[Remotedy](https://play.google.com/store/apps/details?id=se.anil.remotedy) 尤其好用，因为你可以在一个地方访问多个 Mopidy 实例。

Home Assistant 将提供设备状态以及每个房间的音量控制。如果你想在所有房间（在所有客户端上）播放音乐，请访问 Mopidy 的服务器实例。如果你只想在特定房间播放音乐，请访问该特定 Mopidy 实例。如果你使用 Mopidy 的 Web UI，可以使用 weblink 组件在 Home Assistant 中为每个实例添加链接。

<p class='img'>
  <img src='/home-assistant/images/blog/2016-02-snapcast/diagram.png'>
</p>

<!--more-->

## 准备工作

- [安装](https://www.mopidy.com/) Mopidy（2.0.0 或更高版本）
- [下载](https://github.com/badaix/snapcast/releases/) 并 [安装](https://github.com/badaix/snapcast/tree/v0.5.0-beta-1#installation) Snapcast（0.5.0 或更高版本）

## 配置 Mopidy

Mopidy 可以使用多个配置文件运行，每个配置文件都会扩展前一个文件。当我们要运行多个功能不同的实例时，这很有帮助。

### core.conf

核心配置由所有实例共享：

```conf
[mpd]
hostname = ::

[http]
hostname = ::

[audio]
output = alsasink

[spotify]
username = <redacted>
password = <redacted>
```

### local.conf

在拥有本地媒体文件的计算机上添加本地配置：

```conf
[local]
media_dir = <your/music/here>
```

### snapcast.conf

最后，与 Snapcast 连接的 Mopidy 实例需要特殊配置。请使用不同的端口运行，以避免在你的计算机上运行第二个 Mopidy 实例时发生冲突。音频输出会发送到一个命名管道——Snapcast 将从那里读取。请注意，你可能需要根据你的系统和音频源调整音频输出属性。

```conf
[mpd]
hostname = ::
port = 6601

[http]
hostname = ::
port = 6681

[audio]
output = audioresample ! audio/x-raw,rate=48000,channels=2,format=S16LE ! audioconvert ! wavenc ! filesink location=/tmp/snapfifo
```

## 运行 Mopidy

运行特定房间的实例：

```bash
mopidy --config $CONF_DIR/core.conf
```

运行带有本地媒体的特定房间实例：

```bash
mopidy --config $CONF_DIR/core.conf:$CONF_DIR/local.conf
```

运行特殊的 Snapcast 连接实例（带本地媒体）：

```bash
mopidy --config $CONF_DIR/core.conf:$CONF_DIR/local.conf:$CONF_DIR/snapcast.conf
```

## 运行 Snapcast

在与运行使用 snapcast 配置的 Mopidy 相同的服务器上启动 `snapserver`。

```bash
snapserver   # or use systemd
```

在将播放音频的计算机上启动 `snapclient`。

```bash
snapclient   # or use systemd, add -h <server host> if necessary
```

## 配置 Snapcast

Snapcast 有许多配置选项，但与 Home Assistant 相关的是客户端名称。你可以在 snapserver 配置文件中设置它们，该文件默认位于 `~/.config/Snapcast/settings.json`。仅在 `snapserver` 未运行时编辑此文件。根据你的喜好修改 `name` JSON 值——客户端在 Home Assistant 中的名称就是由此决定的。

## 配置 Home Assistant

使用 [mpd] 和 [snapcast] 组件。可选地，使用 [weblink] 以便轻松访问 Mopidy Web UI。

```yaml
media_player:
- platform: snapcast
  host: xxxxx
- platform: mpd
  server: xxxx
  location: Multi-Room Controller
- platform: mpd
  server: xxx
  location: Room 1

weblink:
  entities:
  - name: Multi-Room Player
    url: xxxx
```

[snapcast]: /integrations/snapcast
[mpd]: /integrations/mpd
