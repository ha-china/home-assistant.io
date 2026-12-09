---
title: "13 美元的 Home Assistant 语音助手"
product_name: ATOM Echo
device_name_entry: M5Stack Atom Echo a61920
config_link: /voice_control/thirteen-usd-voice-remote/#to-delete-the-atom-echo-configuration-from-esphome
related:
  - docs: /voice_control/install_wake_word_add_on/
    title: 启用唤醒词
  - docs: /voice_control/create_wake_word/
    title: 创建你自己的唤醒词
  - docs: /voice_control/voice_remote_cloud_assistant/
    title: 使用 Home Assistant Link 创建助手
  - docs: /voice_control/troubleshooting/
    title: Assist 通用故障排除章节
  - docs: /voice_control/voice_remote_local_assistant
    title: 手动配置的 Assist 流水线
  - docs: /voice_control/custom_sentences/
    title: 使用句子触发器
  - docs: /common-tasks/os/#configuring-access-to-files
    title: 访问你的配置文件
---

本教程将指导你把 ATOM Echo 变成一个语音助手。拿起这个小巧的设备，与你的智能家居对话。发出指令并获得回应！

<lite-youtube videoid="ziebKt4XLZQ" videotitle="Wake word demo on $13 ATOM Echo in Home Assistant
"></lite-youtube>

## 前提条件

