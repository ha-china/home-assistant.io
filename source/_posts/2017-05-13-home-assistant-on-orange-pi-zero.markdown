---
title: "在 Orange Pi Zero 上运行 Home Assistant"
description: "在 Orange Pi Zero 上使用 armbian 安装 Home Assistant。"
date: 2017-05-13 09:00:00
date_formatted: "May 13, 2017"
author: Fabian Affolter
author_twitter: fabaff
categories: How-To
og_image: /images/blog/2017-05-orangepi/social.png
---

这篇博文介绍如何在 [Orange Pi Zero](http://www.orangepi.org/orangepizero/) 上搭建 Home Assistant。就像在 [Raspberry Pi Zero](/home-assistant/blog/2017/05/01/home-assistant-on-raspberry-pi-zero-in-30-minutes/) 上搭建一样，只需几分钟就能得到一个功能齐全、超级便宜（含外壳和电源不到 18 欧元）的 Home Assistant 中心。除了价格之外，使用 Orange Pi Zero 的原因还有它内置的以太网端口以及货源充足。

<p class="img">
  <img src="/home-assistant/images/blog/2017-05-orangepi/orangie-pi-setup.png" />
</p>

<!--more-->

下载 [Armbian](https://www.armbian.com/orange-pi-zero/)，并使用 [balenaEtcher](https://www.balena.io/etcher) 制作 SD 卡。Orange Pi Zero 无法连接显示器，这意味着你需要一个带有 DHCP 服务器的有线网络环境。Orange Pi Zero 启动后，稍等片刻，然后查找它的 IP 地址。主机名是 `orangepizero`。

找到 IP 地址后，使用你的 SSH 客户端连接到 Orange Pi Zero。默认密码是 `1234`。

```bash
$ ssh root@192.168.0.151
[...]
root@192.168.0.151's password: 
You are required to change your password immediately (root enforced)
  ___                               ____  _   _____
 / _ \ _ __ __ _ _ __   __ _  ___  |  _ \(_) |__  /___ _ __ ___
| | | | '__/ _` | '_ \ / _` |/ _ \ | |_) | |   / // _ \ '__/ _ \ 
| |_| | | | (_| | | | | (_| |  __/ |  __/| |  / /|  __/ | | (_) |
 \___/|_|  \__,_|_| |_|\__, |\___| |_|   |_| /____\___|_|  \___/ 
                       |___/                                     

Welcome to ARMBIAN 5.27.170514 nightly Ubuntu 16.04.2 LTS 4.11.0-sun8i
System load:   0.86 0.35 0.13  	Up time:       9 min
Memory usage:  5 % of 496MB  	IP:            192.168.0.151
CPU temp:      39°C
Usage of /:    16% of 7.1G

[ General system configuration: armbian-config ]
New to Armbian? Check the documentation first: https://docs.armbian.com

Changing password for root.
(current) UNIX password: 
Enter new UNIX password: 
Retype new UNIX password: 

You are using Armbian nightly build.

It is provided AS IS with NO WARRANTY and NO END USER SUPPORT.

Creating a new user account. Press <Ctrl-C> to abort

Please provide a username (eg. your forename): ha
Trying to add user ha
perl: warning: Setting locale failed.
perl: warning: Please check that your locale settings:
	LANGUAGE = "en_US.UTF-8",
	LC_ALL = (unset),
	LC_PAPER = "de_CH.UTF-8",
	LC_MONETARY = "de_CH.UTF-8",
	LC_NUMERIC = "de_CH.UTF-8",
	LC_MESSAGES = "en_US.UTF-8",
	LC_MEASUREMENT = "de_CH.UTF-8",
	LC_TIME = "de_CH.UTF-8",
	LANG = "en_US.UTF-8"
    are supported and installed on your system.
perl: warning: Falling back to a fallback locale ("en_US.UTF-8").
Adding user `ha' ...
Adding new group `ha' (1000) ...
Adding new user `ha' (1000) with group `ha' ...
Creating home directory `/home/ha' ...
Copying files from `/etc/skel' ...
Enter new UNIX password: 
Retype new UNIX password: 
passwd: password updated successfully
Changing the user information for ha
Enter the new value, or press ENTER for the default
	Full Name []: homeassistant
	Room Number []: 
	Work Phone []: 
	Home Phone []: 
	Other []: 
Is the information correct? [Y/n] y

Dear homeassistant, your account ha has been created and is sudo enabled.
Please use this account for your daily work from now on.

root@orangepizero:~# 
```
获取软件包的最新信息。

```bash
root@orangepizero:~# apt-get update
Hit:1 http://ports.ubuntu.com xenial InRelease
Get:2 http://ports.ubuntu.com xenial-security InRelease [102 kB]
Hit:3 http://beta.armbian.com xenial InRelease
Get:4 http://ports.ubuntu.com xenial-updates InRelease [102 kB]
Get:5 http://ports.ubuntu.com xenial-backports InRelease [102 kB]
Get:6 http://ports.ubuntu.com xenial-updates/main armhf Packages [479 kB]
Get:7 http://ports.ubuntu.com xenial-updates/universe armhf Packages [419 kB]
Fetched 1205 kB in 7s (158 kB/s)
Reading package lists... Done
```
让我们运行一次升级，确保所有可用的软件包都是最新的。

```bash
root@orangepizero:~# apt-get upgrade
```
现在，我们来安装 Home Assistant 所需的依赖。

```bash
root@orangepizero:~# apt-get install python3-dev python3-pip python3-venv
```

安装 Home Assistant 的这些步骤在[文档](/home-assistant/docs/installation/armbian/)以及 [`venv`](/home-assistant/docs/installation/virtualenv/) 指南中都有描述。切换到已创建的用户 `ha`，并执行其余的安装步骤，以下已精简到最少：

```bash
ha@orangepizero:~$ pyvenv-3.5 homeassistant
ha@orangepizero:~$ cd homeassistant && source bin/activate
(homeassistant) ha@orangepizero:~/homeassistant$ pip3 install --upgrade pip
(homeassistant) ha@orangepizero:~/homeassistant$ pip3 install homeassistant
(homeassistant) ha@orangepizero:~/homeassistant$ hass
```

<p class="img">
  <img src="/home-assistant/images/blog/2017-05-orangepi/orange-pi-running.png" />
</p>
