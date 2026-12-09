---
title: "Home Assistant Companion Android 应用 2021 年 4 月版发布"
description: "2021 年 4 月 Android 版本中的搜索/筛选、应用内日志查看器与快捷方式"
date: 2021-04-08 00:00:00
date_formatted: "April 8, 2021"
comments: true
author: Daniel Shokouhi
categories: Release-Notes
og_image: /images/blog/2021-04-09-android-april-2021/Companion.png
---
大家好！2021 年 4 月的 Android 版本发布时间到了。上个月我们说过将使我们的发布节奏与 Home Assistant core 更加一致，现在我们做到了！又一个月过去了，Android 应用迎来了更多贡献者。希望下个月你也能加入我们，因为我们始终需要更多贡献者来加快前进的步伐。

## 应用内日志查看器

本次发布包含一项新功能，将使查看和共享日志变得容易得多。你们中的一些人可能还记得，在提交 issue 时获取 Android 日志需要大量的步骤。这通常需要安装 [Android Studio](https://developer.android.com/studio) 或其他应用，并且必须将设备连接到电脑以授予一些特殊的 ADB 权限。这对普通用户来说非常难以设置，实在不够友好。

我们在应用配置中添加了一个名为"显示并共享日志"的新选项。它将显示我们应用的所有日志，包括调试日志，以帮助排查诸如位置未更新或应用是否使用了正确 URL 等问题。你不仅可以查看这些日志，还可以共享并从中选择内容，以便将日志复制到 [GitHub issue](https://github.com/home-assistant/android/issues/new?assignees=&labels=bug&template=Bug_report.md&title=) 中供我们的团队调查。

<p class='img'>
<img src='/home-assistant/images/blog/2021-04-09-android-april-2021/log_viewer.png' alt='Screenshot of in-app log viewer'></a>
应用内日志查看器截图
</p>

## 设置改进

我们对应用配置页面的整体设计进行了多项改进，以更好地利用空间并添加了一些实用功能。首先，每个设置页面现在都有一个新的帮助图标，可将你带到[文档](https://companion.home-assistant.io/)中的相应位置，例如位置设置甚至通知。如果页面提供的信息不够，只需寻找右上角的新帮助图标即可。

自本次发布起，应用现在总共有 71 个传感器，如果你的设备不支持全部，你的数量可能会更少。传感器非常多，我们不期望很多用户真的全部使用。我们添加了 2 个新功能，使这个页面更易于浏览。你现在可以筛选仅显示已启用的传感器，以去掉你不想使用的传感器；如果你启用了所有传感器，则不会看到这个筛选器。你还可以对传感器列表进行搜索，以快速找到并管理某个传感器。

通知历史现在允许你按发送到设备的 `message` 进行搜索。搜索将绕过我们现有的筛选选项，该筛选选项将视图限制为最近 100 条通知。筛选和删除选项已移至右上角，以更好地利用空间。

<p class='img'>
<img src='/home-assistant/images/blog/2021-04-09-android-april-2021/action_bar.png' alt='Screenshot of Sensor Search and Filter'></a>
传感器搜索与筛选截图。
</p>

## 快捷方式

有时当你打开应用时，可能已经明确知道自己想去哪里。你可能经常停留在同一个视图上查看摄像头，或者快速看一眼婴儿房以确保一切正常。你甚至可能想快速查看某个实体的历史记录，比如门最后一次打开是什么时候。在本次发布中，我们推出了 [Android 快捷方式](https://developer.android.com/guide/topics/ui/shortcuts)，让你可以直接从主屏幕快速前往 Home Assistant 前端的任何位置。快捷方式在主屏幕上看起来就像一个独立的应用，方便你轻松访问，甚至可以将它们放入文件夹以便更好地整理。你可以导航到任何 Lovelace [视图或仪表盘](/home-assistant/dashboards/dashboards-and-views/)，包括[购物清单](/home-assistant/integrations/shopping_list/)等其他页面。你还可以直接导航到任何实体以获取更多信息，例如历史记录或查看图表。

有几种不同的快捷方式类型，本着 Home Assistant 的精神，我们选择不添加静态快捷方式，因为它们是静态的！我们支持动态快捷方式，它们会显示在应用的长按菜单中。创建快捷方式后，你可以将其拖到主屏幕上。我们还支持固定快捷方式，如果你的设备和启动器支持，它们可以自动添加到主屏幕，无需拖动图标。更多详情（包括已知限制）请查看[文档](https://companion.home-assistant.io/docs/integrations/android-shortcuts)。

<p class='img'>
<img src='/home-assistant/images/blog/2021-04-09-android-april-2021/shortcuts.png' alt='Screenshot of Shortcuts'></a>
快捷方式截图
</p>

## 其他变更

以下是你可能会注意到的其他变更列表：

-  [电池温度传感器](https://companion.home-assistant.io/docs/core/sensors#battery-sensors)
-  用于[打开屏幕](https://companion.home-assistant.io/docs/notifications/notification-commands#screen-on)的通知命令
-  [BLE 发射器](https://companion.home-assistant.io/docs/core/sensors#bluetooth-sensors)新增了一个启用/禁用发射器的设置，以便传感器可以保持启用状态。此新设置将与现有的通知命令相对应。
-  高精度模式新增了基于地理位置区域的自动化功能，让你可以更快地触发此模式。更多详情请参阅[文档](https://companion.home-assistant.io/docs/core/location#high-accuracy-mode)。

<p class='img'>
<img src='/home-assistant/images/blog/2021-04-09-android-april-2021/high_accuracy_zone.png' alt='Screenshot of High Accuracy Zoning'></a>
高精度地理位置区域截图。
</p>

-  在 Android 的电源菜单中长按实体现在将直接跳转到该实体，而不是主页。
-  支持设置位置的窗帘现在也在 Android 的电源菜单中受支持。
-  应用的其他所有领域都有大量修复和改进。

非常感谢所有参与其中的人。请继续提交错误报告和功能请求！

## 更新日志

- 2021.4.1 - https://github.com/home-assistant/android/releases/tag/2021.4.1
