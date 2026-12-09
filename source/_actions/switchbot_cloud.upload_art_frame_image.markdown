---
title: "上传 AI Art Frame 图像"
action: switchbot_cloud.upload_art_frame_image
domain: switchbot_cloud
description: "从网址上传图像到一个或多个 SwitchBot AI Art Frame 设备。"
since: "2026.7"
---

使用此动作可在 SwitchBot AI Art Frame 上显示新图像。你提供图像的网址，SwitchBot 云会下载图像并将其发送到画框。

你可以用它按计划轮换展示艺术作品、在有人回家时显示照片，或在自动化中将生成的图像显示在画框上。

{% include actions/ui_header.md %}

要从自动化或脚本上传图像：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在别处调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **SwitchBot Cloud: Upload AI Art Frame image**。
6. 在 **设备** 下，选择一个或多个 AI Art Frame 设备。
7. 在 **Image URL** 中，输入要显示的图像的网址。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Devices:
  description: 要显示图像的一个或多个 AI Art Frame 设备。
Image URL:
  description: 要上传的图像的网址。该地址必须可从互联网访问，因为 SwitchBot 云会下载该图像。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `switchbot_cloud.upload_art_frame_image`。一个基本示例如下所示：

{% example %}
action: |
  action: switchbot_cloud.upload_art_frame_image
  data:
    device_id: 1234567890abcdef1234567890abcdef
    image_url: "https://example.com/artwork.png"
{% endexample %}

要在多个画框上显示同一图像，请传入设备 ID 列表：

{% example %}
action: |
  action: switchbot_cloud.upload_art_frame_image
  data:
    device_id:
      - 1234567890abcdef1234567890abcdef
      - fedcba0987654321fedcba0987654321
    image_url: "https://example.com/artwork.png"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要显示图像的 AI Art Frame 设备的 ID。要使用多个画框，
    请传入设备 ID 列表。
  required: true
  type: [string, list]
image_url:
  description: >
    要上传的图像的网址。该地址必须可从互联网访问，
    因为 SwitchBot 云会下载该图像。
  required: true
  type: string
{% endoptions_yaml %}

## 须知

- SwitchBot 云会自行获取图像，因此本地 Home Assistant 地址在这里不起作用。请使用可从互联网访问的地址。
- 每次上传都会计入 SwitchBot Cloud API 请求限制。请参阅集成页面上的[重要注意事项](/home-assistant/integrations/switchbot_cloud/#important-considerations)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}
