---
title: "流式更新"
description: "前端现在会在打开时收到推送的最新更改。"
date: 2015-02-24 22:41:27 0000
date_formatted: February 24, 2015
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

Home Assistant 学会了一项获取服务器最新信息的新技巧：流式更新。前端不再每 30 秒轮询一次更新，而是保持一个连接打开，并在更改发生后立即收到推送的最新更改。

侧边栏中新增了一个切换开关，用于开启和关闭流式更新。此偏好设置会使用本地存储按浏览器分别保存。该切换开关还会在建立流时出错时给出提示，随后将回退为使用轮询。

<p class='img'><img src='/home-assistant/images/screenshots/streaming-updates.png' /></p>

<!--more-->

流式更新是使用 HTML5 `EventSource` 标签实现的。实现方式非常直接，因为所有重连逻辑都由 event source 标签处理。[服务器端代码](https://github.com/home-assistant/home-assistant/blob/master/homeassistant/integrations/api/__init__.py)只有 50 行，客户端代码为 80 行代码。

服务器上发生的所有事件现在也会发送到浏览器。这会使任何运行该 UI 的浏览器成为 Home Assistant 的完全可用的[从属实例](/home-assistant/developers/architecture/#multiple-connected-instances)。这为完全在客户端运行的 Home Assistant 组件开启了新的可能性。

实现 EventSource 并非没有挑战。以下是必须解决的一些问题：

在 Chrome 中，连接可能会在没有调用任何事件处理器的情况下变为失效。当设备进入待机状态时就会发生这种情况。对于计算机来说这很少见，但对于手机来说却相当常见。通过由服务器发送定期 ping 解决了此问题。当前端在一段时间内没有收到任何通信时，就会认为连接已失效。发送 ping 还将帮助服务器检测断开的连接并清理它们。

我遇到的另一个问题是，Safari 和 Firefox 在连接已打开时不会触发 `open` 事件，而是在收到第一条消息时才触发。为绕过此问题，服务器现在会在连接打开时发送一个 ping。
