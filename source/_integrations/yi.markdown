---
description: 关于如何将视频流（通过 FFmpeg）作为摄像头集成到 Home Assistant 中的说明。
ha_release: 0.56
ha_domain: yi
---

**Yi Home 摄像头** {% term integration %}（集成）允许您在 Home Assistant 中使用 [Yi Home 摄像头](https://www.yitechnology.com/)。具体来说，此平台支持基于 Hi3518e 芯片组的 Yi Home 摄像头系列，包括：

- Yi Home 17CN / 27US / 47US
- Yi 1080p Home
- Yi Dome
- Yi 1080p Dome

要成功实现此平台，Home Assistant 主机应能够支持多个同时读取。对于每个并发的 Home Assistant 用户，每 10 秒将建立一次与摄像头的连接。这通常不会成为问题。

## 准备设备

### 安装替代固件

要将摄像头与 Home Assistant 集成，必须在设备上安装自定义固件。相关操作说明可以通过 [yi-hack-v3 GitHub 项目](https://github.com/shadow-1/yi-hack-v3) 找到。
如果您使用的是 2019/2020 版本的摄像头，请使用 [yi-hack-MStar GitHub 项目](https://github.com/roleoroleo/yi-hack-MStar) 或 [yi-hack-Allwinner GitHub 项目](https://github.com/roleoroleo/yi-hack-Allwinner)。在这种情况下，请将摄像头配置为 ONVIF，并阅读 wiki 了解更多详情。

安装完成后，请确保您已在设备上启用 FTP 和 Telnet。

{% important %}
目前，自定义固件 0.1.4-beta2 版本是无需额外修改即可支持的最高版本。高于此版本的固件使用 [Pure-FTPd](https://www.pureftpd.org/project/pure-ftpd)，它存在一个导致 FFmpeg 无法正确渲染视频文件的错误。要使用更高版本的固件，您还必须按照[此解决方法](https://github.com/shadow-1/yi-hack-v3/issues/129#issuecomment-361723075)恢复为 ftpd。
{% endimportant %}

{% tip %}
如果您使用的版本高于 0.1.4-beta2，可以通过在 `/home/yi-hack-v4` 目录中创建一个指向 `/tmp` 的符号链接来轻松解决 FTP 问题（目录名称可能因您使用的版本而异）。例如，通过 SSH 访问 Yi 摄像头并输入命令：`ln -s /tmp tmp`。
{% endtip %}

{% important %}
Raspbian 用户：别忘了在您的平台上安装 FFmpeg 支持，否则您将看不到视频。
{% endimportant %}

{% tip %}
一些替代的 Yi 固件启用了实验性的 RTSP 服务器，这将允许您通过其他 Home Assistant 摄像头平台连接到您的摄像头。但是，此 RTSP 服务器会导致无法使用非常实用的 Yi Home 应用。为了同时保持与 Home Assistant 的兼容性_以及_原生应用的使用，此平台通过 FTP 获取视频。
{% endtip %}

### 修改 FTP 密码

安装自定义固件后，必须为 FTP 服务器添加密码。操作步骤如下：

1. 通过 Telnet 连接到您的摄像头：`telnet <IP ADDRESS>`。
2. 用户名输入 `root`，密码输入 `<blank>`。
3. 输入 `passwd` 并按 `<Enter>`。
4. 两次输入您的新密码。
5. 退出 Telnet。

## 配置平台

要启用此平台，请在您的`configuration.yaml`文件中添加以下行：

```yaml
camera:
  - platform: yi
    name: Camera
    host: "192.168.1.100"
    password: my_password_123
```

{% configuration %}
name:
  description: 摄像头的易于识别的名称。
  required: true
  type: string
host:
  description: 摄像头的 IP 地址或主机名。
  required: true
  type: string
password:
  description: 摄像头上运行的 FTP 服务器的密码。可以是任意字符串，因为当前固件不允许设置 FTP 密码。
  required: true
  type: string
path:
  description: 原始 MP4 文件的路径。
  required: false
  type: string
  default: /media/mmcblk0p1/record
username:
  description: 可以访问 FTP 服务器的用户。
  required: false
  type: string
  default: root
ffmpeg_arguments:
  description: 传递给 `ffmpeg` 的额外选项（例如，图像质量或视频滤镜选项）。
  required: false
  type: string
{% endconfiguration %}

## 图像质量

[`ffmpeg` 摄像头](/home-assistant/integrations/camera.ffmpeg/)支持的任何选项都可以通过 `ffmpeg_arguments` 配置参数使用。

一个特别有用的调整与视频大小有关。由于 Yi 视频文件相当大（尤其是在 1080p 摄像头上），以下配置可以将它们缩小到易于管理的大小：

```yaml
camera:
  - platform: yi
    name: My Camera
    host: "192.168.1.100"
    password: my_password_123
    path: /home/camera/feed
    ffmpeg_arguments: "-vf scale=800:450"
```
