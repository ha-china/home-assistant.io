---
title: "Apple 设备上的 Assist"
related:
  - docs: /voice_control/voice_remote_expose_devices/
    title: 向语音助手公开实体
  - docs: /voice_control/best_practices/
    title: Assist 最佳实践
  - url: https://companion.home-assistant.io/docs/getting_started/
    title: Home Assistant Companion App
  - url: https://support.nabucasa.com/hc/categories/24451727188125
    title: Voice Preview Edition
---

## iPhone 上的 Assist

Assist 可在 iPhone、iPad 和 Macbook 上使用。

演示视频展示了如何通过 iPhone 15 Pro 的操作按钮以及锁屏小组件触发 Assist。

<lite-youtube videoid="AW_eslcO6AU" videotitle="Assist in Companion App for iOS"></lite-youtube>

### 前提条件

- 已安装 [Home Assistant Companion App](https://companion.home-assistant.io/docs/getting_started/)
- 已设置好一个助手。例如，通过 [Home Assistant Link](/home-assistant/voice_control/voice_remote_cloud_assistant/) 设置，或[在本地运行](/home-assistant/voice_control/voice_remote_local_assistant/)。
- 你想用 Assist 控制的设备已[公开给 Assist](/home-assistant/voice_control/voice_remote_expose_devices/)，并且你已检查过大部分[最佳实践](/home-assistant/voice_control/best_practices/)。

### 在 Home Assistant 中启动 Assist

1. 在手机上打开 Home Assistant。
2. 在右上角，选择三点菜单，然后选择 **Assist**。
3. [下达命令](/home-assistant/voice_control/custom_sentences/)。

### 使用快捷指令在 iPhone 上启动 Assist

本节内容基于 iOS 18 编写。根据你的机型和版本，具体步骤可能有所不同。

要将 Home Assistant Assist 用作你的语音助手，请按照以下步骤操作：

1. 创建一个指向 **Assist in app** 的快捷指令。
2. 选择以下任一方式激活 Assist：
   - [使用轻点背面启动 Assist](#to-start-assist-using-a-back-tap)。
   - [使用操作按钮启动 Assist](#to-start-assist-using-the-action-button)。
   - [使用控制中心启动 Assist](#to-start-assist-using-control-center)。
   - [从锁屏启动 Assist](#to-start-assist-from-lock-screen)。
   - [使用语音控制启动 Assist](#to-start-assist-using-voice-control)。
3. [下达命令](/home-assistant/voice_control/custom_sentences/)。

#### 创建指向 Assist in App 的快捷指令

1. 在手机上打开**快捷指令**应用，选择**新建**。
2. 输入 `Home Assistant` 并选择 **Assist in app**。
3. **选择**流水线（pipeline）。
4. 选择**完成**。现在你就拥有了一个指向 **Assist in app** 的快捷指令。

#### 使用轻点背面启动 Assist

1. 按照 Apple 文档中[通过轻点 iPhone 背面运行快捷指令](https://support.apple.com/en-gb/guide/shortcuts/apd897693606/ios)的说明操作，并选择指向 **Assist in app** 的快捷指令。
2. 轻点手机背面即可启动 Assist。

#### 使用操作按钮启动 Assist

1. 前往**设置** > **操作按钮**，滚动直到看到**控制**。
2. 在 **Home Assistant** 下，选择 **Assist**。
3. 选择你偏好的流水线。
4. 长按操作按钮即可启动 Assist。

关于控制中心和锁屏：

#### 使用控制中心启动 Assist

1. 打开控制中心。
2. 长按空白区域，找到 **Home Assistant**。
3. 选择 **Assist**。
4. 在控制中心看到图标后，再次点击它以选择要使用的流水线。

#### 从锁屏启动 Assist

1. 在锁屏上长按空白区域。
2. 选择底部两个项目之一，用 Assist 替换它。
3. 移除该项目。
4. 点击它以添加新项目，并在列表中找到 **Home Assistant Assist**。
5. 在锁屏上看到图标后，再点击一次以选择要使用的流水线。
6. 或者，你也可以执行相同的步骤，但在锁屏时钟下方添加一个小组件。

#### 使用语音控制启动 Assist

iOS 包含一项名为**语音控制**的无障碍功能，可让你完全通过语音命令操作 iPhone。使用**自定义命令**，你可以用自己的唤醒短语触发 **Assist in app** 快捷指令。

例如，你可以创建一个自定义命令，如 **"Okay Nabu"**，用于运行 **Assist in app** 快捷指令。

设置方法：

1. 前往**设置** > **辅助功能** > **语音控制**。
2. 启用**语音控制**。
3. 点击**自定义命令** > **创建新命令**。
4. 输入你想使用的短语（例如 `Okay Nabu`）。
5. 在**操作**下，选择**运行快捷指令**。
6. 选择你之前创建的 **Assist in app** 快捷指令。
7. 保存命令。

配置完成后，说出你的自定义短语即可启动 Assist。

{% note %}
虽然这种方法效果不错，但可能不如触发 Siri 或使用硬件按钮那么快。另请注意，启用语音控制意味着整个系统的语音导航已激活，这可能会偶尔无意中触发其他命令。
{% endnote %}

## 调整语言

通过 Siri 触发的快捷指令将始终使用与 Siri 相同的语言。Assist 按钮快捷指令设计为手动触发，可以配置为任何语言。

打开快捷指令应用，编辑 Assist 按钮快捷指令。引号中的文本将以你设备的语言显示。

- 使用箭头展开 _"Dictate text"_（听写文本）动作选项，并选择你的语言。
- 使用箭头展开 _"Assist with `Provided Input`"_ 选项，并选择你的语言。

{% important %}
你可以多次导入按钮快捷指令，以创建不同语言的版本。当询问是否要替换你的快捷指令时，选择"保留两者"。
{% endimportant %}

## 多个服务器

如果你配置了多个 Home Assistant 服务器，Assist 快捷指令同样可用。默认情况下，它会提示你选择要发送命令的服务器。这不太方便，因此你可以更新快捷指令以指向特定服务器。你需要多次导入快捷指令，每个服务器导入一次。

打开快捷指令应用并编辑每个 Assist 快捷指令。引号中的文本将以你设备的语言显示。

- 使用箭头展开 _"Assist with `Provided Input`"_ 动作，并选择你的 Home Assistant 服务器。
