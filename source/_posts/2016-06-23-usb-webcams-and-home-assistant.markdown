---
title: "在 Home Assistant 中使用 USB 摄像头"
description: "一篇关于如何重新利用旧 USB 摄像头并将其集成到 Home Assistant 中的教程。"
date: 2016-06-23 06:00:00 +0000
date_formatted: "June 23, 2016"
author: Fabian Affolter
author_twitter: fabaff
categories: How-To
og_image: /images/blog/2016-06-cranberry/social.png
---

<img src='/home-assistant/images/blog/2016-06-cranberry/motion.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 12px;' width='200' />
在过去的一个月里，我一直在思考将 USB 摄像头集成到 Home Assistant 中的方法。主要原因是这能让这些设备获得第二次生命，并使人们能够以低成本享受视频监控。有一些可选方案，比如 [pygame](http://www.pygame.org/hifi.html) 或 [SimpleCV](http://www.simplecv.org/)，但我从未完成过。借助 [Landrash](https://github.com/Landrash) 开发的[本地文件摄像头平台（Local File camera platform）](/home-assistant/integrations/local_file)和 [motion](http://lavrsen.dk/foswiki/bin/view/Motion/WebHome)，你只需几个非常简单的步骤就能集成一个本地 USB 摄像头。

在这篇博文中，我使用的是安装在 Foxconn nT-330i 上的 Fedora 24（很可能在其他发行版上也能运行）和 Home Assistant 0.22.1，摄像头是一个旧的 [Logitech QuickCam Orbit AF](http://support.logitech.com/en_us/product/quickcam-sphere-af) 和一个 [Logitech HD Webcam C270](http://support.logitech.com/en_us/product/hd-webcam-c270)。作为开始，只使用 QuickCam。暂时不设置多摄像头。

<!--more-->

首先检查你的操作系统是否列出了你的摄像头。

```bash
$ lsusb
[...]
Bus 002 Device 016: ID 046d:08cc Logitech, Inc. Mic (PTZ)
[...]
```

我们要使用的摄像头位于 `/dev/video1`。C270 则在 `/dev/video0` 上。

```bash
$ ls -al /dev/video*
crw-rw----+ 1 root video 81, 0 Jun 23 08:05 /dev/video0
crw-rw----+ 1 root video 81, 1 Jun 23 08:36 /dev/video1
```

我们需要一个额外的软件来处理摄像头。[motion](http://lavrsen.dk/foswiki/bin/view/Motion/WebHome) 能够监控来自 USB 摄像头和网络摄像头的视频信号，进行移动侦测，以及其他一些实用功能，比如保存图片、添加文字或基本的图像处理。请确保你已启用 [RPM Fusion 软件仓库](http://rpmfusion.org/)。

```bash
sudo dnf -y install motion
```

对于我们的设置，需要修改文件 `/etc/motion/motion.conf`。目前最重要的参数是 `videodevice`、`snapshot_interval` 和 `target_dir`。其他设置可以保持默认值。我们将使用设备 `/dev/video1`，设置 30 秒的间隔，并将路径设置为 `/tmp`。

```bash
[...]
###########################################################
# Capture device options
############################################################

# Videodevice to be used for capturing  (default /dev/video0)
# for FreeBSD default is /dev/bktr0
videodevice /dev/video1

[..]
############################################################
# Snapshots (Traditional Periodic Webcam File Output)
############################################################

# Make automated snapshot every N seconds (default: 0 = disabled)
snapshot_interval 30

[...]
############################################################
# Target Directories and filenames For Images And Films
# For the options snapshot_, picture_, movie_ and timelapse_filename
# you can use conversion specifiers
# %Y = year, %m = month, %d = date,
# %H = hour, %M = minute, %S = second,
# %v = event, %q = frame number, %t = thread (camera) number,
# %D = changed pixels, %N = noise level,
# %i and %J = width and height of motion area,
# %K and %L = X and Y coordinates of motion center
# %C = value defined by text_event
# Quotation marks round string are allowed.
############################################################

# Target base directory for pictures and films
# Recommended to use absolute path. (Default: current working directory)
target_dir /tmp

[...]
```

建议你至少调整 `width` 和 `height`，以便从摄像头获得更大的图像。完成后，启动 `motion`。

```bash
$ sudo motion
[0] [NTC] [ALL] conf_load: Processing thread 0 - config file /etc/motion/motion.conf
[0] [ALR] [ALL] conf_cmdparse: Unknown config option "sdl_threadnr"
[0] [NTC] [ALL] motion_startup: Motion 3.3.0 Started
[0] [NTC] [ALL] motion_startup: Logging to file (/var/log/motion.log)
```

你的 `target_dir` 将开始充满来自摄像头的图像。`motion` 会创建一个名为 `lastsnap.jpg` 的符号链接，它始终指向最新的快照。我们将设置[本地文件摄像头平台（Local File camera platform）](/home-assistant/integrations/local_file)来使用这个文件。

```yaml
camera:
  - platform: local_file
    name: Cranberry cam
    file_path: /tmp/lastsnap.jpg
```

<p class='img'>
  <img src='/home-assistant/images/blog/2016-06-cranberry/cam.png' />
  运行中的"Cranberry cam"
</p>

连接了 USB 摄像头的机器也将成为一个网络摄像头服务器，因为 `motion` 内置的 HTTP 服务器默认是启用的。这意味着你可以将 USB 摄像头连接到网络中的另一台机器，在那里运行 `motion`，调整防火墙规则，然后使用 Home Assistant 来显示视频。只需访问 `http://[IP of your webcam host]:8081/` 即可查看视频流。当然，这比使用快照需要更强大的硬件。

在这样的场景中，需要在你的 `configuration.yaml` 文件中配置一个[通用 MJPEG IP 摄像头（Generic MJPEG IP Camera）](/home-assistant/integrations/mjpeg)。

```yaml
camera:
  - platform: mjpeg
    mjpeg_url: http://[IP of your webcam host]:8081
    name: Cranberry Live cam
```

[motion](http://lavrsen.dk/foswiki/bin/view/Motion/WebHome) 是一个强大的工具，而这篇博文只展示了两个非常简单的用例。请查看 `motion` 的[文档](http://www.lavrsen.dk/foswiki/bin/view/Motion/MotionGuide)以发掘它的潜力。
