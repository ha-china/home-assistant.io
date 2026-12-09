---
title: "Home Assistant 与 SSH"
description: "通过安全 shell 隧道访问 Home Assistant。"
date: 2017-11-02 10:00:00 +0200
date_formatted: "November 02, 2017"
author: Fabian Affolter
author_twitter: fabaff
categories: How-To
og_image: /images/blog/2017-11-ssh/social.png
---

大多数系统工程师都非常熟悉 [SSH（Secure shell，安全 shell）](https://en.wikipedia.org/wiki/Secure_Shell)。这个包含服务器端和客户端部分的工具用于以安全的方式访问远程系统。如果您正在运行 Home Assistant 但不想将其暴露给公众，它也能帮到您。在 Linux 系统上，SSH 通常默认可用。如果您使用的是 Windows 安装，则需要一些额外的步骤，此处不作介绍。

在这篇博文中，我们将使用 SSH 的隧道功能来创建一个安全连接，并将 Home Assistant 前端转发到本地系统。

<!--more-->

涉及的各方包括：

- **远程系统**：运行 Home Assistant 的地方，通常在您的家庭网络中。
- **本地系统**：您希望查看前端的地方。

前提条件是您需要允许将 22 端口从路由器转发到网络中运行 Home Assistant 的系统。可能还需要在远程系统上通过 `$ sudo systemctl start sshd` 启用 SSH 守护进程，并调整主机防火墙。如果您正在运行 [Hass.io](/home-assistant/hassio/)，请启用 [SSH Server 加载项](/home-assistant/addons/ssh/)。您还必须拥有一个公共 IP 地址或主机名，这可以通过动态 DNS（例如 [NO-IP](https://www.noip.com/) 或 [DuckDNS](https://www.duckdns.org/)）提供。
在本地系统上，您只需要一个 SSH 客户端，并且需要处于允许 SSH 的网络中。

首先让我们看一下将要使用的命令。使用 `man ssh` 获取更多信息。

```bash
$ ssh -L 8000:localhost:8123 user@[IP_ADDRESS_REMOTE]
      |  |    |         |    |    |
      |  |    |         |    |    |_ IP address or hostname of your router.
      |  |    |         |    |_ Username on the remote system.
      |  |    |         |_ Port where the application is running.
      |  |    |_ We want the frontend on this system.
      |  |_ The port on our local system to use (above 1024).
      |_ We want to do local port forwarding.
```

一个可能的示例如下面的命令所示。

```bash
ssh -L 8000:localhost:8123 ha@192.168.0.11
```

第一次建立连接时，您需要接受指纹。

```bash
The authenticity of host '192.168.0.11 (192.168.0.11)' can't be established.
ECDSA key fingerprint is SHA256:asdf2faasd4gk45454fadr78wfadfasdfeg4vvvsae33.
ECDSA key fingerprint is MD5:44:d4:f7:44:d4:aa:b8:de:ef:09:3e:0d:4e:12:11:09.
Are you sure you want to continue connecting (yes/no)?
Warning: Permanently added '192.168.0.162' (ECDSA) to the list of known hosts.
ha@192.168.0.11's password:
Last login: Fri Oct 27 17:50:09 2017
[ha@home-assistant ~]$
```

现在您可以在本地系统上使用您的前端了：`http://localhost:8000`

需要记住的事项：

- 如果您想从互联网上使用它，您需要一个公共 IP 地址或主机名（动态 DNS 即可）。
- 您需要在路由器上设置端口转发。
- 不要允许 `root` 使用 SSH。在远程系统上设置 `PermitRootLogin no`。
- 您的本地端口必须高于 1024。只有 `root` 才允许转发低于 1024 的特权端口。
- 使用 [SSH 密钥进行身份验证](http://docs.fedoraproject.org//en-US/Fedora/14/html/Deployment_Guide/s2-ssh-configuration-keypairs.html)而不是密码，以避免暴力破解攻击。
