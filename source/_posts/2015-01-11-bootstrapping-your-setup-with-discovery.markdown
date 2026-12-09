---
title: "使用发现功能引导你的配置"
description: "Home Assistant 现在可以自动检测并设置你网络中的某些设备。"
date: 2015-01-11 21:49:08 0000
date_formatted: January 11, 2015
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

大多数人不喜欢配置东西。东西就应该开箱即用。实现这一场景正是我们即将介绍的目标：我们全新的发现（discovery）组件。

发现组件会不定期扫描 WiFi 网络中连接的 zeroconf/mDNS 和 uPnP 设备。首次发布主要侧重于搭建正确的架构，能够发现连接到你网络的 Belkin WeMo 开关和 Google Chromecast。发现设备后，它会加载并通知相应的组件，几秒钟内即可投入使用。

大多数设备在被发现后仍需要用户进行某种交互——比如按下某个按钮或进行某种身份验证。这是未来将要解决的挑战。

要启用发现组件，请在你的 `home-assistant.conf` 中添加以下内容：

```conf
[discovery]
```

我们在"添加新平台"页面中新增了一个[发现部分](/home-assistant/developers/add_new_platform/#discovery)，介绍了如何让你的平台可被发现。
