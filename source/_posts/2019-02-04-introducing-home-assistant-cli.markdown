---
title: "Introducing Home Assistant CLI aka. hass-cli"
description: "Interact with Home Assistant on a new level"
date: 2019-02-04 00:01:00
date_formatted: "February 4, 2018"
author: Max Rydahl Andersen
author_twitter: maxandersen
categories: Announcements
---
当我开始使用 Home Assistant（HA）时，我一直缺少一种通过命令行（CLI）与 HA 交互的方式。CLI 可以让你利用自动补全、脚本编写和直接访问的强大功能。

因此，我开始开发 [Home Assistant CLI][github-hass-cli]，这个项目最初由 [Fabian Affolter][@fabaff] 发起。

`hass-cli` 的妙处在于，它使用的 API 与其他 UI 和集成所使用的完全相同，因此它是对 Home Assistant 工具家族的绝佳补充。

上周我们发布了 0.4 版本，它提供了我原本希望在 CLI 中实现的大部分功能。

## 功能亮点：

   - 获取配置信息(`hass-cli config`)
   - 列出、获取、编辑和删除实体的状态（`hass-cli entity`'）
   - 使用相对时间查询历史（'hass-cli entity history'）
   - 列出并运行服务(`hass-cli services`)
   - 在本地和远程执行模板(`hass-cli template`)
   - 控制列、排序等(`hass-cli --columns attr1,attr2 --sort-by attr3`)
   - 为大多数命令和参数提供 Shell 自动补全(`hass-cli completion zsh`)
   - 获取日志(`hass-cli system log`)
   - 运行发现(`hass-cli discover`)
   - 在地图上显示地理位置区域(`hass-cli map`)
   - 直接调用原始 API(`hass-cli raw`)
   - ……以及更多

## 用法

有关 `hass-cli` 的基本介绍，请参阅 [github][github-hass-cli] 上的文档。

## 安装

通过 pip 安装最新的 `homeassistant-cli`：

    $ pip3 install homeassistant-cli

或者如果需要升级，请使用：

    $ pip3 install --upgrade homeassistant-cli

或者如果你喜欢隔离安装，可以使用 [pipsi][pipsi]

    $ pipsi install --python python3 homeassistant-cli

或者如果你喜欢冒险，也可以从[源码][github-hass-cli]构建。

## 自 0.1-0.3 以来的变化

