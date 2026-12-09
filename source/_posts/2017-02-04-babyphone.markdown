---
title: "智能婴儿监视器"
description: "如何构建你自己的智能婴儿监视器"
date: 2017-02-03 01:00:00 UTC
date_formatted: "February 3, 2017"
author: Pascal Vizeli
categories: How-To
og_image: /images/blog/2017-02-babyphone/social.png
---

为人父母最困难的事情之一就是时刻盯着宝宝，确保宝宝一切安好。因此，婴儿监视器成为增长最快的婴儿产品类别之一也就不足为奇了。然而，市面上许多婴儿监视器都相当"笨"，需要父母一直盯着视频画面或收听音频。本教程将帮助你在预算有限的情况下打造一个智能婴儿监视器，并将其与 Home Assistant 集成。我们不再依赖质量较差的婴儿监视器扬声器，而是使用现有的扬声器（例如 Sonos）。我们还可以发送通知（带图片），从而避免持续盯着监控画面。

显然，你也可以将这套配置用作通用的监控系统，来监测整个房屋内的噪音。

<!--more-->

### 安装配置

我们需要一个能够采集婴儿房内声音的 IP 摄像头。也可以使用带有麦克风的 Raspberry Pi，并通过组播使用 `ffmpeg -f alsa -i hw:1,0 -vn -f rtp rtp://236.0.0.1:2000` 将音频发送到 Home Assistant。在同一网络中，我们可以将 Home Assistant 端的 `input` 选项设置为 `rtp://236.0.0.1:2000`。

接下来，我们为 IP 摄像头添加一个 `ffmpeg_noise` 二进制传感器（binary sensor）。该传感器有一个输出 `option`，允许我们将输出发送到 [icecast2](http://icecast.org/) 服务器，以便通过与 Home Assistant 集成的扬声器播放。我们可以在自动化（automation）中使用这个二进制传感器。如果你不想在噪音传感器触发后播放音频，可以忽略 icecast2 的设置。

{% note %}
在 0.38 版本中，我们将二进制传感器的平台名称从 `ffmpeg` 改为 `ffmpeg_noise`。同时所有服务（service）都移到了组件中，并从 `binary_sensor.ffmpeg_xy` 重命名为 `ffmpeg.xy`。
{% endnote %}

在 Raspbian Jessie 上，你可以使用以下命令安装 [FFmpeg](/home-assistant/integrations/ffmpeg) 和 [icecast2](http://icecast.org/) 服务器：

```bash
sudo echo "deb http://ftp.debian.org/debian jessie-backports main" >> /etc/apt/sources.list
sudo apt-get update
sudo apt-get -t jessie-backports install ffmpeg
sudo apt-get install icecast2
```

我们为婴儿监视器设置一个 icecast 挂载点，并更新 `/etc/icecast2/icecast.xml`：

```xml
<mount>
    <mount-name>/babyphone.mp3</mount-name>
    <stream-name>Babyphone</stream-name>

    <username>stream_user</username>
    <password>stream_pw</password>
</mount>
```

现在我们可以将噪音传感器添加到 Home Assistant。我们使用 `duration` 选项将传感器的灵敏度降低到 2 秒（这样就不会因为宝宝的每一声咳嗽都被通知轰炸）。传感器在恢复前应等待 60 秒，这可以防止宝宝哭闹的短暂停歇触发新的警报。

我们可以通过使用 300 Hz 的高通滤波器和 2500 Hz 的低通滤波器来针对人声优化音频流。这会滤除所有非人声的声音，例如背景噪音。如果麦克风音量太低，我们甚至可以添加音量放大器（你可以从 `extra_arguments` 中将其移除）。对于 icecast2，我们将音频流转换为采样率为 16000 的 mp3（这是 Sonos 扬声器的最低要求）。我们使用 `peak` 来设置噪音检测的阈值，其中 0 dB 非常响亮，-100 dB 则很低。

```yaml
binary_sensor:
  - platform: ffmpeg_noise
    input: rtsp://user:pw@my_input/video
    extra_arguments: -filter:a highpass=f=300,lowpass=f=2500,volume=volume=2 -codec:a libmp3lame -ar 16000
    output: -f mp3 icecast://stream_user:stream_pw@127.0.0.1:8000/babyphone.mp3
    initial_state: false
    duration: 2
    reset: 60
    peak: -32
```

我们使用 `initial_state` 选项来防止 FFmpeg 进程随 Home Assistant 一起启动，只在需要时才启动。我们使用一个 `input_boolean` 通过以下自动化来控制 FFmpeg 服务的状态。

```yaml
input_boolean:
  babyphone:
    name: babyphone
    initial: off

automation:
 - alias: "Babyphone on"
   trigger:
     platform: state
     entity_id: input_boolean.babyphone
     from: "off"
     to: "on"
   action:
     service: ffmpeg.start
     target:
       entity_id: binary_sensor.ffmpeg_noise

 - alias: "Babyphone off"
   trigger:
     platform: state
     entity_id: input_boolean.babyphone
     from: "on"
     to: "off"
   action:
     service: ffmpeg.stop
     target:
       entity_id: binary_sensor.ffmpeg_noise
```

### 触发警报

现在我们可以做很多事情了。下面是一个简单的自动化示例，使用 Sonos 扬声器应该可以实现。

```yaml
automation:
 - alias: "Babyphone alarm on"
   trigger:
     platform: state
     entity_id: binary_sensor.ffmpeg_noise
     from: "off"
     to: "on"
   action:
    - service: media_player.sonos_snapshot
      target:
        entity_id: media_player.bedroom
    - service: media_player.sonos_unjoin
      target:
        entity_id: media_player.bedroom
    - service: media_player.volume_set
      target:
        entity_id: media_player.bedroom
      data:
        volume_level: 0.4
    - service: media_player.play_media
      target:
        entity_id: media_player.bedroom
      data:
        media_content_type: "music"
        media_content_id: http://my_ip_icecast:8000/babyphone.mp3
    - service: light.turn_on:
      target:
        entity_id:
       - light.floor
       - light.bedroom
      data:
        brightness: 150

 - alias: "Babyphone alarm off"
   trigger:
     platform: state
     entity_id: binary_sensor.ffmpeg_noise
     from: "on"
     to: "off"
   action:
    - service: media_player.sonos_restore
      target:
        entity_id: media_player.bedroom
    - service: light.turn_off:
      target:
        entity_id:
         - light.floor
         - light.bedroom
```

### 致谢

特别感谢 [arsaboo](https://github.com/arsaboo) 协助撰写这篇博文。
