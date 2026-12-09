---
title: "ESP32-S3-BOX 语音助手"
product_name: ESP32-S3-BOX
device_name_entry: ESP32-S3-BOX
config_link: /voice_control/s3_box_voice_assistant/#to-delete-the-configuration-from-esphome
related:
  - docs: /voice_control/troubleshooting/
    title: Assist 通用故障排除章节
  - docs: /voice_control/troubleshooting_the_s3_box/
    title: ESP32-S3-BOX-3 故障排除
  - docs: /common-tasks/os/#configuring-access-to-files
    title: 访问您的配置文件
  - docs: /voice_control/about_wake_word/
    title: 启用唤醒词
  - docs: /voice_control/s3-box-customize/#customizing-on-device-wake-words-microwakeword
    title: 使用设备端唤醒词自定义 S3-BOX
  - url: https://esphome.io/projects/
    title: ESPHome 项目页面
---

本教程将指导您把 ESP32-S3-BOX、ESP32-S3-BOX-3(B) 或 ESP32-S3-BOX-Lite 变成 Home Assistant 语音助手。注意，术语 ESP32-S3-BOX 可能用于指代这 3 种产品变体中的任意一种。

<lite-youtube videoid="erf7HqTwCGs" videotitle="Okay Nabu! Open-source voice assistant running on an Espressif ESP32-S3-Box
"></lite-youtube>

## 前提条件

- Home Assistant 2023.12 或更高版本，通过 Home Assistant Operating System 安装。如果您尚未安装 Home Assistant，请参阅[安装页面](/home-assistant/installation/)获取说明。
- [Home Assistant Link](/home-assistant/voice_control/voice_remote_cloud_assistant/) 或手动配置的 [Assist 流水线（pipeline）](/home-assistant/voice_control/voice_remote_local_assistant)
- 您的 2.4&nbsp;GHz Wi-Fi 网络的密码
- 桌面端（非 Android/iOS）的 Chrome 或 Edge 浏览器
- 以下 Espressif ESP32-S3-BOX 变体之一：
  - ESP32-S3-BOX-3B
  - ESP32-S3-BOX-3、ESP32-S3-BOX 或 ESP32-S3-BOX-Lite（目前已不在市场上销售）
