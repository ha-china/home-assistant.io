---
title: "还有一件事……"
description: "Home Assistant Companion for macOS 正式发布。"
date: 2020-09-18 08:00:00
date_formatted: "September 18, 2020"
comments: true
author: Tom Brien
author_twitter: tbrien88
categories: Announcements
og_image: /images/blog/2020-09-18-mac-companion/social.png
---
哇，这个生日周真是精彩纷呈！我们发布了[新的 Supervisor 版本](/home-assistant/blog/2020/09/16/supervisor-joins-the-party)，得益于["What The Heck 月份"](/home-assistant/blog/2020/08/18/the-month-of-what-the-heck/)，还推出了规模最大、最由用户驱动的核心[版本](/home-assistant/blog/2020/09/17/release-115)之一。我们甚至将 [RFID 标签](/home-assistant/blog/2020/09/15/home-assistant-tags)直接带入了 Home Assistant 的核心，但我们还没完！我们还有"One more thing……"

## 推出适用于 macOS 的 Home Assistant Companion

Home Assistant Companion 是一款全新的 Mac 应用程序，可用于控制你的 Home Assistant 实例，将你的 Mac 传感器暴露给 Home Assistant，并接收通知。

与 iOS 应用的许多近期更新一样，我们要感谢 [@zacwest](https://github.com/zacwest)。Zac 将 iOS 应用移植到了 Mac 上，并专门为 Mac 添加了一些出色的新功能。

_如果你是 Windows 用户，别担心，你可以使用出色的 [IOT Link](https://iotlink.gitlab.io/index.html) 工具将你的电脑集成进来。_

<p class='img'>
<img src='/home-assistant/images/blog/2020-09-18-mac-companion/render.png' alt='Rendered image of the Home Assistant Lovelace interface running windowed on a 16-inch Mac Book Pro'></a>
在 16 英寸 MacBook Pro 上运行的 Home Assistant Companion
</p>

## 用你的 Mac 触发自动化

适用于 macOS 的 Home Assistant Companion 为你的 Mac 添加了多个新的二进制传感器，显示 Mac 是否处于活动状态，以及特定麦克风或摄像头是否正在使用。

每个摄像头和麦克风都有各自的 `binary_sensor`，显示其是否处于活动状态。这些传感器可以实现一些非常实用的自动化，尤其适合目前在家办公的人。你可以在接听电话时自动关闭收音机，或者自动放下身后的窗帘以改善视频质量。想看看这在实际中能有多大用处，请观看这段视频，了解我们自己的 Frenck 如何在他的直播设备中使用这些传感器。

<div class="videoWrapper">
  <iframe width="853" height="480" src="https://www.youtube-nocookie.com/embed/ssRVjqS40-0" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
</div>

"活动"传感器报告 Mac 是否正在被积极使用。换句话说，即 Mac 未在睡眠、未显示屏幕保护程序、未锁定，也不是处于闲置状态。你可以以 1 分钟为最小单位、按分钟为步长配置"闲置前的时间"。你可以在偏好设置的"传感器"部分找到此选项。

与移动设备相比，在 Mac 上运行的一大优势是电池容量大得多。这意味着我们不受省电措施的限制，可以解决 iOS 应用最常见的一个抱怨——更新间隔。在 Mac 上，一旦有变化，实体更新会立即触发。你可以通过 `sensor.DEVICE_NAME_last_update_trigger` 报告的 `Signaled` 看到这一点。

## Home Assistant 小组件（仅限 Big Sur）

适用于 macOS 的 Home Assistant Companion 已经支持 Big Sur 中的小组件。目前，我们有一个"操作"小组件，最多可容纳八个操作。你还可以创建多个包含不同操作集的小组件。如果你对其他想要的小组件有想法，欢迎前往[社区论坛告诉我们](https://community.home-assistant.io/t/what-kind-of-ios-14-widgets-would-you-like-to-see/211112/14)。

<p class='img'>
<img src='/home-assistant/images/blog/2020-09-18-mac-companion/actions-widget.png' alt='Screenshot of a large Home Assistant Actions widget in Big Sur'></a>
Big Sur 中的大型 Home Assistant 操作小组件。
</p>

## 界面

这款 Mac 应用绝对是一款地道的 _Mac_ 应用。应用配置页面已从 Home Assistant 的侧边栏中移除。取而代之的是，配置选项和偏好设置位于菜单栏中，就像其他任何应用一样，所有标准快捷键也都可用（比如用于偏好设置的 `⌘,`）。你甚至可以通过"文件 > 新建"打开多个 Lovelace 窗口。

<p class='img'>
<img src='/home-assistant/images/blog/2020-09-18-mac-companion/multi_window.png' alt='Screenshot of two Lovelace windows open side-by-side'></a>
你可以同时打开多个 Home Assistant Companion 窗口。
</p>

在菜单栏中，你还会找到一个手动向 Home Assistant 发送更新的选项，以及一个新的"操作"菜单，你可以在其中查看所有[操作](https://companion.home-assistant.io/docs/core/actions)并触发它们。

## 通知

与 iOS 应用一样，你可以使用 `notify.mobile_app_DEVICE_NAME` 等服务向你的 Mac 发送通知。一个小小的区别是，[紧急通知](https://companion.home-assistant.io/docs/notifications/critical-notifications)目前尚不支持 Mac 应用。不过，我们所有其他通知功能（如可操作通知）都可以在 Mac 应用上使用。想了解有哪些可能，请查看[文档](https://companion.home-assistant.io/)。

## 文档与支持

我们正在更新[伴侣应用文档](https://companion.home-assistant.io)，加入 Mac 应用的详细信息。你也可以前往 [Discord 频道](https://discord.com/login?redirect_to=%2Fchannels%2F330944238910963714%2F551871772484698112)。如果你发现错误或有功能建议，请在 [GitHub 仓库](https://github.com/home-assistant/iOS/issues/new/choose)上提交 issue。

## 获取测试版

你现在就可以从 `home-assistant/ios` 仓库获取测试版：从[最新版本](https://companion.home-assistant.io/app/mac/latest)下载 `home-assistant-mac.zip` 文件，解压后将其拖到你的"应用程序"文件夹中。完成！

就是这样。剩下的就是最后一次祝 Home Assistant 生日快乐，并拭目以待接下来一年会带来怎样精彩的发展。

Tom
