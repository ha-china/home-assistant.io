---
title: "使用命令行开关从 Home Assistant 激活 Tasker 任务"
description: "如何在你的 Android 手机上配合 Home Assistant 开始使用 Tasker 的分步指南"
date: 2015-12-10 10:39:41 +0000
date_formatted: "December 10, 2015"
author: Rowan Hine
categories: How-To
og_image: /images/blog/2015-12-tasker/screenshot-2.png
---

<img src='/home-assistant/images/blog/2015-12-tasker/tasker-logo.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 12px;' width='200' />
在本教程中，我将说明如何通过 Home Assistant 命令行开关激活 Tasker 任务。我们将设置一个开关，切换它会让你的 Android 设备说出"On"或"Off"。

你也可以改用自动化组件来实现这一点，例如每当你将房屋切换到睡眠模式时，你的 Android 设备会打开 Google Play Books 或 Kindle 应用，方便你阅读，同时还会调暗灯光，但本教程重点介绍开关。

<!--more-->

### AutoRemote URL

首先，你应该在你的 Android 设备上安装 [Tasker](https://play.google.com/store/apps/details?id=net.dinglisch.android.taskerm) 和 [AutoRemote](https://play.google.com/store/apps/details?id=com.joaomgcd.autoremote)，然后启动 AutoRemote。你应该会在二维码上方看到一个 URL，在浏览器中访问它，应该会打开一个类似下面的页面。

<p class='img'>
<img src='/home-assistant/images/blog/2015-12-tasker/screenshot-1.png'>
</p>

现在在 `Message` 框中输入 `SayOn`，你应该会看到右侧出现一个包含 URL 的框，我们稍后将在 Python 脚本中使用它，所以先保存下来。再重复一次同样的操作，但这次将 `SayOn` 替换为 `SayOff`。现在只需点击 `Send message now!` 按钮，测试命令是否会发送到你的 Android 设备；如果发送成功，你会在屏幕底部看到一条像下面这样的 toast 消息。

<p class='img'>
<img src='/home-assistant/images/blog/2015-12-tasker/screenshot-2.png' height='450' />
</p>

### Tasker 设置

打开 Tasker，并确保你位于 `PROFILES` 标签页，然后选择加号图标创建一个新配置文件。依次选择 `Event` -> `Plugin` -> `AutoRemote` -> `AutoRemote`，然后点击铅笔图标配置 AutoRemote 事件。选择 `Message Filter` 并输入 `SayOn`，然后一直返回，直到它要求你选择一个任务。选择 `New task`，然后将下一个字段留空，并选择对勾图标。
这里我们将配置任务，因此选择加号图标来选择动作。选择 `Alert` -> `Say` 添加一个 Say 动作。在文本字段中输入 `On`，然后返回测试你的任务，确保媒体音量已调高，然后选择播放图标，你应该会听到设备说出"On"。

<p class='img'>
<img src='/home-assistant/images/blog/2015-12-tasker/screenshot-3.png' height='450' />
</p>

现在你可以回到 Tasker 主屏幕，创建另一个配置文件，但这次将 `SayOn` 替换为 `SayOff`，将 `On` 替换为 `Off`。完成之后，再次回到主屏幕，选择顶部的菜单按钮，然后选择 `Exit` 和 `Save first`，以确保所有内容都已正确保存。

### Python 脚本

现在是时候设置脚本了，因此创建一个新的 Python 脚本并将其命名为 `On.py`，然后输入以下代码：

```python
import requests
requests.get('[URL]')
```

输入你的"On" URL，然后保存。创建另一个脚本，但这次将其命名为 `Off.py`，并改为输入你的"off" URL。

### Home Assistant 配置

将命令行开关添加到你的 Home Assistant 配置中：

```yaml
switch:
  platform: command_switch
  switches:
    tasker_say:
      oncmd: python "[LocationOfOnScript]"
      offcmd: python "[LocationOfOffScript]"
```

现在启动 Home Assistant，每当你切换所创建的开关时，你的 Android 设备都会回应"On"或"Off"。:-)
