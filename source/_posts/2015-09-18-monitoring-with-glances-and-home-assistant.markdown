---
title: "使用 Glances 进行远程监控"
description: "本文介绍使用 Home Assistant 监控远程主机的设置。"
date: 2015-09-18 11:00:00 +0200
date_formatted: "September 18, 2015"
author: Fabian Affolter
categories: How-To
og_image: /images/supported_brands/glances.png
---

<img src='/home-assistant/images/supported_brands/glances.png' style='border:none; box-shadow: none; float: right;' height='80' />
受一个[功能请求](https://github.com/home-assistant/home-assistant/issues/310)启发，我开始研究可用于监控远程主机的现有方案。该功能请求希望在 Home Assistant 前端以类似 [systemmonitor](/home-assistant/integrations/systemmonitor) 传感器为本地系统显示系统信息的方式来显示系统信息。过了一段时间，我开始认为，对于没有完整系统监控设置的小型家庭网络来说，这会是一个不错的补充。

<!--more-->

基本问题在于从远程主机获取数据。从 systemmonitor 传感器所使用的 [psutil](https://pypi.python.org/pypi/psutil) 出发，一个可能的解决方案近在咫尺，它叫做 [Glances](https://github.com/nicolargo/glances)。Glances 具有一个不错的基于 curses 的界面，以及一个 [RESTful API](https://github.com/nicolargo/glances/wiki/The-Glances-RESTFULL-JSON-API)。

[Glances 传感器](/home-assistant/integrations/glances) 传感器使用该 API 获取所有所需数据。

本文在应被监控的主机上使用默认的 Fedora 22 Workstation 安装。事实上，只要 Glances 可用，系统是本地还是远程都无关紧要。经过一些调整，它也应该能在你自己的系统上运行。区别将在于软件包和防火墙管理工具。

首先，除了 Glances 之外，还需要一些额外的软件包，尤其是 [bottle](http://bottlepy.org/docs/dev/index.html) Web 服务器。我猜 Glances 也适用于你的发行版。否则请遵循这些[说明](https://github.com/nicolargo/glances#installation)。

```bash
sudo dnf -y install glances python-bottle
```

在 Fedora 上，防火墙设置很严格。让我们开放 61208 端口，以允许其他主机连接到该端口。如果你只想观察本地机器，则不需要这样做。

```bash
sudo firewall-cmd --permanent --add-port=61208/tcp
sudo firewall-cmd --reload
```

启动 `glances` 并留意输出。

```bash
$ glances -w
Glances web server started on http://0.0.0.0:61208/
```

现在浏览到 http://IP_ADRRESS:61208/。你应该会看到 Glances 的网页视图。

<p class='img'>
  <img src='/home-assistant/images/blog/2015-09-glances/web-glances.png' />
  Glances 网页界面
</p>

另一项检查是访问位于 http://IP_ADRRESS:61208/api/2/mem/used 的 API，并确认以 JSON 响应形式提供了有关内存使用情况的详细信息。如果是这样，你就可以继续了。

```bash
$ curl -X GET http://IP_ADDRESS:61208/api/2/mem/used
{"used": 203943936}
```

将 [glances 传感器](/home-assistant/integrations/glances) 条目添加到你的 `configuration.yaml` 文件中，然后重启 Home Assistant。

```yaml
# Example configuration.yaml entry
  - platform: glances
    name: NAS
    host: IP_ADDRESS
    resources:
      - 'disk_use_percent'
      - 'disk_use'
      - 'disk_free'
```

如果日志文件中没有错误，那么你应该会看到你的新传感器。

<p class='img'>
  <img src='/home-assistant/images/blog/2015-09-glances/sensors.png' />
  Glances 传感器
</p>

[Glances](https://github.com/nicolargo/glances) 有几个可选依赖项，可扩展所提供信息的范围。这意味着可以获取有关 RAID 系统、HDD 温度、IP 地址、传感器等详细信息。请通过你的补充内容创建[拉取请求](https://github.com/home-assistant/home-assistant/pulls)，或者如果你希望在 Home Assistant 前端中看到更多详细信息，请创建一个[功能请求](https://github.com/home-assistant/home-assistant/issues/new)。