- Home Assistant 2023.10 或更高版本，并使用 Home Assistant Operating System 安装。如果你尚未安装 Home Assistant，请参阅[安装页面](/home-assistant/installation/)获取说明。
- [Home Assistant Link](/home-assistant/voice_control/voice_remote_cloud_assistant/) 或手动配置的 [Assist 流水线（pipeline）](/home-assistant/voice_control/voice_remote_local_assistant)
- 已为你的语音助手[启用唤醒词](/home-assistant/voice_control/install_wake_word_add_on/)
- 你的 2.4&nbsp;GHz Wi-Fi 网络的密码
- 桌面端 Chrome（或基于 Chromium 的浏览器，如 Edge）（不支持 Android/iOS）
- [M5Stack ATOM Echo 开发套件](https://shop.m5stack.com/products/atom-echo-smart-speaker-dev-kit)
- 用于连接 ATOM Echo 的 USB-C 数据线

## 将软件安装到 ATOM Echo

在将此设备与 Home Assistant 一起使用之前，你需要在其上安装一些软件。

1. 确保此页面在桌面端基于 Chromium 的浏览器中打开。它在平板电脑或手机上无法使用。
   - 选择下方的 **Connect** 按钮。如果你的浏览器不支持 web serial，你将看到警告而不是按钮。

      <script type="module" src="https://unpkg.com/esp-web-tools@10.2.1/dist/web/install-button.js?module" integrity="sha384-2Ea4WL8tjFb0qQKUqBoX45KlPVoUgL+Z3zUqsD0MHmtJ3faDbfNyZulLg/LfYDUZ" crossorigin="anonymous"></script>
      <esp-web-install-button manifest="https://firmware.esphome.io/wake-word-voice-assistant/m5stack-atom-echo/manifest.json"></esp-web-install-button>
   - **自定义配置**：配置文件可在 [GitHub](https://github.com/esphome/wake-word-voice-assistants/blob/main/m5stack-atom-echo/m5stack-atom-echo.yaml) 上获取。

2. 要将 ATOM Echo 连接到你的电脑，请按照以下步骤操作：
   - 在弹出的窗口中，查看可用端口。
   - 将 USB-C 数据线插入 ATOM Echo，并连接到你的电脑。
   - 在弹出的窗口中，现在应该会出现一个新条目。选择此 USB 串口，然后选择 **Connect**。
   - 故障排除：如果没有显示新端口，你的系统可能缺少驱动程序。关闭弹出窗口。
     - 在对话框中，选择 CH342 驱动程序，安装它，然后选择 **Try again**。
   ![Open My link](/home-assistant/images/assist/esp32-atom-flash-no-port.png)
3. 选择 **Install Voice Assistant**，然后选择 **Install**。
     - 安装完成后，选择 **Next**。
     - 将 ATOM Echo 添加到你的 Wi-Fi：
       - 出现提示时，从列表中选择你的网络，并输入你的 2.4&nbsp;GHz Wi-Fi 网络的凭据。
       - 选择 **Connect**。
       - ATOM Echo 现在已加入你的网络。选择 **Add to Home Assistant**。
4. 这将打开指向 Home Assistant 的 **My** 链接。
   - 如果你之前没有使用过 My Home Assistant，你需要先进行配置。如果你的 Home Assistant URL 无法通过 `http://homeassistant.local:8123` 访问，请将其替换为你的 Home Assistant 实例的 URL。
   - 打开该链接。

     ![Open My link](/home-assistant/images/assist/esp32-atom-flash-06.png)

5. 选择 **OK**。

   ![Set up ESPHome](/home-assistant/images/assist/esp32-atom-flash-07.png)

6. 这将启动一个向导，用于自定义你的语音助手。
   - 按照向导步骤定义唤醒词并选择语音。
   - 完成后，选择 **Done**。
7. 你的 ATOM Echo 已通过 Wi-Fi 连接到 Home Assistant。现在你可以将它移动到家中任何有 USB 电源的地方。
8. 恭喜！你现在可以通过语音控制 Home Assistant 了。试着发出一些指令吧。

## 通过 ATOM Echo 控制 Home Assistant

1. 说出你配置的唤醒词。例如，使用 "OK, Nabu"。
   - 等待 LED 开始闪烁蓝光。
2. 说出一个[受支持的语音命令](/home-assistant/voice_control/builtin_sentences/)。例如，*关闭厨房的灯*。
   - 在你说话时，蓝色 LED 会持续脉动。
   - 意图处理完成后，LED 会亮起绿光，Home Assistant 会确认该操作。
      - 确保你使用的区域名称与你在 Home Assistant 中定义的完全一致。
      - 你也可以提问，例如：
          - *前门锁上了吗？*
          - *客厅里哪些灯开着？*
3. 你的命令不受支持？使用[句子触发器（sentence trigger）](/home-assistant/voice_control/custom_sentences/)添加你自己的命令。
4. 你觉得 ATOM Echo 开始处理你的命令耗时太长？
   - 调整静音检测设置。
   - 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **ESPHome** 集成。
   - 在 **M5Stack ATOM Echo** 下，选择 **1 device**。在 **Configuration** 下，更改 **Finished speaking detection**。
   - 此设置定义了需要多少静音时间，Assist 才会判定你已说完并开始处理你的命令。

## 故障排除

事情没有按预期进行？

- 查看 [Assist 通用故障排除章节](/home-assistant/voice_control/troubleshooting/)。

## 从 ATOM Echo 中移除 Wi-Fi 凭据

如果你不再使用该设备，或想将其转交给他人，你可以删除存储在设备上的 Wi-Fi 凭据。

1. 确保此页面在桌面端基于 Chromium 的浏览器中打开。它在平板电脑或手机上无法使用。
   - 选择下方的 **Connect** 按钮。如果你的浏览器不支持 web serial，你将看到警告而不是按钮。

      <script type="module" src="https://unpkg.com/esp-web-tools@10.2.1/dist/web/install-button.js?module" integrity="sha384-2Ea4WL8tjFb0qQKUqBoX45KlPVoUgL+Z3zUqsD0MHmtJ3faDbfNyZulLg/LfYDUZ" crossorigin="anonymous"></script>
      <esp-web-install-button manifest="https://firmware.esphome.io/wake-word-voice-assistant/m5stack-atom-echo/manifest.json"></esp-web-install-button>

2. 要将 ATOM Echo 连接到你的电脑，请按照以下步骤操作：
   - 在弹出的窗口中，查看可用端口。
   - 将 USB-C 数据线插入 ATOM Echo，并连接到你的电脑。
   - 在弹出的窗口中，现在应该会出现一个新条目。选择此 USB 串口，然后选择 **Connect**。
3. 在对话框中，选择 **Erase user data**。
   - 结果：你的 Wi-Fi 凭据已从设备中删除。
   - 固件仍保留在设备上。
