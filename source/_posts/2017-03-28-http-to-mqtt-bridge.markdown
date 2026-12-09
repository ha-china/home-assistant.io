---
title: "HTTP 到 MQTT 桥接"
description: "如何使用 MQTT 将 IFTTT 与 HA 集成"
date: 2017-03-28 06:00:00 +0000
date_formatted: "March 28, 2017"
author: petkov
categories: How-To
og_image: /images/blog/2017-03-bridge/social.png
---

在观看了 [BRUH Automation](https://youtu.be/087tQ7Ly7f4?t=265) 的视频后，我尝试将 Google Assistant 与我的 Home Assistant 集成，此时便萌生了创建 [HTTP 到 MQTT 桥接](https://github.com/petkov/http_to_mqtt)的想法。目前 [IFTTT](https://ifttt.com/about) 中还没有可用的 MQTT 服务。现有的集成方案使用 [Maker Webhooks](https://ifttt.com/maker_webhooks)，这要求你的 Home Assistant 实例必须可以从公网访问，我认为这会带来一些安全隐患，或者根本无法随时进行设置。

HTTP 到 MQTT 桥接应该可以填补这一空白。其思路是通过 HTTP 请求接收消息，并将它们转发到你的 MQTT 代理（broker），Home Assistant 可以连接到该代理。HTTP 到 MQTT 桥接使用 Node.js 编写，服务器部分使用了 [Express](https://expressjs.com/)，客户端部分使用了 [MQTT.js](https://www.npmjs.com/package/mqtt)。

<!--more-->

该应用可以托管在任何 Node.js 托管平台上。我更喜欢 [Heroku: Cloud Application Platform](https://www.heroku.com/home)，因为它简单易用。

### 将各个部分组合起来

1. 配置 Home Assistant 的 [MQTT 触发器](/home-assistant/docs/automation/trigger/#mqtt-trigger)。
1. 配置 [CloudMQTT](https://www.cloudmqtt.com/)。详情请查看这个[视频教程](https://www.youtube.com/watch?v=VaWdvVVYU3A)。
1. [![Deploy](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/petkov/http_to_mqtt) HTTP 到 MQTT 桥接应用。
1. 将这里提到的[配置变量](https://devcenter.heroku.com/articles/config-vars#setting-up-config-vars-for-a-deployed-application)添加到你的 Heroku 应用中。
  - AUTH_KEY：可以是任意字符串，例如 `912ec803b2ce49e4a541068d495ab570`。
  - MQTT_HOST：你的 MQTT 代理的主机，例如 mqtts://k99.cloudmqtt.com:21234。
  - MQTT_USER：MQTT 用户名
  - MQTT_PASS：MQTT 密码
1. 按照 [BRUH Automation](https://youtu.be/087tQ7Ly7f4?t=265) 视频中描述的方式创建一个 IFTTT applet。
1. 使用以下参数配置 [Maker Webhooks](https://ifttt.com/maker_webhooks) 服务。
  - URL：`https://<app_name>.herokuapp.com/post/`
  - Method：`POST`
  - Content Type：`application/json`
  - Body：`{"topic":"<mqtt_topic>","message":"<mqtt_message>","key":"<AUTH_KEY>"}`

### 订阅最新版本

此外，你还可以让 Heroku 自动将 HTTP 到 MQTT 桥接应用更新到 GitHub 仓库中可用的最新版本。为此，请按照 [Heroku 帮助页面](https://devcenter.heroku.com/articles/github-integration#automatic-deploys)上的说明操作。

### 改善响应时间

在 30 分钟不活动后，Heroku 会将你的应用置于休眠模式。这会导致约 10 秒的响应时间。为了防止 Heroku 将你的应用置于休眠模式，请每 10 分钟 ping 一次它。你可以通过向 http://your_app/keep_alive/ 发送常规 HTTP GET 请求来实现。但要小心，Heroku 的免费额度是每月 550 小时。如果不休眠，你的应用每月只能运行 22 天。此外，`keep_alive` 方法还会发送一条简单的 MQTT 消息，以防止代理也进入休眠。主题和消息可以通过 Heroku 环境变量 `KEEP_ALIVE_TOPIC` 和 `KEEP_ALIVE_MESSAGE` 进行配置，两者默认都设置为 "keep_alive"。

你甚至可以配置 Home Assistant 在白天每 10 分钟 ping 一次 HTTP 到 MQTT 桥接。下面是一个如何做到这一点的示例：

```yaml
rest_command:
  http_to_mqtt_keep_alive:
    url: https://<your_app_address>/keep_alive/
    method: get

automation:
  alias: "HTTP to MQTT keep alive"
  trigger:
    platform: time_pattern
    minutes: "/10"
  condition:
    condition: time
    after: "7:30:00"
    before: "23:59:59"
  action:
    service: rest_command.http_to_mqtt_keep_alive
```

### 致谢

特别感谢 [BRUH Automation](https://www.youtube.com/channel/UCLecVrux63S6aYiErxdiy4w/featured) 的 Ben，他出色的教程启发了我完成这个项目。
