---
description: 通过 Home Assistant 与 HDMI-CEC 交互的说明。
ha_release: 0.23
ha_domain: hdmi_cec
---

**HDMI-CEC** {% term integration %} 提供了一些动作（action），可用于选择活动设备、打开所有设备电源、将所有设备设为待机，并为 HDMI 设备创建开关实体（entity）。设备在配置文件中通过关联 HDMI 端口号和设备名称来定义。也支持提供更多 HDMI 端口的已连接设备，例如回音壁和 AV 功放。设备列表是从启用了 CEC 的 Home Assistant 设备的角度列出的。任何已连接的设备都可以列出，无论其是否支持 CEC。理想情况下，设备上的 HDMI 端口号应与 CEC 物理地址正确对应。如果不对应，请使用 `cec-client`（`libcec` 软件包的一部分）监听 CEC 总线上的流量，以发现正确的编号。

## CEC 设置

### Home Assistant OS

要测试 HDMI-CEC 在你的 Home Assistant OS 安装上是否可用，你可以使用官方的 CEC Scanner 应用（以前称为 CEC Scanner 加载项）。运行此应用以查看你的硬件是否具有 HDMI-CEC 功能以及连接了哪些设备。不要让此应用**开机自启**，因为它会干扰该集成。要关闭**开机自启**，请参阅[更改应用的选项](/home-assistant/common-tasks/os/apps/#changing-the-options-of-an-app)。

运行 CEC Scanner 应用后，你可以使用扫描结果信息来配置该集成。

### 适配器

运行 Home Assistant 的计算机必须支持 CEC，并且当然要通过 HDMI 连接到同样支持 CEC 的设备。如有需要，你可以购买 [USB CEC 适配器](https://www.pulse-eight.com/p/104/usb-hdmi-cec-adapter)来添加支持。请注意，所有 Raspberry Pi 型号都原生支持 CEC。

### libcec

本节仅适用于在 Python 虚拟环境中使用 Home Assistant Core 的用户。

必须安装 [libcec](https://github.com/Pulse-Eight/libcec) 此集成才能工作。请按照链接中提供的适用于你环境的安装说明进行操作。`libcec` 默认将 Python 3 绑定作为系统 Python 模块安装。如果你在 [Python 虚拟环境](/home-assistant/docs/installation/virtualenv/)中运行 Home Assistant，请确保它可以访问系统模块，方法是通过符号链接或使用 `--system-site-packages` 标志。

#### 符号链接到虚拟环境

创建指向包含 _cec.so 文件的 `cec` 安装目录的符号链接。请记住，不同的安装方法会导致 cec 位于不同的位置。

```bash
ln -s /path/to/your/installation/of/cec.py /path/to/your/venv/lib/python*/site-packages
ln -s /path/to/your/installation/of/_cec.so /path/to/your/venv/lib/python*/site-packages

```

##### 符号链接示例

对于 [Raspberry Pi 手动安装](/home-assistant/installation/raspberrypi)的默认虚拟环境，命令如下。

```bash
ln -s /usr/local/lib/python*/dist-packages/cec.py /srv/homeassistant/lib/python*/site-packages
ln -s /usr/local/lib/python*/dist-packages/_cec.so /srv/homeassistant/lib/python*/site-packages
```

{% note %}
如果在符号链接并将 `hdmi_cec:` 添加到配置后，你在日志中看到以下错误，
`* failed to open vchiq instance`，你还需要将运行 Home Assistant 的用户账户添加到 `video` 组。要将 Home Assistant 用户账户添加到 `video` 组，请运行以下命令。`$ usermod -a -G video <hass_user_account>`
{% endnote %}

## 测试你的安装

- 登录到 Raspberry Pi

```bash
ssh pi@your_raspberry_pi_ip
```

- 在命令行中输入：

```bash
echo scan | cec-client -s -d 1
```

注意：要使用此命令，你必须安装 cec-utils 软件包。在基于 Debian 的系统上应为：```sudo apt install cec-utils```

- 这将为你提供总线上设备的列表

```bash
opening a connection to the CEC adapter...
requesting CEC bus information ...
CEC bus information
===================
device #4: Playback 1
address:       3.0.0.0
active source: no
vendor:        Sony
osd string:    BD
CEC version:   1.4
power status:  on
language:      ???
```

{% note %}
上方的 `address:` 条目将用于配置 Home Assistant，此地址在下方表示为 3: BlueRay 播放器。
{% endnote %}

## 配置示例

在以下示例中，一台运行 Home Assistant 的 Pi Zero 连接到电视的 HDMI 端口 1。HDMI 端口 2 连接到一台 AV 功放。三台设备连接到 AV 功放的 HDMI 端口 1 至 3。

你可以使用直接将设备名称映射到物理地址的方式

```yaml
hdmi_cec:
  devices:
    TV: 0.0.0.0
    Pi Zero: 1.0.0.0
    Fire TV Stick: 2.1.0.0
    Chromecast: 2.2.0.0
    Another Device: 2.3.0.0
    BlueRay player: 3.0.0.0
```

或端口映射树：

```yaml
hdmi_cec:
  devices:
    1: Pi Zero
    2:
      1: Fire TV Stick
      2: Chromecast
      3: Another Device
    3: BlueRay player
```

只能选择一种方案。无法混合使用这两种方式。

配置中可以使用的另一个选项是 `platform`，它指定 HDMI 设备的默认平台。支持 "switch" 和 "media_player"。默认为 Switch。

```yaml
hdmi_cec:
  platform: media_player
```

然后你可以在自定义中为各个设备设置单独的平台：

```yaml
hdmi_cec:
  types:
    hdmi_cec.hdmi_5: media_player
```

最后一个选项是 `host`。PyCEC 支持通过 TCP 桥接 CEC 命令。当你在具有 HDMI 端口的机器上启动 pyCEC（`python -m pycec`）时，你可以在另一台机器上运行 Home Assistant，并通过 TCP 连接到 CEC。指定 pyCEC 服务器的 TCP 地址：

```yaml
hdmi_cec:
  host: 192.168.1.3
```

{% include integrations/actions.md %}

## 实用参考

- [CEC 概述](https://kwikwai.com/knowledge-base/the-hdmi-cec-bus/)
- [CEC-o-matic](https://www.cec-o-matic.com/)
