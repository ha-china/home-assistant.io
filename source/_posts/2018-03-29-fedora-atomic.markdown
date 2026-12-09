---
title: "在 Home Assistant 中使用 Fedora Atomic"
description: "在 Fedora Atomic 主机上运行 Home Assistant。"
date: 2018-03-29 22:00:00
date_formatted: "March 29, 2018"
author: Fabian Affolter
author_twitter: fabaff
categories: Announcements
og_image: /images/blog/2018-03-fedora-atomic/social.png
---


黑客空间 [Eastermundigen](http://www.eastermundigen.ch/) 经常是我测试 Home Assistant 相关主题的现实世界游乐场，这些主题有时更属于工业自动化领域，而不是家庭环境。此外，它还让我能接触到一些我没有的设备，比如 3D 打印机、激光切割机、智能插线板等等。过去，那里的本地 Home Assistant 实例运行在一台旧的 [CubieBoard2](http://cubieboard.org/) 上，系统是 [Fedora ARM](https://arm.fedoraproject.org/)。它是 24/7 全天候运行的几台系统之一。为了降低电费，我们决定将物理系统整合为仅两台：一台用于存储，另一台用于所有其他服务。

<!--more-->

这篇博文包含了此设置的详细信息，可能对其他人也有用。我们的新系统运行来自 [Project Atomic](http://www.projectatomic.io) 的 Fedora 27。我们不会介绍 Atomic 主机的安装以及 Project Atomic 本身的细节。更多详情，请参阅 [Benjamin Affolter](https://twitter.com/bliemli) 的[博文](https://www.puzzle.ch/blog/articles/2017/09/28/atomic-host-basic-setup-and-usage)，其中也涵盖了一些基础知识。

Atomic 主机的安装过程与 Fedora Server 或 Fedora Workstation 基本相同。可以创建一个 Live USB 设备，或者使用 PXE 来启动安装。例如，启动 iPXE 并链式加载 [netboot.yxz](https://netboot.xyz/)，使用 `chain --autofree https://boot.netboot.xyz`。然后让 `anaconda` 引导你完成设置。

首次启动后，复制 SSH 密钥，使用 `visudo` 添加用户，并执行新系统的常规步骤。我们只允许使用密钥进行 SSH 登录，强制使用 `sudo`，需要特殊的网络设置以及其他一些配置。不过这些配置对于本地网络中的设置来说并不重要。

如果系统已经启动并运行，请检查你是否使用的是最新版本。

```bash
$ sudo atomic host status
State: idle; auto updates disabled
Deployments:
● ostree://fedora-atomic:fedora/27/x86_64/atomic-host
                   Version: 27.100 (2018-03-13 17:19:44)
                    Commit: 326f62b93a5cc836c97d31e73a71b6b6b6955c0f225f7651b52a693718e6aa91
              GPGSignature: Valid signature by 860E19B0AFA800A1751881A6F55E7430F5282EE4
```

当前版本是 27.100，最新版本是 27.105。那么，让我们更新主机并重启。

```bash
sudo atomic host upgrade
sudo systemctl reboot
```

你还可以看到 Docker 已经在运行了，无需安装。

```bash
$ sudo systemctl status docker
● docker.service - Docker Application Container Engine
   Loaded: loaded (/usr/lib/systemd/system/docker.service; enabled; vendor preset: disabled)
   Active: active (running) since Thu 2018-03-28 15:44:04 CEST; 35min ago
...
```

接下来我们将介绍它如何用于 Home Assistant 和 [Mosquitto](https://mosquitto.org/)。对于小型设置来说，使用 [kubernetes](https://kubernetes.io) 似乎有点大材小用。因此，我们决定坚持使用 `systemd`。

我们可以使用命令行工具 [`atomic`](http://www.projectatomic.io/docs/usr-bin-atomic/) 代替 `docker` 来执行许多任务。下载容器的镜像。我们从 [Docker Hub](https://hub.docker.com/) 拉取镜像，因此需要添加要使用的镜像仓库。

```bash
sudo atomic install docker.io/​homeassistant/home-assistant
sudo atomic install docker.io/eclipse-mosquitto
```

两个容器都需要额外的目录用于持久化存储。

```bash
sudo mkdir -p /opt/home-assistant
sudo mkdir -p /opt/mosquitto/{config,data,log}
```

我们需要一份 `mosquitto.conf` 的副本，以便稍后运行 Mosquitto：

```bash
sudo curl -o /opt/mosquitto/config/mosquitto.conf \
  https://raw.githubusercontent.com/eclipse/mosquitto/master/mosquitto.conf
```

为了管理容器，我们为 [Home Assistant](https://hub.docker.com/r/homeassistant/home-assistant/) 和 [Mosquitto](https://hub.docker.com/_/eclipse-mosquitto/) 容器创建了服务单元文件。对于 Home Assistant 和 Mosquitto，文件可以如下面的示例所示。关于 `ExecStart` 行的更多细节，请参阅关于 [Docker](/home-assistant/docs/installation/docker/) 设置的文档。Home Assistant 的文件如下：

```bash
$ su
# cat <<'EOF' >> /etc/systemd/system/home-assistant.service
[Unit]
Description=Home Assistant
Requires=docker.service
Wants=docker.service
After=docker.service
 
[Service]
Restart=on-failure
RestartSec=10
ExecStart=/usr/bin/docker run --rm --name %p -v /opt/home-assistant:/config:Z -v /etc/localtime:/etc/localtime:ro --network host homeassistant/home-assistant
ExecStop=-/usr/bin/docker stop -t 30 %p
 
[Install]
WantedBy=multi-user.target
EOF
```

Mosquitto 的文件如下。

```bash
# cat <<'EOF' >> /etc/systemd/system/mosquitto.service
[Unit]
Description=Mosquitto MQTT docker container
Requires=docker.service
Wants=docker.service
After=docker.service

[Service]
Restart=on-failure
RestartSec=10
ExecStart=/usr/bin/docker run --name %p -v mosquitto.conf:/opt/mosquitto/config/mosquitto.conf -v /opt/mosquitto/data:/opt/mosquitto/data -v /opt/mosquitto/log:/mosquitto/log -p 1883:1883 -p 9001:9001 eclipse-mosquitto
ExecStop=/usr/bin/docker stop -t 2 %p
ExecStopPost=/usr/bin/docker rm -f %p

[Install]
WantedBy=multi-user.target
EOF
```

退出，不再以 `root` 身份操作。

```bash
# exit
```

重新加载 `systemd`，使其感知新的配置。

```bash
sudo systemctl daemon-reload
```

现在，两个容器都可以通过 `systemctl` 进行控制了。

```bash
sudo systemctl enable home-assistant.service --now
sudo systemctl enable mosquitto.service --now
```

使用 `$ sudo systemctl status [name].service` 检查是否有错误以及服务是否正在运行。

部署 [NGINX](https://nginx.org/en/) 作为静态内容的 Web 服务器，以及 [grafana](https://grafana.com/) 和 [InfluxBD](https://www.influxdata.com/)，其方式与 Home Assistant 和 Mosquitto 相同。要正确设置 [traefik](https://traefik.io/)，则需要额外的阅读和工作。
