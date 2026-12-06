---
description: Instructions on how to integrate a video feed (via FFmpeg) as a camera as well as a router within Home Assistant.
ha_release: 0.72
ha_domain: xiaomi
related:
  - docs: /docs/configuration/
    title: configuration.yaml file
---
本节将向您介绍如何将 [Xiaomi 路由器](http://miwifi.com) 或 Xiaomi 摄像头集成到 Home Assistant 中。

## 摄像头

**Xiaomi** 摄像头集成允许您在 Home Assistant 中使用 Xiaomi 摄像头。

### 前提条件

- 要成功实现此集成，Home Assistant 主机应能够同时进行多次读取。
  - 对于每个并发的 Home Assistant 用户，每 10 秒都会与摄像头建立一次连接。这通常不会成为问题。

#### 准备设备

1. 要将摄像头与 Home Assistant 集成，需要在设备上安装自定义固件。
   - 要安装固件，请按照对应型号文档中的步骤操作：
   - [Yi 720p](https://github.com/fritz-smh/yi-hack)
   - [Yi Home 17CN / 27US / 47US / 1080p Home / Dome / 1080p Dome](https://github.com/shadow-1/yi-hack-v3)
   - [较新的 Yi 1080p Home / 1080p Dome](https://github.com/roleoroleo/yi-hack-MStar)
   - [Xiaofang 1080p 摄像头](https://github.com/samtap/fang-hacks)
2. 安装完成后，请确保已启用 FTP。

{% warning %}
目前，自定义固件最高支持的版本为 0.1.4-beta2。高于此版本的固件使用 [Pure-FTPd](https://www.pureftpd.org/project/pure-ftpd)，其存在一个会导致 FFmpeg 无法正确渲染视频文件的错误。
{% endwarning %}

{% important %}
Raspbian 用户：别忘了在您的平台上安装 `ffmpeg` 支持，否则您将无法看到视频。
{% endimportant %}

{% note %}
对于 Yi 720p 和 Xiaofang 摄像头，当 Home Assistant 通过 FTP 读取时，摄像头写入的实时流并不是受支持的格式，因此该平台会获取 1 分钟之前保存的视频。
{% endnote %}

{% tip %}
如果您启用了 RTSP 服务器，则可以通过其他 Home Assistant 摄像头平台连接到您的摄像头。但是，此 RTSP 服务器会使您无法使用非常好用的 Mi Home 应用。为了既保持与 Home Assistant 的兼容性，_又_能使用原生应用，该平台通过 FTP 获取视频。
{% endtip %}

### 配置

要启用摄像头，请将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
camera:
  - platform: xiaomi
    name: Camera
    host: "192.168.1.100"
    model: "yi"
    password: YOUR_PASSWORD
```

{% configuration %}
name:
  description: 便于识别的摄像头名称。
  required: true
  type: string
host:
  description: 摄像头的 IP 地址或主机名。
  required: true
  type: template
model:
  description: Xiaomi 摄像头的型号，目前支持 yi 和 xiaofang。
  required: true
  type: string
password:
  description: 摄像头上 FTP 服务器的密码（见上文），由于当前固件不允许设置 FTP 密码，因此可以是任意字符串。
  required: true
  type: string
path:
  description: 原始 MP4 文件的路径。
  required: false
  type: string
  default: /media/mmcblk0p1/record
username:
  description: 可访问 FTP 服务器的用户。
  required: false
  type: string
  default: root
ffmpeg_arguments:
  description: 传递给 `ffmpeg` 的额外选项。
  required: false
  type: string
{% endconfiguration %}

{% important %}
`path:` 的默认值并不适用于所有摄像头。您可能需要添加该键，并为其指定适用于您设备的确切路径。
{% endimportant %}

### 图像质量

通过 `ffmpeg_arguments` 配置参数，可以使用 [`ffmpeg` 摄像头](/integrations/camera.ffmpeg/) 支持的任何选项。

其中一项特别有用的调整与视频大小有关。由于 Yi 的视频相当大（尤其是在 1080p 摄像头上），以下配置可将它们减小到易于管理的大小：

```yaml
camera:
  - platform: xiaomi
    name: My Camera
    host: "192.168.1.100"
    model: "xiaofang"
    password: YOUR_PASSWORD
    path: /home/camera/feed
    ffmpeg_arguments: "-vf scale=800:450"
```

### 主机名模板

主机名/IP 地址既可以作为值直接提供，也可以从现有的 {% term entity %} 属性中获取。

```yaml
camera:
  - platform: xiaomi
    name: Front Camera
    host: "{{ states.device_tracker.front_camera.attributes.ip }}"
    model: "yi"
    password: 1234
    path: /tmp/sd/record
```

## 路由器

**Xiaomi** 路由器集成通过查看连接到 [Xiaomi](http://miwifi.com) 路由器的设备来提供在家检测功能。

### 配置

要在您的安装中使用 Xiaomi 路由器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: xiaomi
    host: YOUR_ROUTER_IP
    password: YOUR_ADMIN_PASSWORD
```

{% configuration %}
host:
  description: "路由器的 IP 地址，例如 `192.168.0.1`。"
  required: true
  type: string
username:
  description: 管理员用户名。
  required: false
  default: admin
  type: string
password:
  description: 管理员账户的密码。
  required: true
  type: string
{% endconfiguration %}

请参阅[设备追踪集成页面](/integrations/device_tracker/)，了解如何配置要追踪的人员。

### 兼容性测试

要确保您的路由器兼容，请访问 `http://YOUR_ROUTER_IP/api/misystem/devicelist`.
您应该会看到当前连接到路由器的设备列表。

不过，一些用户报告说，即使前面的 URL 无法访问，他们也能够将 Mi Router 3 集成到 Home Assistant 中。例如，一些使用 Mi Router 3 且固件版本为 2.10.46 Stable 的用户已成功集成了他们的路由器，并且可用于测试集成的替代 URL 是 `http://YOUR_ROUTER_IP/cgi-bin/luci/api/misystem/devicelist`. Navigating to this page should show the `{"code":401,"msg":"Invalid token"}` 消息。