- 用于连接 ESP32-S3-BOX 的 USB-C 数据线
- 本流程假设这是您首次在该设备上安装 ESPHome 固件。如果您之前已完成本教程，现在想安装最新软件版本，请按照[更新 S3-BOX 上的软件](#updating-the-software-on-the-s3-box)中的步骤操作。

## 将软件安装到 ESP32-S3-BOX 上

在将此设备与 Home Assistant 一起使用之前，您需要在其上安装一些软件。

{% tabbed_block %}

- title: 使用 ESP32-S3-BOX-3(B)
  content: |

    1. 以下步骤同时适用于 ESP32-S3-BOX-3 和 ESP32-S3-BOX-3B。请确保此页面在**桌面**端基于 Chromium 的浏览器中打开。软件安装在平板电脑或手机上无法进行。

       - 选择下方的 **Connect** 按钮以显示可用 USB 设备列表。先不要连接 ESP32-S3-BOX-3。我们希望先查看可用 USB 设备列表，以便之后更容易识别 ESP 设备。
       - 如果您的浏览器不支持 web serial，您将看到一条警告消息，而不是按钮。

           <script type="module" src="https://unpkg.com/esp-web-tools@10.2.1/dist/web/install-button.js?module" integrity="sha384-2Ea4WL8tjFb0qQKUqBoX45KlPVoUgL+Z3zUqsD0MHmtJ3faDbfNyZulLg/LfYDUZ" crossorigin="anonymous"></script>
           <esp-web-install-button manifest="https://firmware.esphome.io/wake-word-voice-assistant/esp32-s3-box-3/manifest.json"></esp-web-install-button>

       - **如需自定义配置**：配置文件可在 GitHub 上获取：
         - [GitHub 上的 ESP32-S3-BOX-3 配置](https://github.com/esphome/wake-word-voice-assistants/blob/main/esp32-s3-box-3/esp32-s3-box-3.yaml)

    2. 要将 ESP32-S3-BOX-3 连接到您的电脑，请按照以下步骤操作：
       - 在弹出窗口中查看可用端口。
       - 将 USB-C 数据线直接插入盒子，而不是插入扩展坞（不要插入蓝色部分），然后连接到您的电脑。
       - 故障排除：如果您的 ESP32-S3-BOX-3 没有出现在浏览器显示的设备列表中，您需要手动进入“烧录模式”（flash mode）：
         - 按住“boot”按钮（左侧上方按钮），同时点按“reset”按钮（左侧下方按钮）。
         - 几秒钟后，ESP32-S3-BOX-3 应该会出现在浏览器显示的 USB 设备列表中。
         - 按照步骤操作直到第 3 步。选择 **Next** 按钮后，在 S3-Box-3 上再次点按“Reset”按钮。
         - 然后，再次选择蓝色的 **Connect 按钮**，选择该 USB 设备并按照提示配置 Wi-Fi。
         - 在弹出窗口中，现在应该会出现一个新条目。选择此 USB 串口并选择 **Connect**。
    3. 选择 **Install Voice Assistant**，然后选择 **Install**。
         - 安装完成后，选择 **Next**。
         - 将 ESP32-S3-BOX-3 添加到您的 Wi-Fi：
           - 出现提示时，从列表中选择您的网络，并输入您的 2.4&nbsp;GHz Wi-Fi 网络的凭据。
           - 选择 **Connect**。
           - ESP32-S3-BOX-3 现在已加入您的网络。选择 **Add to Home Assistant**。
    4. 这将打开指向 Home Assistant 的 **My** 链接。
       - 如果您之前没有使用过 My Home Assistant，则需要先进行配置。如果您的 Home Assistant URL 无法通过 `http://homeassistant.local:8123` 访问，请将其替换为您 Home Assistant 实例的 URL。
       - 打开该链接。
       ![Open My link](/home-assistant/images/assist/esp32-atom-flash-06.png)
    5. 选择 **OK**。

       ![Set up ESPHome](/home-assistant/images/assist/esp32-atom-flash-07.png)
    6. 要添加新发现的设备，请从列表中选择 ESP32-S3-BOX-3。
       - 将您的 ESP32-S3-BOX-3 添加到一个房间，然后选择 **Finish**。
    7. 您现在应该能看到 **ESPHome** 集成。
       ![New ESPHome device discovered](/home-assistant/images/assist/m5stack-atom-echo-discovered-33.png)

    8. 选择 **ESPHome** 集成。在 **Devices** 下，您应该能看到列出的 **ESP32-S3-BOX**。
        ![ESP32-S3-BOX-3 discovered](/home-assistant/images/assist/s32-s3-box-3-discovered.png)

        - 您的 ESP32-S3-BOX 已通过 Wi-Fi 连接到 Home Assistant。现在您可以将其移动到家中任何有 USB 电源的地方。

- title: 使用 ESP32-S3-BOX
  content: |

    1. 请确保此页面在**桌面**端基于 Chromium 的浏览器中打开。软件安装在平板电脑或手机上无法进行。

       - 如果您的浏览器不支持 web serial，您将看到一条警告消息，而不是按钮。

           <script type="module" src="https://unpkg.com/esp-web-tools@10.2.1/dist/web/install-button.js?module" integrity="sha384-2Ea4WL8tjFb0qQKUqBoX45KlPVoUgL+Z3zUqsD0MHmtJ3faDbfNyZulLg/LfYDUZ" crossorigin="anonymous"></script>
           <esp-web-install-button manifest="https://firmware.esphome.io/wake-word-voice-assistant/esp32-s3-box/manifest.json"></esp-web-install-button>

       - **如需自定义配置**：配置文件可在 GitHub 上获取：
         - [GitHub 上的 ESP32-S3-BOX 配置](https://github.com/esphome/wake-word-voice-assistants/blob/main/esp32-s3-box/esp32-s3-box.yaml)

    2. 要将 ESP32-S3-BOX 连接到您的电脑，请按照以下步骤操作：
       - 在弹出窗口中查看可用端口。
       - 将 USB-C 数据线插入 ESP32-S3-BOX，然后连接到您的电脑。
    3. 选择 **Install Voice Assistant**，然后选择 **Install**。
         - 安装完成后，选择 **Next**。
         - 将 ESP32-S3-BOX 添加到您的 Wi-Fi：
           - 出现提示时，从列表中选择您的网络，并输入您的 2.4&nbsp;GHz Wi-Fi 网络的凭据。
           - 选择 **Connect**。
           - ESP32-S3-BOX 现在已加入您的网络。选择 **Add to Home Assistant**。
    4. 这将打开指向 Home Assistant 的 **My** 链接。
       - 如果您之前没有使用过 My Home Assistant，则需要先进行配置。如果您的 Home Assistant URL 无法通过 `http://homeassistant.local:8123` 访问，请将其替换为您 Home Assistant 实例的 URL。
       - 打开该链接。
       ![Open My link](/home-assistant/images/assist/esp32-atom-flash-06.png)
    5. 选择 **OK**。
       ![Set up ESPHome](/home-assistant/images/assist/esp32-atom-flash-07.png)
    6. 要添加新发现的设备，请从列表中选择 ESP32-S3-BOX。
       - 将您的 ESP32-S3-BOX 添加到一个房间，然后选择 **Finish**。
    7. 您现在应该能看到 **ESPHome** 集成。
       ![New ESPHome device discovered](/home-assistant/images/assist/m5stack-atom-echo-discovered-33.png)
    8. 选择 **ESPHome** 集成。在 **Devices** 下，您应该能看到列出的 **ESP32-S3-BOX**。
        ![ESP32-S3-BOX-3 discovered](/home-assistant/images/assist/s32-s3-box-3-discovered.png)

        - 您的 ESP32-S3-BOX 已通过 Wi-Fi 连接到 Home Assistant。现在您可以将其移动到家中任何有 USB 电源的地方。

- title: 使用 ESP32-S3-BOX-Lite
  content: |

    1. 请确保此页面在**桌面**端基于 Chromium 的浏览器中打开。软件安装在平板电脑或手机上无法进行。

       - 如果您的浏览器不支持 web serial，您将看到一条警告消息，而不是按钮。

           <script type="module" src="https://unpkg.com/esp-web-tools@10.2.1/dist/web/install-button.js?module" integrity="sha384-2Ea4WL8tjFb0qQKUqBoX45KlPVoUgL+Z3zUqsD0MHmtJ3faDbfNyZulLg/LfYDUZ" crossorigin="anonymous"></script>
           <esp-web-install-button manifest="https://firmware.esphome.io/wake-word-voice-assistant/esp32-s3-box-lite/manifest.json"></esp-web-install-button>

       - **如需自定义配置**：配置文件可在 GitHub 上获取：
         - [GitHub 上的 ESP32-S3-BOX-Lite 配置](https://github.com/esphome/wake-word-voice-assistants/blob/main/esp32-s3-box-lite/esp32-s3-box-lite.yaml)

    2. 要将 ESP32-S3-BOX-Lite 连接到您的电脑，请按照以下步骤操作：
       - 在弹出窗口中查看可用端口。
       - 将 USB-C 数据线插入 ESP32-S3-BOX-Lite，然后连接到您的电脑。
    3. 选择 **Install Voice Assistant**，然后选择 **Install**。
         - 安装完成后，选择 **Next**。
         - 将 ESP32-S3-BOX-Lite 添加到您的 Wi-Fi：
           - 出现提示时，从列表中选择您的网络，并输入您的 2.4&nbsp;GHz Wi-Fi 网络的凭据。
           - 选择 **Connect**。
           - ESP32-S3-BOX-Lite 现在已加入您的网络。选择 **Add to Home Assistant**。
    4. 这将打开指向 Home Assistant 的 **My** 链接。
       - 如果您之前没有使用过 My Home Assistant，则需要先进行配置。如果您的 Home Assistant URL 无法通过 `http://homeassistant.local:8123` 访问，请将其替换为您 Home Assistant 实例的 URL。
       - 打开该链接。
       ![Open My link](/home-assistant/images/assist/esp32-atom-flash-06.png)
    5. 选择 **OK**。
       ![Set up ESPHome](/home-assistant/images/assist/esp32-atom-flash-07.png)
    6. 要添加新发现的设备，请从列表中选择 ESP32-S3-BOX-Lite。
       - 将您的 ESP32-S3-BOX-Lite 添加到一个房间，然后选择 **Finish**。
    7. 您现在应该能看到 **ESPHome** 集成。
       ![New ESPHome device discovered](/home-assistant/images/assist/m5stack-atom-echo-discovered-33.png)
    8. 选择 **ESPHome** 集成。在 **Devices** 下，您应该能看到列出的 **ESP32-S3-BOX-Lite**。
        ![ESP32-S3-BOX-3 discovered](/home-assistant/images/assist/s32-s3-box-3-discovered.png)

        - 您的 ESP32-S3-BOX-Lite 已通过 Wi-Fi 连接到 Home Assistant。现在您可以将其移动到家中任何有 USB 电源的地方。

{% endtabbed_block %}

## 检查唤醒词设置

1. 确保您的助手已[启用唤醒词](/home-assistant/voice_control/install_wake_word_add_on/)，使用“OK Nabu”。
2. 在 **Devices** 下，在 ESP32-S3-BOX* 条目上选择 **Device** 以打开设备页面。
3. 检查设备设置：
    - 如果您愿意，可以在 ESP32-S3 设备上处理唤醒词，而不是在您的 Home Assistant 服务器上。（服务器是安装了 Home Assistant 的设备，例如 Home Assistant Green）：
    - 在 **Wake word engine location** 下，如果您希望唤醒词在设备本身上处理而不是在 Home Assistant 中处理，请选择 **On device**。
      - 本地处理速度更快。
      - 此时唤醒词为 *Okay Nabu*。

4. 如果您选择了设备端唤醒词，但不想使用 *Okay Nabu*，您可以更改设备端唤醒词。
   - 目前支持的替代选项为 *Hey Jarvis* 或 *Alexa*。
   - 要更改您的唤醒词，请按照[使用设备端唤醒词自定义 S3-BOX-3](/home-assistant/voice_control/s3-box-customize/#customizing-on-device-wake-words-microwakeword) 中的步骤操作。
5. 恭喜！您现在可以通过带有显示屏的 ESP32 设备语音控制 Home Assistant 了。现在试着说几个命令吧。

## 控制 Home Assistant

1. 说出您的唤醒词。在本教程中，请使用“OK Nabu”。
2. 说出一个[受支持的语音命令](/home-assistant/voice_control/builtin_sentences/)。例如，*打开灯*。
   - 意图（intent）处理完成后，LED 会亮起绿灯，Home Assistant 会确认该操作。
      - 请确保您使用的区域名称与您在 Home Assistant 中定义的完全一致。
      - 您也可以提问，例如：
          - *前门锁上了吗？*
          - *客厅里哪些灯开着？*
3. 您的命令不受支持？使用[句子触发器（sentence trigger）](/home-assistant/voice_control/custom_sentences/)添加您自己的命令。

## 关闭麦克风或屏幕

1. 如果您不想让 Assist 在一段时间内监听您，可以关闭麦克风。
   - 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **ESPHome** 集成。
      - 在 **ESP32-S3-BOX-3** 下，选择 **1 device**。
      - 启用 **Mute**。
      - ESP32-S3-BOX-3 的屏幕也会随之关闭。

      ![Toggle to enable/disable Mute](/home-assistant/images/assist/wake_word_disable.png)
2. 如果您只想使用唤醒词，但不想使用屏幕，可以将其关闭。
   - 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **ESPHome** 集成。
     - 在 **ESP32-S3-BOX-3** 下，选择 **1 device**。
     - 禁用 **Screen**。

      ![Toggle to enable/disable wake word](/home-assistant/images/assist/s3-box-disable-screen.png)

## 更新 S3-BOX 上的软件

要更新 S3-BOX 上的软件，请按照以下与您的设置相符的步骤操作。

- **选项 1**：您使用的是 Home Assistant 2024.7 或更高版本，且未手动修改过 S3-BOX 的 ESPHome 配置：
  - 一旦有可用更新，您将收到更新通知，与其他任何更新一样。
  - 要直接在您的盒子上安装预编译的新固件，请确保 S3-BOX 已连接到您的网络，然后在 **ESP32 S3 BOX...Firmware** 下选择 **Install**。
- **选项 2**：您使用的是 Home Assistant 2024.6 或更早版本，且未手动修改过 S3-BOX 的 ESPHome 配置：
  - 按照[将软件安装到 S3-BOX 上](#installing-the-software-onto-the-esp32-s3-box)流程中的第 1-3 步操作。
    - 这将为您的 S3-BOX 安装最新的预编译固件。
- **选项 3**：您已手动修改了 S3-BOX 的配置文件：
  - 您需要编译自己的固件。为此，您可以：
    - 使用 Home Assistant 中的 ESPHome 仪表盘附加组件。这是最简单的选项，但往往速度最慢，并且可能会失败，尤其是在较旧的系统或内存/CPU 资源有限的系统上。
    - 按照 [ESPHome 文档](https://esphome.io/guides/getting_started_command_line/)中的步骤操作，并使用桌面级系统来编译和安装固件。初始设置较为复杂，但过程明显更快、更可靠。
