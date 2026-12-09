---
title: "使用 Docker 搭建 InfluxDB 和 Grafana"
description: "使用本教程在 Docker 容器中搭建 InfluxDB 和 Grafana，并将其与 Home Assistant 配合使用。"
date: 2017-04-25 08:04:05 +0000
date_formatted: "April 25, 2017"
author: Alok Saboo
author_twitter: alokrsaboo
categories: How-To
og_image: /images/blog/2017-04-influxdb-grafana/influxdb-grafana-ha.png
---

Home Assistant 会收集大量的（时间序列）数据，非常适合用来绘制精美的图表。虽然[历史](/home-assistant/integrations/history/)组件已经提供了一些不错的图表，但我相信你一定一直想要那些精美的 [Grafana](https://grafana.com/) 图表。然而问题在于，我们大多数人用来运行 Home Assistant 的低功耗设备（如 Raspberry Pi）并不太适合执行这类操作。

与其在 Raspberry Pi 或其他系统上运行 [InfluxDB](https://www.influxdata.com/) 和 Grafana，并经历[分别安装这两个工具的经典方法](/home-assistant/blog/2015/12/07/influxdb-and-grafana/)，你可以在另一台机器上的 Docker 容器中运行它们。在本教程中，我使用的是 Synology NAS，但这些步骤应该也适用于其他可以运行 Docker 的设备。只需按照以下步骤操作：

1.	通过 SSH 连接到你的 NAS。如果遇到权限错误，可能需要运行 `sudo su`。
2.	使用以下命令下载 [docker-statsd-influxdb-grafana]( https://hub.docker.com/r/samuelebistoletti/docker-statsd-influxdb-grafana/) 镜像：
`docker pull samuelebistoletti/docker-statsd-influxdb-grafana`
3.	首次启动时，运行以下命令来启动容器：
    ```bash
    docker run -d \
      --name docker-statsd-influxdb-grafana \
      -p 3003:3003 \
      -p 3004:8083 \
      -p 8086:8086 \
      -p 22022:22 \
      -p 8125:8125/udp \
      samuelebistoletti/docker-statsd-influxdb-grafana:latest
    ```
4.	此时镜像应该已经在运行，InfluxDB 和 Grafana 也应该已经启动并运行了。
5.	你可以通过 http://NAS_IP_ADDRESS:3004/ 访问 InfluxDB，通过 http://NAS_IP_ADDRESS:3003/ 访问 Grafana。
6.	导航到 http://NAS_IP_ADDRESS:3004/，使用命令 `CREATE DATABASE home_assistant` 创建数据库 `home_assistant`。
    <p class='img'>
      <img src='/home-assistant/images/blog/2017-04-influxdb-grafana/create_HA_database.png' />
    </p>
7.	现在，你需要配置 Home Assistant 以使用 InfluxDB。由于我们没有为数据库添加任何用户名/密码，只需在 configuration.yaml 中添加以下内容（将 IP 地址替换为运行 Docker 的设备的 IP 地址），然后重启 Home Assistant 即可完成 InfluxDB 的设置（你需要根据自己的偏好进行微调）：
    ```yaml
    influxdb:
      host: 192.168.2.113
    ```
8.	接下来，我们需要配置 Grafana 以使用 InfluxDB。导航到 http://NAS_IP_ADDRESS:3003/ 访问 Grafana（使用用户名和密码 `root` 登录），并添加你的第一个数据源。以下是配置 Grafana 使用 InfluxDB 数据库的方法。请注意，192.168.2.113 是我的 NAS 的 IP 地址。
    <p class='img'>
      <img src='/home-assistant/images/blog/2017-04-influxdb-grafana/add_data_source.png' />
    </p>
9.	如果一切配置正确，你应该会看到 `Data source is working`。
10.	完成所有配置后，你就可以开始享受有趣的部分了。你可以创建任意数量的仪表盘（dashboard），然后将它们导入 Home Assistant。
11.	要在 HA 中添加 Grafana 仪表盘，请使用以下配置：
    ```yaml
    panel_iframe:
      router:
        title: "Temperature"
        url: "http://192.168.2.113:3003/dashboard/db/temperature?edit&tab=time%20range"
    ```
    该 URL 可以通过点击仪表盘上的 Share Dashboard 链接获取：
    <p class='img'>
      <img src='/home-assistant/images/blog/2017-04-influxdb-grafana/share_dashboard.png' />
    </p>
