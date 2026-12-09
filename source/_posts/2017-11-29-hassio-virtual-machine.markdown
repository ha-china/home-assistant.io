---
title: "在虚拟机上安装 Hass.io"
description: "关于在 x86_64 硬件上以虚拟化方式使用 Hass.io 的操作指南。"
date: 2017-11-29 06:00:00 +0000
date_formatted: "November 29, 2017"
author: Fabian Affolter
author_twitter: fabaff
categories: How-To
og_image: /images/blog/2017-11-hassio-virtual/social.png
---


Raspberry Pi 系列和 Intel NUC 的镜像是开始使用 [Hass.io](/home-assistant/getting-started) 的简便方式。如果只是想测试一下，或者你已经有一台正在运行虚拟机的主机，那么可以使用 [**Hass.io 安装程序**](/home-assistant/installation/) 在虚拟化环境中运行 Hass.io。在本指南中，宿主机是一台支持 [libvirt](https://libvirt.org/) 的 Fedora 27 系统，客户机将运行 Debian 9。Hass.io 将安装在客户机上。

<!--more-->

假设你已经设置好了 `libvirtd`。你可能还需要额外安装 `virt-builder` 和 `virt-viewer`。

```bash
sudo dnf -y install libguestfs-tools-c virt-install virt-viewer
```

我们将创建一台运行 Debian 9、带有 10 GB QCOW 格式磁盘镜像的虚拟机。如果你想使用其他系统，可以使用 `$ virt-builder --list` 查看有哪些可用的操作系统。

```bash
$ sudo virt-builder debian-9 \
    --output /var/lib/libvirt/images/hassio.img \
    --format qcow2 \
    --size 10G \
    --root-password password:test123 \
    --hostname hassio \
    --firstboot-command "dpkg-reconfigure openssh-server"
[...]
[ 147.6] Finishing off
                   Output file: /var/lib/libvirt/images/hassio.img
                   Output size: 10.0G
                 Output format: qcow2
            Total usable space: 9.3G
                    Free space: 8.1G (87%)
```

现在，我们将新虚拟机注册到 `libvirtd`。如果出现操作系统未知的错误，可以使用 `$ osinfo-query os` 获取与 `--os-variant` 配合使用的名称。虚拟机通过连接到网桥 `bridge0` 来访问。

```bash
$ sudo virt-install --name hassio --import --ram 1024 \
     --os-variant debian9 -w bridge=bridge0 \
     --autostart --disk /var/lib/libvirt/images/hassio.img
```

<p class='img'>
  <img src='/home-assistant/images/blog/2017-11-hassio-virtual/virtual-machine-manager.png' />
  Virtual Machine Manager 中的 Hass.io 虚拟机
</p>

根据个人偏好，你可以使用 Virtual Machine Manager（`virt-manager`）或 `virsh` 来管理创建的虚拟机。登录后，使用 `# useradd ha` 创建一个用户，并使用 `# passwd ha` 设置密码。我们需要这个用户来通过 SSH 连接到虚拟机。

使用设置的密码以 `ha` 身份登录。如果你使用的是 `libvirtd` 的默认网络，那么 DHCP 范围定义在 `/var/lib/libvirt/dnsmasq/default.conf` 中。在本指南中，虚拟机的地址是 192.168.0.109。

```bash
$ ssh ha@192.168.0.109
ha@192.168.0.109's password: 
Linux hassio 4.9.0-3-amd64 #1 SMP Debian 4.9.30-2+deb9u3 (2017-08-06) x86_64
[...]
$ 
```

切换到 `root` 用户后安装所需的依赖。

```bash
$ su
Password: 
root@hassio:/home/ha# 
root@hassio:/home/ha# apt-get update
root@hassio:/home/ha# apt-get install bash socat jq curl avahi-daemon \
    apt-transport-https ca-certificates
```

我们希望使用最新版本的 Docker。这需要一些额外的设置步骤，因为与其他发行版相比，Debian 的软件包更新较慢。

```bash
root@hassio:/home/ha# wget https://download.docker.com/linux/debian/gpg 
root@hassio:/home/ha# apt-key add gpg
OK
root@hassio:/home/ha# echo "deb [arch=amd64] https://download.docker.com/linux/debian $(lsb_release -cs) stable" | tee -a /etc/apt/sources.list.d/docker.list
root@hassio:/home/ha# apt-get update
```

现在，就可以安装最新版本的 [Docker](https://www.docker.com/) 了。

```bash
root@hassio:/home/ha# apt-get -y install docker-ce
```

启动 `docker` 并将其设置为开机自启。

```bash
root@hassio:/home/ha# systemctl start docker && systemctl enable docker
```

一个[安装脚本](https://github.com/home-assistant/hassio-build/tree/master/install#install-hassio)会负责完成所有组件的设置。

```bash
root@hassio:/home/ha# curl -sL https://raw.githubusercontent.com/home-assistant/hassio-build/master/install/hassio_install | bash -
[INFO] Install supervisor docker
[INFO] Install generic HostControl
[INFO] Install startup scripts
[INFO] Init systemd
Created symlink /etc/systemd/system/multi-user.target.wants/hassio-supervisor.service → /etc/systemd/system/hassio-supervisor.service.
[INFO] Start services
```

完成后，会出现两个新的容器。

```bash
root@hassio:/home/ha# docker ps
CONTAINER ID        IMAGE                                    COMMAND                  CREATED             STATUS              PORTS               NAMES
ada5bbfc74f0        homeassistant/qemux86-64-homeassistant   "/usr/bin/entry.sh..."   4 minutes ago       Up 4 minutes                            homeassistant
5954ac452ffc        homeassistant/amd64-hassio-supervisor    "/usr/bin/entry.sh..."   7 minutes ago       Up 7 minutes                            hassio_supervisor
```

连接到包含 Home Assistant 的容器后，你将看到日志输出。

```bash
root@hassio:/home/ha# docker attach --sig-proxy=false ada5bbfc74f0
2017-11-28 19:24:30 INFO (MainThread) [homeassistant.core] Bus:Handling <Event state_changed[L]: entity_id=sun.sun, old_state=<state sun.sun=below_horizon; next_dawn=2017-11-29T06:17:58+00:00,...
```

要了解容器的更多细节，可以使用 `inspect`。

```bash
root@hassio:/home/ha# docker inspect bb32b525d1ad
[...]
            "OnBuild": null,
            "Labels": {
                "io.hass.arch": "amd64",
                "io.hass.machine": "qemux86-64",
                "io.hass.type": "homeassistant",
                "io.hass.version": "0.58.1"
            }
[...]
```

Hass.io 现在已经就绪。前端界面可通过 [http://192.168.0.109:8123](http://192.168.0.109:8123) 访问。没错，这个 IP 地址就是客户机的地址。

<p class='img'>
  <img src='/home-assistant/images/blog/2017-11-hassio-virtual/hassio.png' />
  Hass.io 概览
</p>

请记住，这种方式存在一些限制。并非所有[加载项（add-on）](/home-assistant/addons/)都能正常工作，而且由于硬件并不存在，有些加载项使用起来也没有意义。例如，请使用 [SSH 社区加载项](https://github.com/hassio-addons/addon-ssh)而不是默认的 [SSH 加载项](/home-assistant/addons/ssh/)。
