---
title: "上传文件"
action: immich.upload_file
domain: immich
description: "将文件上传到你的 Immich 实例。"
---

**Immich：上传文件** 动作会将媒体文件（例如照片或视频）发送到你的 Immich 实例。你还可以选择将上传的文件直接放入你的某个相册中。

{% include actions/ui_header.md %}

要从自动化或脚本上传文件：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Immich：上传文件**。
6. 选择要上传到的 **Immich 实例**。
7. 选择要上传的 **文件**。
8. 可选：输入 **相册 ID**，将文件放入特定相册。
9. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Immich 实例:
  description: 要将文件上传到的 Immich 实例。
  required: true
文件:
  description: 要上传的媒体文件。
  required: true
相册 ID:
  description: >
    上传后将文件放入的相册。要查找相册 ID，请在 Immich Web 界面中打开该相册。
    ID 是 URL 的最后一部分，`https://your-immich-instance/albums/<ALBUM-ID>`。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `immich.upload_file`：

{% example %}
action: |
  action: immich.upload_file
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
    file:
      media_content_id: "media-source://media_source/local/photo.jpg"
      media_content_type: "image/jpeg"
    album_id: YOUR_ALBUM_ID
{% endexample %}

这会将本地照片上传到所选的 Immich 实例，并将其放入指定的相册。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要将文件上传到的 Immich 实例。
  required: true
  type: string
file:
  description: 要上传的媒体文件。
  required: true
  type: map
  keys:
    media_content_id:
      description: 要上传文件的媒体源 URL。
      type: string
    media_content_type:
      description: 要上传文件的 MIME 类型，例如 `image/jpeg`。
      type: string
album_id:
  description: >
    上传后将文件放入的相册。要查找相册 ID，请在 Immich Web 界面中打开该相册。
    ID 是 URL 的最后一部分，`https://your-immich-instance/albums/<ALBUM-ID>`。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 脚本：上传摄像头快照

使用 [`camera.snapshot`](/home-assistant/actions/camera.snapshot) 动作拍摄摄像头实体的快照，使用 [本地媒体](/home-assistant/integrations/media_source/#local-media) 路径存储它，然后将其上传到你的 Immich 实例中的特定相册。

{% details "YAML example for uploading a camera snapshot" %}

{% example %}
script: |
  sequence:
    - variables:
        file_name: camera.yourcamera_{{ now().strftime("%Y%m%d-%H%M%S") }}.jpg
    - action: camera.snapshot
      data:
        filename: "/media/{{ file_name }}"
      target:
        entity_id: camera.yourcamera
    - action: immich.upload_file
      data:
        config_entry_id: 01JVJ0RA387MWA938VE8HGXBMJ
        file:
          media_content_id: "media-source://media_source/local/{{ file_name }}"
          media_content_type: "image/jpeg"
        album_id: f2de0ede-d7d4-4db3-afe3-7288f4e65bb1
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