首先，命令经过了清理，变得更加合理/明确。

    $ hass-cli
    ...
    ...
    Commands:
    completion  Output shell completion code for the specified shell (bash or...
    config      Get configuration from a Home Assistant instance.
    discover    Discovery for the local network.
    entity      Get info and operate on entities from Home Assistant.
    event       Interact with events.
    info        Get basic info from Home Assistant.
    map         Print the current location on a map.
    raw         Call the raw API (advanced).
    service     Call and work with services.
    system      System details and operations for Home Assistant.
    template    Render templates on server or locally.

命令不再使用通用术语（例如 get、list），而是变得明确，并带有更多子命令。

最大的变化是，大多数操作默认使用"表格"模式。也就是说，你得到的不再是 yaml 或 json 转储，而是更简洁的视图：

    $ hass-cli entity list winter
    ENTITY                           DESCRIPTION                STATE    
    timer.timer_winter_garden                                   idle     
    group.winter_garden_lights       Winter Garden Lights       off      
    group.winter_garden_motionview   winter garden              off      
    light.winter_garden_light_2      Winter Garden Light 2      off      
    light.winter_garden_light_5      Winter Garden Light 5      off      
    light.winter_garden_light_1      Winter Garden Light 1      off      
    light.winter_garden_light_3      Winter Garden Light 3      off      
    light.winter_garden_light_4      Winter Garden Light 4      off      
    media_player.winter_garden       Winter Garden              paused   
    sensor.lightlevel_winter_garden  Winter Garden Motion       1.0      
    sensor.temperature_winter_garden Winter Garden Temperature  5.0      

除了更好的表格之外，你还可以使用 `--sort-by` 按属性排序，并使用 `--columns` 控制显示哪些属性。

你可以将它们组合起来，进行类似这样的历史查询：

    $ hass-cli --sort-by last_changed entity history \
      --since 50m  light.kitchen_light_1 binary_sensor.presence_kitchen
    ENTITY                          DESCRIPTION      STATE
    binary_sensor.presence_kitchen  Kitchen Motion   off
    light.kitchen_light_1           Kitchen Light 1  on
    binary_sensor.presence_kitchen  Kitchen Motion   on
    binary_sensor.presence_kitchen  Kitchen Motion   off
    light.kitchen_light_1           Kitchen Light 1  off

如果你仍然想获取所有详细信息，可以使用 `-o yaml` 来获取完整细节。

## 常见问题

以下是我们最近几个月看到的几个常见问题：

### 为什么会有人使用这个？

这并不是要移除或与现有的 Home Assistant 访问方式竞争——这是一种访问 Home Assistant 的补充方式。如果你喜欢使用 CLI 及其自动补全的强大功能，你会发现 `hass-cli` 非常棒；如果不喜欢，你更偏好浏览器 UI，那就继续使用它。我们日常交互仍然使用它，但当我们想要快速操作或编写脚本时，`hass-cli` 就非常出色。

### 为什么不直接通过 curl 或类似工具使用 REST API？

你当然可以使用 `curl` 或类似工具直接访问 REST API——这基本上就是 `hass-cli` 在幕后所做的事情。不过 `hass-cli` 有几个优势。首先，你不需要记住确切的命令，`hass-cli` 提供上下文帮助和自动补全，让输入变得非常容易。最后，随着 `hass-cli` 逐渐获得对更强大的 websocket API 的支持，`hass-cli` 将比通过 `curl` 进行"原始"访问更加一致且更易于使用。

### 这是否只适用于 HTTPS 和 hass.io？

不，它适用于*任何*暴露了 REST API 的 Home Assistant——这是默认开启的。简而言之——如果你能用浏览器访问 Home Assistant 并看到 UI，`hass-cli` 也能与之通信并控制它。

因此，http、https、hass.io、非 hass.io 等都受 `hass-cli` 支持。

### 我需要安装 Home Assistant 才能使用它吗？

不需要，`hass-cli` 不要求在你要运行它的计算机上安装 Home Assistant。它应该可以在所有主流操作系统上、任何安装了 Python 3.5 或更高版本的环境中运行。

### 这是否支持客户端生成的证书？

应该支持，但我们尚未验证。如果你愿意帮助我们测试，请使用 `--cert <certificate.pem>` 运行，并在 issue [#66][client-cert-git] 中告诉我们是否有效。

## 下一步

就我个人而言，我想添加的下一个功能是对系统控制命令（如刷新分组、重启等）的更具体支持，以及访问 hass.io 附加组件的功能。另外，还希望能有一种简单的方式接入事件总线（通过 websocket），实时查看正在发生的事情。

你想看到什么功能？

## 反馈

如果你有问题或反馈，可以在这篇博客上留言，使用 [hass-cli 论坛帖子][forum-thread-hasscli]，或者在 [github][github-hass-cli] 上提交 issue 或 pull request。

祝使用愉快！

[Max Rydahl Andersen][@maxandersen]


[pipsi]: https://github.com/mitsuhiko/pipsi
[github-hass-cli]: https://github.com/home-assistant/home-assistant-cli
[github-hass-issues]: https://github.com/home-assistant/home-assistant-cli/issues
[@fabaff]: https://github.com/fabaff
[forum-thread-hasscli]: https://community.home-assistant.io/t/resurrected-feature-home-assistant-cli/84107
[client-cert-git]: https://github.com/home-assistant/home-assistant-cli/issues/66
[@maxandersen]: https://xam.dk/about
