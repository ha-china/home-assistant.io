---
title: "Home Assistant 与 IFTTT 集成"
description: "宣布与 IFTTT 的全新集成，并提供一些入门示例。"
date: 2015-09-13 09:28 -0700
date_formatted: "September 13, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories: How-To Release-Notes
og_image: /images/blog/2015-09-ifttt/og_facebook.png
---

今天我们宣布发布 Home Assistant v0.7.2，其中包含由 [@sfam][github-sfam] 全新提供的与 [IFTTT][ifttt] 集成的支持。IFTTT 代表 If This, Then That，是一项几乎可以与所有现有网络服务集成的网络服务。将 Home Assistant 加入其中，意味着 Home Assistant 可以通过 IFTTT 与所有服务连接。

现在，如果明天是阴天，你可以关闭灌溉系统；或者如果你的烟雾报警器被触发，可以发布推文。

[github-sfam]: https://github.com/sfam
[ifttt]: https://ifttt.com

<p class='img'>
  <img src='/home-assistant/images/blog/2015-09-ifttt/splash.png'>
</p>

前往[设置说明](/home-assistant/integrations/ifttt/)开始使用 IFTTT。点击"阅读更多"按钮查看一些示例配方。

<!--more-->

在以下每个示例中，请确保将 URL 中的 XXX 替换为你正确的主机地址和 API 密码。

## 在不需要时关闭灌溉系统

<p class='img'>
  <img src='/home-assistant/images/blog/2015-09-ifttt/recipe-weather.png' />
</p>

Maker 频道设置：

| 字段 | 值 |
| ----- | ----- |
| URL   |  `http://xxx.xxx.xxx.xxx:8123/api/services/switch/turn_off?api_password=xxxxxxxx`
| METHOD | POST
| CONTENT TYPE | application/json
| BODY | { "entity_id": "switch.irrigation" }

## 在发生重要事件时发布推文

<p class='img'>
  <img src='/home-assistant/images/blog/2015-09-ifttt/recipe-twitter.png' />
</p>

当收到表示烟雾报警器已被触发的 MQTT 消息时，这将发布一条推文。设置 Maker 频道，事件名称为 `HA_FIRE_ALARM`，并设置 Twitter 频道以在 `value1` 中发布消息。

```yaml
# Configuration.yaml entry
automation:
- alias: "Post a tweet when fire alarm is triggered"
  trigger:
    platform: mqtt
    mqtt_topic: home/alarm/fire
    mqtt_payload: "on"

  action:
    service: ifttt.trigger
    data: {"event":"HA_FIRE_ALARM", "value1":"The fire alarm just triggered!"}
```

## 到家时打开灯光

<p class='img'>
  <img src='/home-assistant/images/blog/2015-09-ifttt/recipe-geo.png' />
</p>

Maker 频道设置：

| 字段 | 值 |
| ----- | ----- |
| URL   |  `http://xxx.xxx.xxx.xxx:8123/api/services/light/turn_on?api_password=xxxxxxxx`
| METHOD | POST
| CONTENT TYPE | application/json
| BODY | { "entity_id": "light.kitchen" }

## 当 Home Assistant 收到新的 PR 时闪烁灯光

<p class='img'>
  <img src='/home-assistant/images/blog/2015-09-ifttt/recipe-github.png' />
</p>

Maker 频道设置：

| 字段 | 值 |
| ----- | ----- |
| URL   |  `http://xxx.xxx.xxx.xxx:8123/api/services/light/turn_on?api_password=xxxxxxxx`
| METHOD | POST
| CONTENT TYPE | application/json
| BODY | { "entity_id": "group.all_lights", "flash":"yes" }

## 按下 DO 按钮时触发事件

<p class='img'>
  <img src='/home-assistant/images/blog/2015-09-ifttt/recipe-do.png' />
</p>

Maker 频道设置：

| 字段 | 值 |
| ----- | ----- |
| URL   |  http://xxx.xxx.xxx.xxx:8123/api/events/do_button_pressed?api_password=xxxxxxxx
| METHOD | POST
| CONTENT TYPE | application/json
