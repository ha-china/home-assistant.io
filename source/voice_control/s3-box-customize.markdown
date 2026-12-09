---
title: "自定义 S3-BOX-3"
product_name: ESP32-S3-BOX-3
device_name_entry: ESP32-S3-BOX-3
related:
  - docs: /voice_control/voice_remote_cloud_assistant/
    title: Home Assistant Link
  - docs: /voice_control/voice_remote_local_assistant
    title: Assist 流水线
  - docs: /voice_control/s3_box_voice_assistant/
    title: ESP32-S3-BOX-3 语音助手
  - docs: /voice_control/troubleshooting/
    title: Assist 常规故障排除章节
  - docs: /voice_control/troubleshooting_the_s3_box/
    title: ESP32-S3-BOX-3 故障排除
  - docs: /common-tasks/os/#configuring-access-to-files
    title: 访问您的配置文件
  - url: https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/tree/main
    title: 社区图片仓库
  - url: https://github.com/kahrendt/microWakeWord
    title: microWakeWord
---

## 使用您自己的插图自定义 S3-BOX-3

本教程将向您展示如何将 Espressif [ESP32-S3-BOX-3](https://www.espressif.com/en/news/ESP32-S3-BOX-3) 上的 Home Assistant 状态插图替换为您自己的图片。

您可以准备自己的插图，也可以从社区仓库导入一些插图。

<lite-youtube videoid="HQQfaXTbhvc" videotitle="Okay Frenck! Open-source voice assistant running on an Espressif ESP32-S3-Box
"></lite-youtube>

### ESP32-S3-BOX-3 语音助手状态插图

ESP32-S3-BOX-3 语音助手有 6 幅插图用于指示其状态：

<p class='img'>
  <img src='/home-assistant/images/assist/s3-box-status-images.png' alt='Screenshot showing energy price graph.'>
  ESP32-S3-BOX-3 的状态：加载中、空闲、聆听中、思考中、回复中、错误。
</p>

图表中显示的是默认插图。接下来的步骤将向您展示如何更改它们。

### 前提条件

- 安装了 Home Assistant Operating System 的最新版本 Home Assistant
- [Home Assistant Link](/home-assistant/voice_control/voice_remote_cloud_assistant/) 或手动配置的 [Assist 流水线](/home-assistant/voice_control/voice_remote_local_assistant)
- [ESP32-S3-BOX-3](https://www.aliexpress.us/item/1005005920207976.html)。ESP32-S3-BOX-Lite 或 ESP32-S3-BOX 也可以使用，但它们目前已不在市场上销售。
- 已成功完成 [ESP32-S3-BOX-3 语音助手](/home-assistant/voice_control/s3_box_voice_assistant/)教程

### 在 ESPHome 应用中采用设备

在导入新插图之前，您需要安装 ESPHome 应用（以前称为附加组件（add-on））并在应用中采用设备。

1. 确保 ESP32-S3-BOX-3 已启动并运行，且已连接到您的 Wi-Fi。
2. 前往 **设置** > **应用**，检查您是否已安装 **ESPHome** 应用。
   - 如果尚未安装，请前往 [**设置** > **应用** > **ESPHome**](https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome) 安装该应用。
3. 启动该应用并选择 **打开 Web UI**。
4. 在 ESPHome 应用仪表盘中，在 **ESP32-S3-BOX-3** 卡片上，选择 **采用**。

   ![在 ESPHome 应用中采用 ESP32-S3-BOX-3](/home-assistant/images/assist/esp32-adopt-s3.png)
5. 如果愿意，可以给它起一个新名称。然后，选择 **采用**。
   - 采用 ESPHome 设备后，我们就可以自定义现有的软件。
   - 结果：状态将变为 **在线**。
6. 现在您已经设置好了 ESPHome 应用，请继续使用以下 2 种不同方法之一添加自定义图片：
   - [选项 1：使用社区仓库中的图片](#option-1-using-images-from-a-community-repository)
   - [选项 2：使用您自己的图片](#option-2-using-your-own-illustrations)

### 选项 1：使用社区仓库中的图片

如果您想要新图片但不想自己创建，可以使用社区提供的图片。
如果您想使用自己的图片，请跳过此步骤，转至[选项 2：使用您自己的图片](#option-2-using-your-own-illustrations)。

#### 使用社区图片

1. 在 **ESP32-S3-BOX-3** 应用上，选择编辑。
   - 结果：将打开一个编辑器，显示配置文件。
   ![ESP32-S3-BOX-3 配置文件](/home-assistant/images/assist/esp32-adopt-s3-01.png)
2. 为了给您提供灵感，我们准备了一些图片。
   - 请查看此[仓库](https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/tree/main/frenck/illustrations)。
3. 在本教程中，我们将使用 Frenck 的一些图片。
   - 将以下几行添加到 `substitutions` 块中。

     ```yaml
     substitutions:
       loading_illustration_file: https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/raw/main/frenck/illustrations/loading.png
       idle_illustration_file: https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/raw/main/frenck/illustrations/idle.png
       listening_illustration_file: https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/raw/main/frenck/illustrations/listening.png
       thinking_illustration_file: https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/raw/main/frenck/illustrations/thinking.png
       replying_illustration_file: https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/raw/main/frenck/illustrations/replying.png
       error_illustration_file: https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/raw/main/frenck/illustrations/error.png
     ```

4. 保存更改并选择 **安装**：
   - 根据您的环境，安装过程可能需要一些时间。
![ESP32-S3-BOX-3 配置文件](/home-assistant/images/assist/esp32-s3-config-05.png)

5. 安装完成后，您就可以在 ESP32-S3-BOX-3 上看到新图片了。
   - 现在，说一个命令来测试新设置。例如，*OK Nabu, turn off the living room lights*。

### 选项 2：使用您自己的插图

这分为两个部分：

- [准备您自己的插图](#to-prepare-your-own-images)
- [将您的插图添加到配置中](#to-add-your-images-to-the-configuration)

#### 关于图片规格

以下是在 ESP32-S3-BOX-3 屏幕上获得最佳效果所需了解的内容。

##### 使用浅色和深色图片背景

在[概览图](#esp32-s3-box-3-voice-assistant-status-illustrations)中，您可以看到默认图片使用了不同的背景颜色。这是为了让您在查看屏幕时更容易识别状态变化。

在您的图片中，可以使用 2 种不同的背景颜色：

- 加载中和空闲：使用深色背景
- 聆听中、思考中和回复中：使用浅色背景
- 错误：随您喜欢

如果您的图片具有透明度，您可以在配置中定义背景颜色。以下步骤展示了如何更改背景。

##### 图片尺寸和文件格式

- **尺寸**：屏幕为 320 x 240 像素。如果您提供的图片不是 4:3 的比例，剩余区域将用背景颜色填充。
- **文件格式**：PNG、JPEG 或 SVG

#### 准备您自己的图片

1. 按照[关于图片规格](#about-the-image-specifications)章节中定义的规格创建您自己的图片。
   - 您甚至可以自己绘制！
   - 这里有一个[模板](#to-draw-your-own-images)可供使用。
2. 将全部 6 张图片复制到一个文件夹中。例如：`voice_assistant_gfx`。
3. 确保您可以[访问您的配置文件](/home-assistant/common-tasks/os/#configuring-access-to-files)。
   - [安装 Samba 应用](/home-assistant/common-tasks/os/#installing-and-using-the-samba-share-app)。
   - 这使您可以一次复制多个文件。
4. 将您的图片文件夹复制到配置文件夹中：
   - 打开 `config` 文件夹，然后打开 `ESPHome` 文件夹。
   - 将您的图片文件夹复制到其中。
   ![ESP32-S3-BOX-3 配置文件](/home-assistant/images/assist/s32-s3-add-image-folder.png)

#### 将您的图片添加到配置中

1. 在 Home Assistant 中，前往 [**设置** > **应用** > **ESPHome**](https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome)，然后 **打开 Web UI**。
2. 在 **ESP32-S3-BOX-3** 应用上，选择编辑。
   - 结果：将打开一个编辑器，显示配置文件。
   ![ESP32-S3-BOX-3 配置文件](/home-assistant/images/assist/esp32-adopt-s3-01.png)

3. 要添加您的图片，请将以下几行添加到 `substitutions` 块中。

   ```yaml
   substitutions:
     loading_illustration_file: voice_assistant_gfx/loading.png
     idle_illustration_file: voice_assistant_gfx/idle.png
     listening_illustration_file: voice_assistant_gfx/listening.png
     thinking_illustration_file: voice_assistant_gfx/thinking.png
     replying_illustration_file: voice_assistant_gfx/replying.png
     error_illustration_file: voice_assistant_gfx/error.png
   ```

4. 如果您在图片中使用了透明度，并且想要更改背景颜色，请将以下几行添加到 `substitutions` 块中：
   - 在[十六进制颜色代码](https://www.w3schools.com/html/html_colors_hex.asp)中，`000000` 代表黑色，`FFFFFF` 代表白色。
   - 如果您想使用其他颜色，请替换相应的颜色代码。
   - 要查找颜色代码，您可以使用 Google 取色器等工具。

     ```yaml
     substitutions:
       ...
       loading_illustration_background_color: '000000'
       idle_illustration_background_color: '000000'
       listening_illustration_background_color: 'FFFFFF'
       thinking_illustration_background_color: 'FFFFFF'
       replying_illustration_background_color: 'FFFFFF'
       error_illustration_background_color: '000000'
     ```

5. 保存更改并选择 **安装**。
   ![ESP32-S3-BOX-3 配置文件](/home-assistant/images/assist/s32-s3-add-image-config-02.png)
6. 保存更改。
   - 根据您的环境，安装过程可能需要一些时间。
7. 安装完成后，您就可以在 S3-BOX 上看到新图片了。
   - 现在，说一个命令来测试新设置。例如，*OK Nabu, turn on the light*。

## 绘制您自己的图片

1. 我们为您准备了一个模板，供您绘制自己的状态图片。
![ESP32-S3-BOX-3 配置文件](/home-assistant/images/assist/draw_assist.png)
2. 下载文件并开始绘制吧！

      <a href="/home-assistant/images/assist/draw_assist.pdf" Download>
      <img width="60" src="/home-assistant/images/assist/download-file.png" alt="Draw Assist">
      </a>
3. 完成后：
   - 为每张图片拍照。
   - [按照这些步骤](#to-prepare-your-own-images)将它们添加到您的语音助手中。

## 自定义设备端唤醒词（microWakeWord）

您可以更改 S3-BOX-3 上使用的设备端唤醒词（microWakeWord）。

### 前提条件

- 安装了 Home Assistant Operating System 的 Home Assistant 2024.2。如果您尚未安装 Home Assistant，请参阅[安装页面](/home-assistant/installation/)获取说明。
- 已成功[在 S3-BOX-3 上安装 ESPHome](/home-assistant/voice_control/s3_box_voice_assistant/)
- ESPHome 2024.2 或更高版本
- 具有至少 2&nbsp;GB 可用内存的 Home Assistant 服务器
  - 固件需要先在服务器上编译，然后才能安装到 S3-BOX-3 上。
  - 编译需要一些内存。
- 您的 S3-BOX-3 上已[安装设备端唤醒词](#installing-on-device-wake-words-microwakeword)。

*（它也适用于（现已停产的）S3-BOX 和 S3-BOX-Lite）*

### 使用设备端唤醒词自定义 S3-BOX-3

1. 如果尚未执行，请[在 ESPHome 应用中采用设备](#adopting-the-device-in-the-esphome-app)。
2. 在 Home Assistant 中，前往 [**设置** > **应用** > **ESPHome**](https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome)，然后 **打开 Web UI**。
3. 在 **ESP32-S3-BOX-3** 条目上，选择编辑。
   - 结果：将打开一个编辑器，显示配置文件。
   ![ESP32-S3-BOX-3 配置文件](/home-assistant/images/assist/esp32-adopt-s3-01.png)

4. 要更改唤醒词，请将以下行添加到 `substitutions` 块中。
   - 除了 `okay_nabu`，您还可以使用 `alexa` 或 `hey_jarvis`。

     ```yaml
     substitutions:
       ...
       micro_wake_word_model: hey_jarvis
     ```

5. 保存更改，然后在右上角选择 **安装**。
   - 根据您的环境，安装过程可能需要一些时间。
   - 例如，在 Home Assistant Green 上，大约需要 45 分钟。
6. 选择 **ESPHome** 集成。在 **设备** 下，您应该能看到列出的 **ESP32-S3-BOX**。
    - 在 ESP32-S3-BOX-3 条目上，选择 **设备** 以打开设备页面。
    - 在 **唤醒词引擎位置** 下，选择 **设备端**。

7. 现在，说一个命令来测试新设置。例如，*Hey Jarvis, turn on the light*。

[microWakeWord]: https://github.com/kahrendt/microWakeWord
[Kevin Ahrendt]: https://www.kevinahrendt.com/
