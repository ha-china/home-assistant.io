---
title: "InfluxDB 与 Grafana"
date: 2015-12-07 15:15:13 +0100
description: "一份分步指南，介绍如何开始将 Home Assistant 中的数据记录到 InfluxDB，并使用 Grafana 进行可视化。"
date_formatted: "December 07, 2015"
author: Fabian Affolter
categories: How-To
og_image: /images/blog/2015-12-influxdb/grafana-graph.png
---

<img src='/home-assistant/images/supported_brands/influxdb.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 12px;' width='200' /><img src='/home-assistant/images/supported_brands/grafana.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 12px;' width='200' />
[InfluxDB](https://influxdb.com/) 数据库是一种所谓的时间序列数据库，主要用于存储传感器数据和实时分析。

`influxdb` 组件可以将 Home Assistant 中的所有状态变化传输到外部 [InfluxDB](https://influxdb.com/) 数据库。

<!--more-->

第一步是安装 InfluxDB 软件包。如果你使用的不是 Fedora，请查看[安装](https://influxdb.com/docs/v0.9/introduction/installation.html)部分以了解详细信息。

```bash
sudo dnf -y install http://influxdb.s3.amazonaws.com/influxdb-0.9.5.1-1.x86_64.rpm
```

启动 InfluxDB 服务。

```bash
sudo systemctl start influxdb
```

如果一切顺利，那么数据库的 Web 界面应该可以通过 `http://localhost:8083/` 访问。请通过 Web 界面或命令行工具 `influx` 创建一个名为 `home_assistant` 的数据库，以供 Home Assistant 使用。

<p class='img'>
  <img src='/home-assistant/images/blog/2015-12-influxdb/influxdb-frontend.png' />
  InfluxDB Web 前端
</p>

```bash
$ influx
Visit https://enterprise.influxdata.com to register for updates, InfluxDB server management, and monitoring.
Connected to http://localhost:8086 version 0.9.5.1
InfluxDB shell 0.9.5.1
> CREATE DATABASE home_assistant
```

一个可选的步骤是创建用户。如果你选择这样做，请记得在下一步中调整配置（添加 `username` 和 `password`）。

```bash
> CREATE USER "home-assistant" WITH PASSWORD 'password'
```

要在你的安装中使用 `influxdb` 组件，请将以下内容添加到你的 `configuration.yaml` 文件中：

```yaml
influxdb:
  host: 127.0.0.1
```

重启 Home Assistant 后，你应该会看到 InfluxDB 数据库正在被填充。查询数据库的[语言](https://influxdb.com/docs/v0.9/query_language/index.html)类似于 SQL。

```bash
$ influx
[...]
> USE home_assistant
Using database home_assistant
> SELECT * FROM binary_sensor
name: binary_sensor
-------------------
time			domain		entity_id	value
1449496577000000000	binary_sensor	bathroom_door	0
1449496577000000000	binary_sensor	bathroom_window	0
1449496577000000000	binary_sensor	basement_door	0
1449496577000000000	binary_sensor	basement_window	0
1449496684000000000	binary_sensor	bathroom_window	1
[...]
```

[Grafana](http://grafana.org/) 是一个仪表盘，可以从包括 InfluxDB 在内的不同来源创建图表。安装很简单，[Grafana 安装](http://docs.grafana.org/installation/)页面上针对许多不同的配置提供了详细步骤。对于运行 Fedora 的较新系统：

```bash
sudo dnf -y install https://grafanarel.s3.amazonaws.com/builds/grafana-2.5.0-1.x86_64.rpm
```

启动 grafana 服务器。

```bash
sudo systemctl daemon-reload
sudo systemctl start grafana-server
sudo systemctl status grafana-server
```

在 `http://localhost:3000/login` 使用用户名 `admin` 和密码 `admin` 登录。现在按照 [InfluxDB 设置说明](http://docs.grafana.org/datasources/influxdb/)进行操作。

现在你可以开始创建仪表盘和图表了。你有多种选项来从图表中获取数据。下一张图仅展示了温度传感器设置的截图。

<p class='img'>
  <img src='/home-assistant/images/blog/2015-12-influxdb/grafana-settings.png' />
  Grafana 设置
</p>

如果图表没有显示在仪表盘中，你需要调整右上角的时间范围。该图表是针对 Home Assistant 记录的所有状态变化创建的。

<p class='img'>
  <img src='/home-assistant/images/blog/2015-12-influxdb/grafana-graph.png' />
  Grafana 温度图表
</p>
