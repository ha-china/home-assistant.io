---
title: "Android 上的 Assist"
related:
  - docs: /voice_control/voice_remote_expose_devices/
    title: 将实体暴露给语音助手
  - docs: /voice_control/best_practices/
    title: Assist 的最佳实践
  - docs: /voice_control/about_wake_word/
    title: 关于唤醒词
  - url: https://companion.home-assistant.io/docs/getting_started/
    title: Home Assistant Companion App
  - url: https://support.nabucasa.com/hc/categories/24451727188125
    title: Voice Preview Edition
---

## Android 手机上的 Assist

Assist 可以在 Android 手机和平板电脑上通过 [Home Assistant Companion App](https://companion.home-assistant.io/docs/getting_started/) 使用。

### 前提条件

- 已安装 [Home Assistant Companion App](https://companion.home-assistant.io/docs/getting_started/)
- 已设置好一个助手。例如，通过 [Home Assistant Link](/home-assistant/voice_control/voice_remote_cloud_assistant/) 设置一个，或者[在本地运行](/home-assistant/voice_control/voice_remote_local_assistant/)。
- 您想用 Assist 控制的设备已[暴露给 Assist](/home-assistant/voice_control/voice_remote_expose_devices/)，并且您已检查了大部分[最佳实践](/home-assistant/voice_control/best_practices/)

### 在 Home Assistant 中启动 Assist

1. 在手机上打开 Home Assistant。
2. 在右上角，选择三点菜单并选择 **Assist**。
3. [说出一条命令](/home-assistant/voice_control/custom_sentences/)。

### 将 Home Assistant Assist 设置为默认助手应用

要将 Home Assistant Assist 定义为 Android 手机上的默认助手应用，请按照以下步骤操作：

1. 在 Android 手机上，打开 **Home Assistant** 应用。
2. 前往 **Settings** > **Companion app**。
3. 选择 **Assist for Android**。
4. 选择 **Set as default**。
5. 在打开的系统设置中，选择 **Default digital assistant app**。
   - 在某些 Android 版本上，此项可能标记为 **Voice Assistant** 或 **Assist app**。
6. 选择 **Home Assistant**。
7. 返回 **Home Assistant** 应用。您现在应该看到 **Assist** 已成为您的默认助手。
8. 使用启动助手的手势启动 Assist。手势可能因您的 Android 版本而异：
   - 从左下角向上滑动。
   - 长按电源按钮。
   - 长按主屏幕按钮（底部的方形按钮）。
9. 您现在也可以从锁屏界面启动 Assist。
   <lite-youtube videoid="8TsutVHj7LQ" videotitle="Use Home Assistant from anywhere on Android"></lite-youtube>

要免提激活 Assist，请[启用唤醒词检测](#enabling-wake-word-detection-on-android)。

### 关于 Android 上的唤醒词检测

唤醒词检测让您可以通过说出像 "Hey Jarvis" 或 "Hey Nabu" 这样的唤醒词来免提激活 Assist。您的 Android 设备使用 [microWakeWord](/home-assistant/voice_control/about_wake_word/#about-on-device-wake-word-processing-microwakeword) 在设备本地处理唤醒词，这意味着您的音频保持私密，在检测到唤醒词之前不会有任何音频发送到 Home Assistant。

{% important %}
唤醒词检测会持续监听音频以寻找唤醒词，这对电池续航有明显影响。请考虑在不需要时禁用唤醒词检测，或者[从 Home Assistant 远程控制它](#controlling-wake-word-detection-from-home-assistant)，仅在需要时开启。
{% endimportant %}

{% note %}
Android 上的唤醒词检测比 "Ok Google" 更耗电，因为 Google Assistant 在支持的设备上可以使用专用的低功耗硬件进行唤醒词检测。遗憾的是，Google 不向第三方应用开发者开放这种专用硬件，迫使像 Home Assistant 这样的应用只能依赖标准音频处理，这需要让 CPU 一直保持开启，从而消耗更多电量。这一平台限制意味着第三方语音助手无法达到与 Google 内置助手相同的电池效率。
{% endnote %}

唤醒词检测完全在您的 Android 设备上运行，这意味着它无需有效的互联网连接即可工作（不过执行命令仍需要连接到您的 Home Assistant 实例）。当多个设备同时检测到相同的唤醒词时（比如另一部 Android 手机或 Voice Preview Edition），只有第一个捕获到唤醒词的设备会保持 Assist 会话开启，其他设备会自动取消各自的会话。

### 在 Android 上启用唤醒词检测

{% note %}
Android 上的唤醒词检测是实验性功能。

如果应用变得无响应或无法正常打开，请将 Home Assistant 从默认数字助手中取消设置，以禁用唤醒词检测：

- 在 Android 手机上，前往 **Settings** > **Apps** > **Default apps** > **Digital assistant app**，选择其他助手或 **None**。
- 如果您遇到问题，请[在 GitHub 上提交 issue](https://github.com/home-assistant/android/issues)，以便团队进行调查。
{% endnote %}

要在您的 Android 设备上启用唤醒词检测，请按照以下步骤操作：

#### 前提条件

- Home Assistant Companion App 版本 2026.2.3 或更高
- Assist 已设置为[默认助手应用](#setting-up-home-assistant-assist-as-default-assistant-app)
- [Home Assistant Link](/home-assistant/voice_control/voice_remote_cloud_assistant/) 或手动配置的[本地 Assist 管道](/home-assistant/voice_control/voice_remote_local_assistant)

#### 启用唤醒词检测

1. 在 Android 手机上，打开 **Home Assistant** 应用。
2. 前往 **Settings** > **Companion app**。
3. 打开 **Assist for Android**。
4. 启用 **Wake word detection**。
5. 从可用选项中选择一个唤醒词：
   - Hey Nabu
   - Hey Jarvis
   - Hey Mycroft
   结果：启用后，即使设备已锁定或应用在后台运行，唤醒词检测也能正常工作。
6. 要在 Android 上使用 Assist，请说出您选择的唤醒词，等待聆听提示出现，然后说出您的命令。

#### 从 Home Assistant 控制唤醒词检测

您可以从 Home Assistant 远程开启或关闭唤醒词检测。这对于仅在您在家时或特定时间段内启用唤醒词检测以节省电量的自动化非常有用。

使用 `command_wake_word_detection` 命令配合 `turn_on` 或 `turn_off` 来控制唤醒词检测。有关如何向 companion app 发送命令的详细信息，请参阅[通知命令文档](https://companion.home-assistant.io/docs/notifications/notification-commands/)。

### 在多个 Home Assistant 服务器上使用 Assist

一旦 Assist 被定义为手机上的默认数字助手，您就可以在多个服务器上使用 Assist。例如，如果您为别人的家维护一个 Home Assistant 实例，这会很有用。

1. 确保您已在 Home Assistant 服务器上设置好语音助手。
2. 确保这些服务器已添加到 companion app 中。
   - 在 Android 手机上，前往 **Settings** > **Companion app**，选择 **Add server**。
   - 从列表中选择额外的服务器。
3. 使用启动助手的手势启动 Assist。手势可能因版本而异。
   - 从左下角向上滑动。
   - 长按电源按钮。
   - 长按主屏幕按钮（底部的方形按钮）。
4. 打开助手下拉菜单。
5. 从您想要对话的实例中选择助手。
   - 说出您的命令。

### 通过快捷方式使用 Assist

1. 在手机上，打开 **Widgets** 面板。
2. 从列表中选择 **Home Assistant**。
3. 长按 **Assist** 图标并将其拖到主屏幕上。
4. 选择服务器和助手。
5. 如果您希望能够使用语音控制，请启用 **Start listening** 开关。
6. 对您想要连接的每台服务器重复此过程，例如，如果您在为别人的家提供支持。

## Wear OS 上的 Assist

Assist 可通过适用于 Android 的 [Home Assistant Companion App](https://companion.home-assistant.io/) 和 "Assist" 磁贴在 Wear OS 上使用。

<lite-youtube videoid="Dr_ZCbt8w5k" videotitle="Assist on Wear OS"></lite-youtube>

### 在 Wear OS 上设置 Assist

在手机上设置 Assist 的方式可能因您的 Wear OS 版本而异。

1. 在手表上[安装 companion app](https://companion.home-assistant.io/docs/getting_started/) 并将其连接到您的 Home Assistant 后，Assist 会自动出现在 **Apps screen** 上。

    ![Assist app](/home-assistant/images/assist/wearos_assist_app.png)

2. 要添加 Assist 磁贴，请在 Wear OS 应用中，前往 **Tiles** 区域，选择 **Add tile** > **Assist**。

    ![Conversation tile](/home-assistant/images/assist/android_tile.png)

### 将 Assist 添加到表盘

1. 在手机上，打开 **Watch** 应用并选择 **Watch faces**。
2. 确保您选择的表盘支持复杂功能（complications，即小的快捷图标）。
3. 点按 **Edit**。
4. 在 **Complications** 部分，选择其中一个插槽并选择 **Assist**。
   - 如果您最近才添加 Home Assistant 应用，Assist 可能尚未列出。
   - 重启手表后，在 **Complications** 下应该会出现一个包含 Home Assistant 图标的部分。
5. 保存更改。您现在应该能在表盘上看到 Assist 作为复杂功能显示。

     ![Assist complication](/home-assistant/images/assist/android_watch_5.png)

### 在 Wear OS 上使用 Assist

1. 在手表上，打开 Assist。
   - 例如，向左滑动直到 **Assist** 按钮可见。

    ![Assist button](/home-assistant/images/assist/android_watch_1.png)

2. 点按 **Assist** 后，等待 **How can I assist?** 显示并且麦克风开始脉动。

    ![How can I assist](/home-assistant/images/assist/android_watch_2.png)

3. 说出您的命令。

    ![Assist speak your command](/home-assistant/images/assist/android_watch_3.png)

4. 要更改助手，请点按当前助手（上方截图中的 **Home Assistant Link**）。
   - 从列表中选择助手。

   ![List of assistants](/home-assistant/images/assist/android_watch_6.png)

### 在 Wear OS 手表上将 Home Assistant Assist 设置为默认助手应用

此流程是使用 Wear OS 4.0 版本编写的。具体步骤可能因手表和软件版本而异。

要将 Home Assistant Assist 定义为默认助手应用，请按照以下步骤操作：

1. 在手表上，导航到 **Apps screen** 并选择齿轮图标 {% icon "mdi:cog-outline" %}。
2. 前往 **Apps** > **Choose default apps** > **Digital assistant app**。
3. 从列表中选择 **Home Assistant**。
4. 当您返回上一步时，在 **Default app** 下现在会显示 **HA: Assist**。
5. 在某些手表上，您现在可以通过按下表冠按键启动 Assist。
   - 如果这不起作用，您可以手动将 Assist 分配给某个按钮。
6. 现在，使用您的按键并说出一条命令。

### 将按钮分配给 Assist

根据您的手表，您可以将 Assist 分配给某个按钮，以便通过长按或双击直接启动它。

1. 在手表上，前往 **Settings** > **Advances features** > **Customize keys**。
2. 分配一个按键：
   - 要使用双击，请点按 **Home key** > **Double press**。从应用列表中选择 **HA: Assist**。
   - 在 Galaxy 手表上，如果 Assist 已设为默认，您可以使用长按。点按 **Home key**，然后点按 **press and hold**。选择 **Assistant**。
     - 然后长按主屏幕按键，从选项中选择 **HA: Assist**。
     - 选择 **Always**。

     ![List of assistants](/home-assistant/images/assist/android_watch_7.png)
3. 现在，使用您的按键并说出一条命令。
