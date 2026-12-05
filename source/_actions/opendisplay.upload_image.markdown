---
title: "上传图片"
action: opendisplay.upload_image
domain: opendisplay
description: "将图片上传到 OpenDisplay 设备。"
---

使用此动作将图片上传到 OpenDisplay 设备。Home Assistant 会调整图片大小并进行抖动处理，以匹配显示器的分辨率和色彩调色板。

{% include actions/ui_header.md %}

要从自动化或脚本上传图片：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **OpenDisplay: Upload image**。
6. 在 **设备** 字段中选择 OpenDisplay 设备，然后在 **图片** 字段中选择要上传的图片。
7. 要控制图片的处理方式，请打开 **附加选项** 并设置可用选项：**旋转**、**抖动模式**、**刷新模式**、**适配模式** 和 **色调压缩**。
8. 选择 **保存**。

此动作不支持目标。请在 **设备** 字段中选择 OpenDisplay 设备，而不是选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Device:
  description: 要上传图片到的 OpenDisplay 设备。
  required: true
Image:
  description: 要上传到显示器的图片。
  required: true
Rotation:
  description: 顺时针旋转的角度。可选择 0、90、180 或 270。默认值为 0。
  required: false
Dither mode:
  description: 将图片转换为显示器色彩调色板所使用的抖动算法。可用选项为 None、Burkes、Ordered、Floyd-Steinberg、Atkinson、Stucki、Sierra、Sierra Lite 和 Jarvis-Judice-Ninke。默认值为 Burkes。
  required: false
Refresh mode:
  description: 显示器刷新模式。全刷新可消除残影但速度较慢。快速刷新并非所有显示器都支持。默认值为 Full。
  required: false
Fit mode:
  description: 图片如何适配显示器尺寸。可用选项为 Stretch、Contain、Cover 和 Crop。默认值为 Contain。
  required: false
Tone compression:
  description: 动态范围压缩强度，范围为 0 到 100%。将此选项留空以进行自动压缩。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `opendisplay.upload_image`。一个基本示例如下：

{% example %}
action: |
  action: opendisplay.upload_image
  data:
    device_id: "a1b2c3d4e5f6"
    image:
      media_content_id: "media-source://media_source/local/artwork.png"
      media_content_type: "image/png"
{% endexample %}

这会将您媒体文件夹中的一张图片上传到 OpenDisplay 设备。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要上传图片到的 OpenDisplay 设备的 ID。
  required: true
  type: string
image:
  description: 要上传到显示器的图片，从媒体源中选择。
  required: true
  type: map
rotation:
  description: 顺时针旋转的角度。为 `0`、`90`、`180` 或 `270` 之一。
  required: false
  type: integer
  default: 0
dither_mode:
  description: 将图片转换为显示器色彩调色板所使用的抖动算法。为 `none`、`burkes`、`ordered`、`floyd_steinberg`、`atkinson`、`stucki`、`sierra`、`sierra_lite` 或 `jarvis_judice_ninke` 之一。
  required: false
  type: string
  default: burkes
refresh_mode:
  description: 显示器刷新模式。`full` 可消除残影但速度较慢。`fast` 并非所有显示器都支持。
  required: false
  type: string
  default: full
fit_mode:
  description: 图片如何适配显示器尺寸。`contain` 缩放以适配并填充剩余空间，`cover` 缩放以填满并裁剪溢出部分，`stretch` 将图片拉伸至显示器尺寸，`crop` 以原始分辨率居中裁剪而不缩放。
  required: false
  type: string
  default: contain
tone_compression:
  description: 动态范围压缩强度，范围为 0 到 100%。省略此选项以进行自动压缩。
  required: false
  type: float
{% endoptions_yaml %}

## 了解更多

- 如果图片包含 EXIF 方向信息，Home Assistant 会在调整大小和抖动处理之前使用它将图片旋转到预期的方向。这有助于以纵向拍摄的照片在显示器上正确显示。
- 开始新的上传会取消同一集成条目中已在进行的上传。
- 如果身份验证失败，Home Assistant 会启动重新身份验证流程，以便您输入当前的加密密钥。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每天早上显示每日图片

每天早上在显示器上显示您媒体文件夹中的一张图片。

- **触发器**：时间：07:00:00
- **动作**：OpenDisplay: Upload image
  - **设备**：您的 OpenDisplay 设备
  - **图片**：要显示的图片

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Show the daily image on the display"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: opendisplay.upload_image
      data:
        device_id: "a1b2c3d4e5f6"
        image:
          media_content_id: "media-source://media_source/local/daily.png"
          media_content_type: "image/png"
{% endexample %}

{% enddetails %}

### 自动化：日落时显示图片

在日落时更改显示器上的图片。

- **触发器**：日落
- **动作**：OpenDisplay: Upload image
  - **设备**：您的 OpenDisplay 设备
  - **图片**：要显示的图片

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Show a sunset image on the display"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: opendisplay.upload_image
      data:
        device_id: "a1b2c3d4e5f6"
        image:
          media_content_id: "media-source://media_source/local/sunset.png"
          media_content_type: "image/png"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
